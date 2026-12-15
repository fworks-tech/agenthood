import { join } from 'node:path'
import type { ExecutionContext } from '../core/ExecutionContext.ts'
import type { AnomalyDetector } from '../core/AnomalyDetector.ts'
import { appendAnomalies } from '../core/AnomalyDetector.ts'
import { LLMRouter } from '../llm/LLMRouter.ts'
import { detectSoleProvider } from '../llm/validateApiKeys.ts'
import type { ILLMProvider } from '../llm/ILLMProvider.ts'
import type { LLMConfig, Message, TokenUsage } from '../llm/types.ts'
import { MemberAgent } from '../members/index.ts'
import type { MemberRegistry } from '../members/MemberRegistry.ts'
import type { MemberSpec, ProviderName } from '../members/types.ts'
import { MetricsCollector } from '../memory/MetricsCollector.ts'
import type { MemberRunResult } from '../evals/EvalRunner.ts'
import type { AgentRegistry } from '../core/AgentRegistry.ts'
import type { EpisodeLearner } from '../evals/EpisodeLearner.ts'
import { ReActLoop } from '../reasoning/ReActLoop.ts'
import { ToolRegistry } from '../tools/ToolRegistry.ts'
import { AskHumanSignal, AskHumanTool } from '../tools/human/AskHumanTool.ts'
import { validateOutputFormat, reportFormatDeviation } from './outputFormat.ts'
import { redactEventText } from '../core/RunEventBus.ts'
import { TrajectoryStore } from '../core/TrajectoryStore.ts'
import type { TrajectoryStep } from '../core/TrajectoryStore.ts'
import { estimateCostFromTokens } from '../core/modelPricing.ts'
import { ConcurrencyQueue, type Priority } from '../core/ConcurrencyQueue.ts'
import type { TraceSource } from '../core/types.ts'
import { exportIfConfigured as exportIfMetricsConfigured } from '../metrics/config.ts'
import { RunCheckpoint, type CheckpointData, type CheckpointStore } from '../checkpoint/RunCheckpoint.ts'
import { applySlashActivations } from '../skills/activation/slash.ts'
import type { ActivateSkillTool } from '../skills/activation/ActivateSkillTool.ts'
import { registerActivateTool } from '../skills/activation/toolRegistration.ts'
import { toRegistryToolNames } from '../members/toolVocabulary.ts'
import { detectDocker } from '../skills/execution/sandbox.ts'
import { McpSession } from '../mcp/session.ts'

export interface MemberRunnerDeps {
  agents: AgentRegistry
  members: MemberRegistry
  episodeLearner: EpisodeLearner
  anomalyDetector: AnomalyDetector
  alertsPath: string
  checkpointStore?: CheckpointStore
}

/** Origin determines queue priority: direct requests first, batch last. */
function priorityForSource(source: TraceSource | undefined): Priority {
  switch (source) {
    case 'automated':
      return 'SCHEDULED'
    default:
      return 'USER'
  }
}

/**
 * `security.sandbox` runs untrusted skills under the tightest profile the
 * runtime can enforce locally: the ADR-020 strict skill-integrity gate plus
 * human confirmation before every tool call. Container isolation is the
 * phase-2 hardening layer (#884): when Docker is available, member tools run
 * inside a container with a read-only filesystem, a temp-dir workspace, and
 * context passed by mount. When Docker is unavailable, falls back to the
 * phase-1 local profile with a visible notice.
 */

export function applySandboxProfile(config: LLMConfig): void {
  if (config.security?.sandbox !== true) return

  if (detectDocker()) {
    config.security = { ...config.security, dockerIsolation: true, strictSkillIntegrity: true }
    config.interactive = true
    console.log('  Docker isolation enabled, member tools will run inside a container.')
    return
  }

  console.warn('  Docker not available, falling back to local sandbox profile (strict integrity + confirmation).')
  config.security = { ...config.security, strictSkillIntegrity: true }
  config.interactive = true
}

/**
 * Provider precedence for a member run: explicit config provider, then an
 * opt-in host pin, then the operator's provider list order, then the sole
 * environment key. No provider is preferred.
 */
export function resolveMemberProvider(
  config: LLMConfig,
  pinned?: ProviderName,
): ProviderName | undefined {
  const provider = (config.provider
    ?? pinned
    ?? (config.providers?.length ? undefined : detectSoleProvider())) as ProviderName | undefined
  if (!provider && !config.providers?.length) {
    throw new Error(
      'No LLM provider configured. Set one in .agenthood/config.json (see docs/runtime-guide.md), ' +
        'export exactly one provider API key, or pass --provider.',
    )
  }
  return provider
}

/**
 * Runs members and core agents, flushes traces, and scores anomalies. The
 * shared ExecutionContext is assigned by the composition root after it is
 * fully built, so member runs observe the same context as the rest of the
 * application. Kept out of ApplicationContext to bound its size (warden).
 */
export class MemberRunner {
  ctx!: ExecutionContext
  private readonly queue = new ConcurrencyQueue()

  constructor(private readonly deps: MemberRunnerDeps) {
    // unref'd: never holds a short-lived CLI open
    this.queue.start()
  }

  /** Member-specific executor: preferred provider + its own tool loop */
  async runMember(memberName: string, task: string, config: LLMConfig, resumeFrom?: string): Promise<boolean> {
    if (!this.deps.members.has(memberName)) return false

    const spec = this.deps.members.get(memberName)
    await this.runAndReport(spec.name, async () => {
      const { output } = await this.runMemberTask(memberName, task, config, resumeFrom)
      return output
    })
    return true
  }

  /**
   * Runs a member without any presentation: captures the raw output and
   * duration for evaluation while still recording metrics and flushing
   * traces. Throws on failure instead of exiting the process.
   *
   * @param resumeFrom - optional checkpoint ID to resume from
   */
  async runMemberTask(memberName: string, task: string, config: LLMConfig, resumeFrom?: string | { checkpointId: string; reply?: string }): Promise<MemberRunResult> {
    // Arbitrate concurrent runs by origin: an interactive CLI request jumps
    // ahead of scheduled rituals and batch evals sharing this process.
    return this.queue.submit(`${memberName}: ${task.slice(0, 80)}`, priorityForSource(this.ctx.source), () =>
      this.executeMemberTask(memberName, task, config, resumeFrom),
    )
  }

  private async executeMemberTask(memberName: string, task: string, config: LLMConfig, resumeFrom?: string | { checkpointId: string; reply?: string }): Promise<MemberRunResult> {
    return McpSession.within(memberName, config, this.ctx, (mcp) => this.runMemberWithSession(memberName, task, config, resumeFrom, mcp))
  }

  private async runMemberWithSession(memberName: string, task: string, config: LLMConfig, resumeFrom: string | { checkpointId: string; reply?: string } | undefined, mcp: McpSession): Promise<MemberRunResult> {
    const { spec, llm, sReg, checkpointStore, checkpointData, seedMessages, activateTool } =
      await this.prepareMemberContext(memberName, task, config, resumeFrom, mcp)

    const slash = await applySlashActivations(
      task,
      new Set(this.ctx.skillManifests?.keys() ?? []),
      (name) => activateTool?.execute({ skill_name: name }, this.ctx) ?? Promise.resolve(undefined),
    )
    const { task: effectiveTask, explicitSkills } = slash

    const loop = new ReActLoop(llm, sReg, {
      interactive: config.interactive,
      seedMessages,
      onStepComplete: (step, messages, usage, model) => {
        checkpointData.step = step
        checkpointData.messages = messages.map((m) => ({
          role: m.role,
          content: m.content,
          toolCallId: m.tool_call_id,
          ...(m.toolCalls ? { toolCalls: m.toolCalls } : {}),
        }))
        checkpointData.usage = { ...usage }
        checkpointData.model = model
        checkpointData.activatedSkills = Array.from(loop.activatedSkills)
        checkpointStore.save(checkpointData)
      },
    })

    // A resumed run keeps its activated skills: tool scope and script authorization (#618).
    if (resumeFrom && checkpointData.activatedSkills.length > 0) {
      loop.activatedSkills = new Set(checkpointData.activatedSkills)
      activateTool?.restoreActive(checkpointData.activatedSkills)
      console.log(`[skills] restored ${checkpointData.activatedSkills.length} active skill(s) from the checkpoint`)
    }
    const agent = new MemberAgent(spec, llm, loop, sReg, {
      agentRegistry: this.deps.agents,
      episodeLearner: this.deps.episodeLearner,
      strictSkillIntegrity: config.security?.strictSkillIntegrity,
      explicitSkills,
      mcpTools: mcp.instances(),
      mcpReadOnlyServers: new Set(Object.entries(config.mcpServers ?? {}).filter(([, c]) => c.readOnly === true).map(([n]) => n)),
    })
    const metricsCollector = new MetricsCollector(join(process.cwd(), '.agenthood', 'metrics'))
    const startTime = performance.now()
    const timestamp = new Date().toISOString()
    const events = this.ctx.events

    try {
      events.emit({
        type: 'run.started',
        executionId: this.ctx.executionId,
        member: spec.name,
        correlationId: this.ctx.correlationId,
        timestamp,
        task: redactEventText(this.ctx, task),
      })

      const result = await agent.run(effectiveTask, this.ctx)
      const duration = Math.round(performance.now() - startTime)
      return this.completeRunSuccess({
        spec, result, duration, usage: loop.usage, metricsCollector, checkpointStore, checkpointData,
        task, model: checkpointData.model ?? config.model ?? 'unknown', provider: loop.provider, steps: loop.steps,
      })
    } catch (err) {
      const duration = Math.round(performance.now() - startTime)
      // a parked run is awaiting human input, not a failure: emit the park
      // event (redacted), skip the failure metrics write, and rethrow so the
      // host can resume the run when the reply arrives
      if (err instanceof AskHumanSignal) {
        this.emitParkedEvent(spec, err, duration)
        throw err
      }
      this.recordRunFailure({
        spec, err, duration, metricsCollector, checkpointStore, checkpointData,
        task, model: checkpointData.model ?? config.model ?? 'unknown', provider: loop.provider, steps: loop.steps,
      })
      throw err
    } finally {
      await this.flushTraces()
      exportIfMetricsConfigured(process.cwd())
    }
  }

  /** LLM + tool setup for a member run: sandbox profile, provider chain,
   * tool registry, and checkpoint state. The ReAct loop and event flow stay
   * in runMemberTask. */
  private async prepareMemberContext(
    memberName: string,
    task: string,
    config: LLMConfig,
    resumeFrom: string | { checkpointId: string; reply?: string } | undefined,
    mcp: McpSession,
  ): Promise<{
    spec: MemberSpec
    llm: ILLMProvider
    sReg: ToolRegistry
    checkpointStore: CheckpointStore
    checkpointData: CheckpointData
    seedMessages: Message[] | undefined
    activateTool?: ActivateSkillTool
  }> {
    applySandboxProfile(config)
    if (!this.deps.members.has(memberName)) throw new Error(`unknown member "${memberName}"`)

    const spec = await mcp.resolve(this.deps.members.get(memberName))
    // No built-in provider preference: config (or --provider) decides. With no
    // provider list, a sole environment key is used; otherwise fail with guidance.
    const memberProvider = resolveMemberProvider(config, spec.preferredProvider)
    // A member may pin its own model (Atlaslink custom agents); it wins over
    // the shared config model but never overrides the provider preference.
    const llm = await LLMRouter.createForMember(memberProvider, config, spec.model)
    const sReg = new ToolRegistry()
    if (!sReg.has('ask_human')) sReg.register(new AskHumanTool())

    const checkpointStore = this.deps.checkpointStore ?? new RunCheckpoint(process.cwd())
    const checkpointData = this.prepareCheckpoint(
      checkpointStore,
      spec,
      task,
      resumeFrom,
      spec.model ?? config.model,
    )
    const activateTool = registerActivateTool(sReg, this.ctx.skillManifests, llm, config, {
      // Routing keeps the operator order (memberProvider undefined), but the
      // gate needs the provider that will actually serve the run.
      provider: memberProvider ?? llm.getProviderName?.(),
      model: spec.model ?? llm.getModel?.() ?? config.model,
      // Declared grants are what this member may call; the gate refuses a skill
      // whose required tool is not among them (#552, #554).
      tools: [...(toRegistryToolNames(spec.tools) ?? []), 'ask_human', 'activate_skill', 'run_skill_script'],
    })

    const seedMessages = this.resumeSeed(checkpointData, resumeFrom)
    return { spec, llm, sReg, checkpointStore, checkpointData, seedMessages, activateTool }
  }

  private persistTrajectory(args: {
    spec: MemberSpec
    task: string
    model: string
    provider?: string
    /** Per-step audit from the ReAct loop; empty falls back to one summary step. */
    steps?: TrajectoryStep[]
    status: 'success' | 'error'
    outputSummary: string
    usage: TokenUsage
    duration: number
  }): void {
    // Trajectory persistence must never fail a run: trace visualize/diff
    // read what this writes, but a write failure is not a run failure.
    try {
      const prompt = args.usage.promptTokens ?? 0
      const completion = args.usage.completionTokens ?? 0
      const cost = estimateCostFromTokens(args.model, prompt, completion, args.provider)
      const completedAt = new Date()
      // A chain runs several members under one correlation id. The first run
      // keeps that id so `trace visualize` accepts what users already see; later
      // runs get a suffix instead of overwriting the earlier trajectory.
      const correlationId = this.ctx.correlationId ?? this.ctx.executionId
      const store = new TrajectoryStore(process.cwd())
      const id = store.load(correlationId) ? `${correlationId}-${crypto.randomUUID().slice(0, 8)}` : correlationId
      store.save({
        id,
        correlationId,
        member: args.spec.name,
        task: redactEventText(this.ctx, args.task),
        steps: args.steps?.length
          ? args.steps
          : [{
              step: 0,
              model: args.model,
              inputSummary: redactEventText(this.ctx, args.task).slice(0, 500),
              outputSummary: args.outputSummary.slice(0, 2000),
              tokens: { prompt, completion },
              cost,
              durationMs: args.duration,
              status: args.status,
            }],
        totalTokens: prompt + completion,
        totalCost: cost,
        totalDurationMs: args.duration,
        startedAt: new Date(completedAt.getTime() - args.duration).toISOString(),
        completedAt: completedAt.toISOString(),
      })
    } catch {
      // ignore: see above
    }
  }

  private completeRunSuccess(args: {
    spec: MemberSpec
    result: Pick<MemberRunResult, 'output'>
    duration: number
    usage: TokenUsage
    metricsCollector: MetricsCollector
    checkpointStore: CheckpointStore
    checkpointData: CheckpointData
    task: string
    model: string
    provider?: string
    steps?: TrajectoryStep[]
  }): MemberRunResult {
    if (args.spec.output_format) {
      const { valid, message } = validateOutputFormat(args.result.output, args.spec.output_format)
      if (!valid) reportFormatDeviation(message, args.spec.output_format_mode ?? 'lenient')
    }
    args.metricsCollector.record(args.spec.name, true, args.duration)
    args.checkpointStore.updateStatus(args.checkpointData.id, 'completed')
    this.persistTrajectory({
      spec: args.spec,
      task: args.task,
      model: args.model,
      provider: args.provider,
      steps: args.steps,
      status: 'success',
      outputSummary: redactEventText(this.ctx, args.result.output),
      usage: args.usage,
      duration: args.duration,
    })
    this.ctx.events.emit({
      type: 'run.finished',
      executionId: this.ctx.executionId,
      member: args.spec.name,
      correlationId: this.ctx.correlationId,
      timestamp: new Date().toISOString(),
      output: redactEventText(this.ctx, args.result.output),
      durationMs: args.duration,
    })
    return { output: args.result.output, durationMs: args.duration, usage: { ...args.usage } }
  }

  private recordRunFailure(args: {
    spec: MemberSpec
    err: unknown
    duration: number
    metricsCollector: MetricsCollector
    checkpointStore: CheckpointStore
    checkpointData: CheckpointData
    task: string
    model: string
    provider?: string
    steps?: TrajectoryStep[]
  }): void {
    args.metricsCollector.record(args.spec.name, false, args.duration)
    args.checkpointStore.updateStatus(args.checkpointData.id, 'failed')
    this.persistTrajectory({
      spec: args.spec,
      task: args.task,
      model: args.model,
      provider: args.provider,
      steps: args.steps,
      status: 'error',
      outputSummary: redactEventText(this.ctx, args.err instanceof Error ? args.err.message : String(args.err)),
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      duration: args.duration,
    })
    this.ctx.events.emit({
      type: 'run.failed',
      executionId: this.ctx.executionId,
      member: args.spec.name,
      correlationId: this.ctx.correlationId,
      timestamp: new Date().toISOString(),
      error: redactEventText(this.ctx, args.err instanceof Error ? args.err.message : String(args.err)),
      durationMs: args.duration,
    })
  }

  private emitParkedEvent(spec: MemberSpec, err: AskHumanSignal, duration: number): void {
    this.ctx.events.emit({
      type: 'run.awaiting_input',
      executionId: this.ctx.executionId,
      member: spec.name,
      correlationId: this.ctx.correlationId,
      timestamp: new Date().toISOString(),
      question: redactEventText(this.ctx, err.payload.question),
      ...(err.payload.context !== undefined ? { context: redactEventText(this.ctx, err.payload.context) } : {}),
      durationMs: duration,
    })
  }

  /** Loads an existing checkpoint or creates and persists a fresh running one. */
  private prepareCheckpoint(
    store: CheckpointStore,
    spec: { name: string },
    task: string,
    resumeFrom?: string | { checkpointId: string; reply?: string },
    model?: string,
  ): CheckpointData {
    const resumeId = typeof resumeFrom === 'string' ? resumeFrom : resumeFrom?.checkpointId
    if (resumeId) {
      const existing = store.load(resumeId)
      if (!existing) throw new Error(`checkpoint "${resumeId}" not found`)
      console.log(`\n  Resuming from step ${existing.step} (checkpoint ${resumeId})\n`)
      return existing
    }
    const checkpointData: CheckpointData = {
      id: RunCheckpoint.generateId(this.ctx.correlationId ?? crypto.randomUUID()),
      member: spec.name,
      task,
      step: 0,
      messages: [],
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      // a tool-less run never reaches onStepComplete, so seed the model here
      model: model ?? '',
      activatedSkills: [],
      status: 'running',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    store.save(checkpointData)
    return checkpointData
  }

  /** Replays checkpoint history for the loop, closing a dangling ask_human tool call with the human reply. */
  private resumeSeed(
    cp: CheckpointData,
    resumeFrom?: string | { checkpointId: string; reply?: string },
  ): Message[] | undefined {
    if (!resumeFrom) return undefined
    const messages: Message[] = cp.messages.map((m) => ({
      role: m.role,
      content: m.content,
      ...(m.toolCallId ? { tool_call_id: m.toolCallId } : {}),
      ...(m.toolCalls ? { toolCalls: m.toolCalls } : {}),
    }))
    const last = messages[messages.length - 1]
    const pendingAsk = last?.role === 'assistant' ? last.toolCalls?.find((t) => t.name === 'ask_human') : undefined
    if (pendingAsk) {
      const reply = typeof resumeFrom === 'object' ? resumeFrom.reply : undefined
      messages.push({ role: 'tool', content: reply ?? '(no reply provided)', tool_call_id: pendingAsk.id })
    }
    return messages
  }

  /** Fallback for non-member agent names (core agents). */
  async runAgent(agentName: string, task: string): Promise<void> {
    await this.runAndReport(agentName, async () => {
      const agent = this.deps.agents.get(agentName)
      return (await agent.run(task, this.ctx)).output
    })
  }

  private async runAndReport(
    displayName: string,
    run: () => Promise<string>,
  ): Promise<void> {
    try {
      const output = await run()
      console.log(`\n\u2714 ${displayName} result:\n${output}\n`)
    } catch (err) {
      await this.flushTraces()
      // logging and exit belong to the CLI caller; surface the error here
      throw err
    }
    await this.flushTraces()
  }

  /** Flushes pending trace envelopes to the store before the process exits. */
  async flushTraces(): Promise<void> {
    try {
      await this.ctx.tracer.flush()
      await this.evaluateAnomalies()
    } catch (err) {
      console.error(`[run] trace flush failed: ${err instanceof Error ? err.message : String(err)}`)
    }
  }

  /** Scores the recent in-process envelopes and appends any anomalies. */
  private async evaluateAnomalies(): Promise<void> {
    const recent = this.ctx.tracer.getRecent(this.ctx.tracer.size)
    if (recent.length === 0) return
    const anomalies = this.deps.anomalyDetector.evaluate(recent)
    if (anomalies.length === 0) return
    try {
      await appendAnomalies(this.deps.alertsPath, anomalies)
    } catch (err) {
      console.warn(`[run] anomaly persistence failed: ${err instanceof Error ? err.message : String(err)}`)
    }
  }
}

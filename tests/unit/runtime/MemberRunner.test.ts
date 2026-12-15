import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { TrajectoryStore } from '../../../src/core/TrajectoryStore.ts'
import { ConcurrencyQueue } from '../../../src/core/ConcurrencyQueue.ts'

vi.mock('../../../src/llm/LLMRouter.ts', () => ({
  LLMRouter: {
    create: vi.fn(),
    createForMember: vi.fn(),
    knownProviders: vi.fn(),
  },
}))

vi.mock('node:child_process', () => ({
  execFileSync: vi.fn(),
}))

import { MemberRunner, applySandboxProfile, resolveMemberProvider } from '../../../src/runtime/MemberRunner.ts'
import { execFileSync } from 'node:child_process'
import { LLMRouter } from '../../../src/llm/LLMRouter.ts'
import type { LLMConfig } from '../../../src/llm/types.ts'
import { MemberRegistry } from '../../../src/members/MemberRegistry.ts'
import { AgentRegistry } from '../../../src/core/AgentRegistry.ts'
import { AnomalyDetector } from '../../../src/core/AnomalyDetector.ts'
import { EpisodeLearner } from '../../../src/evals/EpisodeLearner.ts'
import { MetricsCollector } from '../../../src/memory/MetricsCollector.ts'
import { AskHumanSignal } from '../../../src/tools/human/AskHumanTool.ts'
import type { RunEvent } from '../../../src/core/RunEventBus.ts'
import type { CheckpointStore } from '../../../src/checkpoint/RunCheckpoint.ts'
import { createTestContext } from '../../helpers/testContext.ts'

function fakeAskHumanProvider(): Record<string, unknown> {
  return {
    complete: vi.fn().mockResolvedValue({
      content: 'need human input',
      toolCalls: [
        { id: 'call_1', name: 'ask_human', args: { question: 'Which region?', context: 'deploy thread' } },
      ],
      usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
      model: 'mock-model',
    }),
    stream: vi.fn(),
    embed: vi.fn(),
    getContextWindow: () => 8192,
    setModel: vi.fn(),
  }
}

function makeRunner(checkpointStore?: CheckpointStore): MemberRunner {
  const runner = new MemberRunner({
    agents: new AgentRegistry(),
    members: new MemberRegistry(),
    episodeLearner: new EpisodeLearner(),
    anomalyDetector: new AnomalyDetector(),
    alertsPath: 'test-alerts.ndjson',
    checkpointStore,
  })
  runner.ctx = createTestContext()
  return runner
}

describe('applySandboxProfile', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.resetModules()
  })

  it('enables dockerIsolation when Docker is available', async () => {
    vi.mocked(execFileSync).mockReturnValue('' as never)
    const { applySandboxProfile: apply } = await import('../../../src/runtime/MemberRunner.ts')
    const config = { security: { sandbox: true } } as LLMConfig
    apply(config)
    expect(execFileSync).toHaveBeenCalledWith('docker', ['info'], expect.objectContaining({ timeout: 5000 }))
    expect(config.security?.dockerIsolation).toBe(true)
    expect(config.security?.strictSkillIntegrity).toBe(true)
  })

  it('falls back to local profile when Docker is unavailable', async () => {
    vi.mocked(execFileSync).mockImplementation(() => { throw new Error('docker not found') })
    const { applySandboxProfile: apply } = await import('../../../src/runtime/MemberRunner.ts')
    const config = { security: { sandbox: true } } as LLMConfig
    apply(config)
    expect(config.security?.dockerIsolation).toBeUndefined()
    expect(config.security?.strictSkillIntegrity).toBe(true)
  })
})

describe('MemberRunner ask_human park', () => {
  it('emits run.awaiting_input, skips run.failed and failure metrics, and rethrows the signal', async () => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeAskHumanProvider() as never)
    const recordSpy = vi.spyOn(MetricsCollector.prototype, 'record')
    const runner = makeRunner()
    const events: RunEvent[] = []
    runner.ctx.events.subscribe((e) => {
      events.push(e)
    })

    try {
      const err = await runner.runMemberTask('builder', 'deploy the app', { provider: 'ollama' } as never).catch((e) => e)
      expect(err).toBeInstanceOf(AskHumanSignal)
      expect((err as AskHumanSignal).payload).toEqual({ question: 'Which region?', context: 'deploy thread' })

      const awaiting = events.filter((e) => e.type === 'run.awaiting_input')
      expect(awaiting).toHaveLength(1)
      expect(awaiting[0]).toMatchObject({
        member: 'builder',
        question: 'Which region?',
        context: 'deploy thread',
      })
      expect(events.some((e) => e.type === 'run.failed')).toBe(false)
      expect(recordSpy).not.toHaveBeenCalled()
    } finally {
      recordSpy.mockRestore()
    }
  })
})

function fakeCompletingProvider(): any {
  return {
    complete: vi.fn().mockResolvedValue({
      content: 'all done',
      toolCalls: [],
      usage: { promptTokens: 3, completionTokens: 2, totalTokens: 5 },
      model: 'mock-model',
    }),
    stream: vi.fn(),
    embed: vi.fn(),
    getContextWindow: () => 8192,
    setModel: vi.fn(),
  }
}

describe('MemberRunner checkpoint store injection', () => {
  it('routes save and updateStatus through the injected CheckpointStore', async () => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeCompletingProvider() as never)
    const store: CheckpointStore = { load: vi.fn(), save: vi.fn(), updateStatus: vi.fn() }
    const runner = makeRunner(store)

    await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)

    expect(store.save).toHaveBeenCalledWith(
      expect.objectContaining({ member: 'builder', task: 'ship it', status: 'running' }),
    )
    expect(store.updateStatus).toHaveBeenCalledWith(expect.any(String), 'completed')
  })

  it('checkpoints the park step with its dangling ask_human tool call', async () => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeAskHumanProvider() as never)
    const store: CheckpointStore = { load: vi.fn(), save: vi.fn(), updateStatus: vi.fn() }
    const runner = makeRunner(store)

    await runner.runMemberTask('builder', 'deploy the app', { provider: 'ollama' } as never).catch(() => undefined)

    expect(store.save).toHaveBeenLastCalledWith(
      expect.objectContaining({
        messages: expect.arrayContaining([
          expect.objectContaining({
            role: 'assistant',
            toolCalls: expect.arrayContaining([expect.objectContaining({ name: 'ask_human' })]),
          }),
        ]),
      }),
    )
  })
})

describe('MemberRunner resume(seed) parity', () => {
  it('replays checkpoint messages and answers the pending ask_human call with the reply', async () => {
    const provider = fakeCompletingProvider()
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(provider as never)
    const cp = {
      id: 'cp-1',
      member: 'builder',
      task: 'deploy the app',
      step: 2,
      messages: [
        { role: 'system' as const, content: 'old system' },
        { role: 'user' as const, content: 'deploy the app' },
        {
          role: 'assistant' as const,
          content: 'need input',
          toolCalls: [{ id: 'call_1', name: 'ask_human', args: { question: 'Which region?' } }],
        },
      ],
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      model: 'mock-model',
      activatedSkills: [],
      status: 'running' as const,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }
    const store: CheckpointStore = { load: vi.fn().mockReturnValue(cp), save: vi.fn(), updateStatus: vi.fn() }
    const runner = makeRunner(store)

    await runner.runMemberTask('builder', 'deploy the app', { provider: 'ollama' } as never, { checkpointId: 'cp-1', reply: 'us-east' })

    const sent: { role: string; content: string; tool_call_id?: string }[] =
      provider.complete.mock.calls[0][0].messages
    expect(store.load).toHaveBeenCalledWith('cp-1')
    expect(sent[0].role).toBe('system')
    expect(sent.some((m) => m.role === 'user' && m.content.includes('deploy the app'))).toBe(true)
    expect(sent).toContainEqual(
      expect.objectContaining({ role: 'tool', content: 'us-east', tool_call_id: 'call_1' }),
    )
  })

  it('bare resumeFrom keeps a dangling ask_human call provider-valid', async () => {
    const provider = fakeCompletingProvider()
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(provider as never)
    const cp = {
      id: 'cp-2',
      member: 'builder',
      task: 'deploy the app',
      step: 1,
      messages: [
        { role: 'user' as const, content: 'deploy the app' },
        {
          role: 'assistant' as const,
          content: 'need input',
          toolCalls: [{ id: 'call_9', name: 'ask_human', args: { question: 'ok?' } }],
        },
      ],
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      model: 'mock-model',
      activatedSkills: [],
      status: 'running' as const,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }
    const store: CheckpointStore = { load: vi.fn().mockReturnValue(cp), save: vi.fn(), updateStatus: vi.fn() }
    const runner = makeRunner(store)

    await runner.runMemberTask('builder', 'deploy the app', { provider: 'ollama' } as never, 'cp-2')

    const sent = provider.complete.mock.calls[0][0].messages
    expect(sent).toContainEqual(
      expect.objectContaining({ role: 'tool', tool_call_id: 'call_9' }),
    )
  })
})

describe('MemberRunner output_format validation', () => {
  beforeEach(() => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeCompletingProvider() as never)
  })

  function runnerWithFormat(output_format: string, mode: 'strict' | 'lenient' = 'lenient'): MemberRunner {
    const runner = makeRunner()
    const deps = (runner as any).deps
    const spec = { ...deps.members.get('builder'), output_format, output_format_mode: mode }
    vi.spyOn(deps.members, 'get').mockReturnValue(spec)
    return runner
  }

  it('does nothing when output matches the declared pattern', async () => {
    const runner = runnerWithFormat('^all done$')
    const { output } = await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)
    expect(output).toBe('all done')
  })

  it('warns and continues in lenient mode on a deviation', async () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    try {
      const runner = runnerWithFormat('^## Plan', 'lenient')
      const { output } = await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)
      expect(output).toBe('all done')
      expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('output_format deviation'))
    } finally {
      warnSpy.mockRestore()
    }
  })

  it('throws OutputFormatError in strict mode on a deviation', async () => {
    const runner = runnerWithFormat('^## Plan', 'strict')
    await expect(runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)).rejects.toThrow(/output_format deviation/)
  })
})

describe('applySandboxProfile', () => {
  it('forces strict integrity and interactive confirmation under sandbox', () => {
    const config = { security: { sandbox: true } } as LLMConfig
    applySandboxProfile(config)
    expect(config.security?.strictSkillIntegrity).toBe(true)
    expect(config.security?.sandbox).toBe(true)
    expect(config.interactive).toBe(true)
  })

  it('preserves an explicitly configured strictSkillIntegrity', () => {
    const config = { security: { sandbox: true, strictSkillIntegrity: true } } as LLMConfig
    applySandboxProfile(config)
    expect(config.security?.strictSkillIntegrity).toBe(true)
  })

  it('leaves the config untouched without sandbox', () => {
    const config = { interactive: false } as LLMConfig
    applySandboxProfile(config)
    expect(config.interactive).toBe(false)
    expect(config.security).toBeUndefined()
  })
})

describe('MemberRunner explicit skill activation (#530, #585)', () => {
  it('loads /skill into the system prompt, strips it from the task, and registers activate_skill', async () => {
    const provider = fakeCompletingProvider()
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(provider as never)
    const runner = makeRunner()
    runner.ctx.skillManifests = new Map([
      [
        'scribe',
        {
          name: 'scribe',
          description: 'Writes commit messages.',
          tier: 'official',
          location: join(process.cwd(), 'skills', 'scribe', 'SKILL.md'),
          directory: join(process.cwd(), 'skills', 'scribe'),
          body: 'SCRIBE BODY',
          resources: [],
        },
      ],
    ])

    // Activating a skill records a local stat, so keep it out of the repo root.
    const projectDir = mkdtempSync(join(tmpdir(), 'runner-skill-'))
    runner.ctx.project.localPath = projectDir
    try {
      await runner.runMemberTask('builder', '/scribe write the message', { provider: 'ollama' } as never)
    } finally {
      rmSync(projectDir, { recursive: true, force: true })
    }

    const request = provider.complete.mock.calls[0][0]
    expect(request.messages[0].content).toContain('SCRIBE BODY')
    // The loop keeps appending to the same array, so find the task message
    // rather than trusting the last element of the captured request.
    const taskMessage = request.messages.find((m: { role: string }) => m.role === 'user')?.content ?? ''
    expect(taskMessage).toContain('write the message')
    expect(taskMessage).not.toContain('/scribe')
    expect((request.tools ?? []).map((tool: { name: string }) => tool.name)).toContain('activate_skill')
  })

  it('gates a skill on the provider the chain will actually use', async () => {
    const provider = { ...fakeCompletingProvider(), getProviderName: () => 'groq' }
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(provider as never)
    const runner = makeRunner()
    runner.ctx.skillManifests = new Map([
      [
        'anthropic-only',
        {
          name: 'anthropic-only',
          description: 'Needs Anthropic.',
          tier: 'community' as const,
          location: join(process.cwd(), 'skills', 'demo', 'SKILL.md'),
          directory: join(process.cwd(), 'skills', 'demo'),
          body: 'ANTHROPIC BODY',
          resources: [],
          modelTargets: { provider: ['anthropic'] },
        },
      ],
    ])

    // No pin and no explicit provider: routing keeps the operator order, but
    // the gate must still see the chain's primary provider (groq here).
    await runner.runMemberTask('builder', '/anthropic-only do it', { providers: [{ name: 'groq' }] } as never)

    const request = provider.complete.mock.calls[0][0]
    expect(request.messages[0].content).not.toContain('ANTHROPIC BODY')
  })
})

describe('MemberRunner trajectory persistence', () => {
  beforeEach(() => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeCompletingProvider() as never)
  })

  function trajectoryId(runner: MemberRunner): string {
    return runner.ctx.correlationId ?? runner.ctx.executionId
  }

  function cleanupTrajectory(runner: MemberRunner): void {
    try {
      rmSync(join(process.cwd(), '.agenthood', 'trajectories', `${trajectoryId(runner)}.json`))
    } catch {
      // already absent
    }
  }

  it('saves a success trajectory loadable by correlation id', async () => {
    const runner = makeRunner()
    try {
      await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)
      const stored = new TrajectoryStore(process.cwd()).load(trajectoryId(runner))
      expect(stored?.member).toBe('builder')
      expect(stored?.task).toBe('ship it')
      expect(stored?.steps).toHaveLength(1)
      expect(stored?.steps[0].status).toBe('success')
      expect(stored?.totalTokens).toBe(5)
    } finally {
      cleanupTrajectory(runner)
    }
  })

  it('keeps every run of one correlation id as its own trajectory', async () => {
    const runner = makeRunner()
    const store = new TrajectoryStore(process.cwd())
    try {
      await runner.runMemberTask('builder', 'first', { provider: 'ollama' } as never)
      await runner.runMemberTask('reviewer', 'second', { provider: 'ollama' } as never)
      const runs = store.list().filter((t) => t.correlationId === trajectoryId(runner))
      expect(runs.map((t) => t.member).sort()).toEqual(['builder', 'reviewer'])
      expect(new Set(runs.map((t) => t.id)).size).toBe(2)
      expect(store.load(trajectoryId(runner))?.member).toBe('builder')
    } finally {
      for (const t of store.list().filter((t) => t.correlationId === trajectoryId(runner))) {
        rmSync(join(process.cwd(), '.agenthood', 'trajectories', `${t.id}.json`))
      }
    }
  })

  it('saves an error trajectory when the run fails', async () => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue({
      ...fakeCompletingProvider(),
      complete: vi.fn().mockRejectedValue(new Error('provider exploded')),
    } as never)
    const runner = makeRunner()
    try {
      await expect(runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)).rejects.toThrow('provider exploded')
      const stored = new TrajectoryStore(process.cwd()).load(trajectoryId(runner))
      expect(stored?.steps[0].status).toBe('error')
      expect(stored?.steps[0].outputSummary).toContain('provider exploded')
    } finally {
      cleanupTrajectory(runner)
    }
  })
})

describe('MemberRunner queue arbitration', () => {
  beforeEach(() => {
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(fakeCompletingProvider() as never)
  })

  function cleanup(runner: MemberRunner): void {
    try {
      rmSync(join(process.cwd(), '.agenthood', 'trajectories', `${runner.ctx.correlationId ?? runner.ctx.executionId}.json`))
    } catch {
      // already absent
    }
  }

  it('submits cli runs at USER priority', async () => {
    const runner = makeRunner()
    runner.ctx.source = 'cli'
    const submitSpy = vi.spyOn((runner as unknown as { queue: ConcurrencyQueue }).queue, 'submit')
    try {
      await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)
      expect(submitSpy).toHaveBeenCalledWith(expect.any(String), 'USER', expect.any(Function))
    } finally {
      cleanup(runner)
    }
  })

  it('submits automated runs at SCHEDULED priority', async () => {
    const runner = makeRunner()
    runner.ctx.source = 'automated'
    const submitSpy = vi.spyOn((runner as unknown as { queue: ConcurrencyQueue }).queue, 'submit')
    try {
      await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never)
      expect(submitSpy).toHaveBeenCalledWith(expect.any(String), 'SCHEDULED', expect.any(Function))
    } finally {
      cleanup(runner)
    }
  })
})

describe('MemberRunner resume restores activated skills (#618)', () => {
  it('re-seeds the run so script authorization and dedup survive an interruption', async () => {
    const provider = fakeCompletingProvider()
    vi.mocked(LLMRouter.createForMember).mockResolvedValue(provider as never)
    const cp = {
      id: 'cp-skills',
      member: 'builder',
      task: 'ship it',
      step: 2,
      messages: [{ role: 'user' as const, content: 'ship it' }],
      usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      model: 'mock-model',
      activatedSkills: ['demo'],
      status: 'running' as const,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }
    const store: CheckpointStore = { load: vi.fn().mockReturnValue(cp), save: vi.fn(), updateStatus: vi.fn() }
    const projectDir = mkdtempSync(join(tmpdir(), 'runner-resume-'))
    mkdirSync(join(projectDir, '.agenthood'), { recursive: true })
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    try {
      const runner = makeRunner(store)
      runner.ctx.project.localPath = projectDir
      runner.ctx.skillManifests = new Map([
        [
          'demo',
          {
            name: 'demo',
            description: 'demo skill',
            tier: 'community' as const,
            location: join(projectDir, 'demo', 'SKILL.md'),
            directory: join(projectDir, 'demo'),
            body: 'demo body',
            resources: [],
          },
        ],
      ])

      await runner.runMemberTask('builder', 'ship it', { provider: 'ollama' } as never, 'cp-skills')

      expect(log).toHaveBeenCalledWith(expect.stringContaining('restored 1 active skill(s)'))
    } finally {
      log.mockRestore()
      rmSync(projectDir, { recursive: true, force: true })
    }
  })
})

describe('resolveMemberProvider', () => {
  const ENV_VARS = ['GROQ_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'OPENCODE_API_KEY', 'OPENROUTER_API_KEY']

  afterEach(() => vi.unstubAllEnvs())

  function env(values: Record<string, string>): void {
    for (const v of ENV_VARS) vi.stubEnv(v, values[v] ?? '')
  }

  it('config provider wins over host pin and environment', () => {
    env({ GROQ_API_KEY: 'k' })
    expect(resolveMemberProvider({ provider: 'anthropic' } as never, 'openai')).toBe('anthropic')
  })

  it('host pin wins over environment', () => {
    env({ GROQ_API_KEY: 'k' })
    expect(resolveMemberProvider({} as never, 'openai')).toBe('openai')
  })

  it('keeps the operator provider order with no pin', () => {
    env({ GROQ_API_KEY: 'k' })
    expect(resolveMemberProvider({ providers: [{ name: 'anthropic' }] } as never)).toBeUndefined()
  })

  it('uses the sole environment key when nothing is configured', () => {
    env({ ANTHROPIC_API_KEY: 'k' })
    expect(resolveMemberProvider({} as never)).toBe('anthropic')
  })

  it('throws when no provider is configured and no key is set', () => {
    env({})
    expect(() => resolveMemberProvider({} as never)).toThrow(/No LLM provider configured/)
  })

  it('throws when several provider keys are set', () => {
    env({ GROQ_API_KEY: 'k', ANTHROPIC_API_KEY: 'k' })
    expect(() => resolveMemberProvider({} as never)).toThrow(/Several provider API keys/)
  })
})

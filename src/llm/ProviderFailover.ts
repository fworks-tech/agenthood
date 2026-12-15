/**
 * src/llm/ProviderFailover.ts
 *
 * Provider failover with circuit breaker, failure classification, probe
 * recovery, and per-member provider preferences.
 *
 * Implements docs/architecture/provider-failover.md:
 * - Failure classification (401/402/429/408/503/404)
 * - Three-state circuit breaker (CLOSED → OPEN → HALF_OPEN → CLOSED)
 * - Probe recovery 30s before cooldown expiry
 * - 5 recovery strategies
 */

import type { ILLMProvider } from './ILLMProvider.ts'
import type { LLMRequest, LLMResponse, LLMChunk } from './types.ts'
import type { ProviderChainConfig } from './providerFailoverTypes.ts'
import type { CircuitBreakerState } from './providerFailoverTypes.ts'
import { classifyError, AllProvidersFailedError } from './ProviderFailoverError.ts'
import { TimeoutError } from './errors.ts'
export { classifyError, AllProvidersFailedError }

/** Cooldown after a permanent failure (bad key, unpaid account). Long enough
 *  to stop hammering, short enough that a fix revives the provider. */
const PERMANENT_COOLDOWN_MS = 5 * 60_000

/**
 * Orchestrates multiple LLM providers with failover, circuit breaker,
 * failure classification, and probe recovery.
 *
 * Usage:
 * ```
 * const chain = new ProviderChain([groq, openai, ollama], ['groq', 'openai', 'ollama'])
 * const response = await chain.complete(request)
 * ```
 *
 * If the first provider fails, the chain tries the next, applying
 * retry strategies and circuit breaker state per provider.
 */
export class ProviderChain implements ILLMProvider {
  private circuitBreakers = new Map<string, CircuitBreakerState>()
  private announcedPrimary = new Set<string>()
  private providerNames: string[]
  readonly modelMap: Map<string, string[]>

  constructor(
    private providers: ILLMProvider[],
    providerNames?: string[],
    private readonly chainConfig: ProviderChainConfig = {},
    modelMap?: Map<string, string[]>,
  ) {
    this.providerNames = providerNames ?? providers.map((p) => p.constructor.name.replace('Provider', '').toLowerCase())
    this.modelMap = modelMap ?? new Map()
    for (const name of this.providerNames) {
      this.circuitBreakers.set(name, this.freshState())
    }
  }

  /** complete() keeps its own loop on purpose: attempts run through
   * executeWithStrategy (per-provider retries with index backoff, then model
   * fallbacks) and the terminal error carries the last failure's category.
   * Delegating to withActiveProviders would run model fallbacks twice. */
  async complete(request: LLMRequest): Promise<LLMResponse> {
    const errors: string[] = []
    const active = this.requireActiveProviders()

    for (let i = 0; i < active.length; i++) {
      const provider = active[i]
      const name = this.providerName(provider)
      const breaker = this.circuitBreakers.get(name)!

      if (breaker.state === 'OPEN') {
        continue
      }

      this.announce(name, i === 0)

      try {
        const result = await this.executeWithStrategy(provider, request, i)
        this.onSuccess(name)
        return { ...result, provider: name }
      } catch (err) {
        this.recordProviderFailure(name, err, errors)

        if (i === active.length - 1) {
          console.info(`All providers exhausted`)
          throw new AllProvidersFailedError(errors, classifyError(err).category)
        }
      }
    }

    throw new AllProvidersFailedError(errors)
  }

  async stream(request: LLMRequest): Promise<AsyncGenerator<LLMChunk>> {
    return this.withActiveProviders(async (provider) => {
      const gen = await provider.stream(request)
      const first = await gen.next()
      if (first.done) return emptyGenerator()
      return firstChunkGenerator(first.value, gen)
    })
  }

  async embed(text: string): Promise<number[]> {
    return this.withActiveProviders(async (provider) => provider.embed(text))
  }

  /**
   * Shared failover loop for stream/embed. Iterates active providers,
   * tries each with model fallbacks, and handles breaker tripping.
   */
  private async withActiveProviders<T>(
    attempt: (provider: ILLMProvider, name: string) => Promise<T>,
  ): Promise<T> {
    const errors: string[] = []
    const active = this.requireActiveProviders()

    for (const provider of active) {
      const name = this.providerName(provider)
      const breaker = this.circuitBreakers.get(name)!

      if (breaker.state === 'OPEN') continue

      this.announce(name, errors.length === 0)

      try {
        const result = await attempt(provider, name)
        this.onSuccess(name)
        return result
      } catch (err) {
        try {
          const result = await this.tryRemainingModels(provider, name, () => attempt(provider, name), err)
          this.onSuccess(name)
          return result
        } catch (finalError) {
          this.recordProviderFailure(name, finalError, errors)
        }
      }
    }

    console.info('All providers exhausted')
    throw new AllProvidersFailedError(errors)
  }

  private recordProviderFailure(name: string, err: unknown, errors: string[]): void {
    const classified = classifyError(err)
    const msg = err instanceof Error ? err.message : String(err)
    errors.push(`${name}: ${msg}`)

    if (classified.permanent) {
      // long but finite: a rotated key or a fixed account must be able to
      // revive this provider without restarting a long-lived host
      this.tripBreaker(name, PERMANENT_COOLDOWN_MS, true)
    } else if (classified.retryable) {
      this.tripBreaker(name, classified.cooldownMs)
    }
  }

  /** Permanent failures other than a missing model end the fallback walk. */
  private static isHardStop(classified: ReturnType<typeof classifyError>): boolean {
    return classified.permanent && classified.category !== 'model_not_found'
  }

  /** Shared model-fallback path: re-attempt on each remaining model until one
   * succeeds or a hard-stop failure ends the walk; throws the last error.
   * The provider is left on its configured model: it is shared via the
   * LLMRouter instance cache, so a sticky fallback would leak into later runs. */
  private async tryRemainingModels<T>(
    provider: ILLMProvider,
    name: string,
    attempt: () => Promise<T>,
    firstError: unknown,
  ): Promise<T> {
    let lastError = firstError
    const models = this.modelMap.get(name) ?? []
    try {
      if (!ProviderChain.isHardStop(classifyError(firstError))) {
        for (const model of models.slice(1)) {
          try {
            provider.setModel(model)
            return await attempt()
          } catch (err) {
            lastError = err
            if (ProviderChain.isHardStop(classifyError(err))) break
          }
        }
      }
      throw lastError
    } finally {
      if (models.length > 0) provider.setModel(models[0])
    }
  }

  /** Test-only construction helper: production chains are assembled by
   * LLMRouter.buildChainFromEntries, which owns config and redaction wiring. */
  static buildChain(
    providers: Map<string, ILLMProvider>,
    preferred: string,
    fallbackOrder: string[],
    modelMap?: Map<string, string[]>,
  ): { chain: ProviderChain; names: string[] } {
    const ordered = [preferred, ...fallbackOrder.filter((f) => f !== preferred)]
    const available: ILLMProvider[] = []
    const names: string[] = []

    for (const name of ordered) {
      const p = providers.get(name)
      if (p) {
        available.push(p)
        names.push(name)
      }
    }

    return { chain: new ProviderChain(available, names, undefined, modelMap), names }
  }

  // Scope: complete() only: stream() is long-lived by design and embed() is
  // local/cheap, so neither gets the per-request cap. TODO: pass an
  // AbortController through providers to cancel the in-flight request on timeout.
  private completeWithTimeout(provider: ILLMProvider, request: LLMRequest): Promise<LLMResponse> {
    const ms = Math.max(1_000, this.chainConfig.requestTimeoutMs ?? 60_000)
    let timer: ReturnType<typeof setTimeout>
    return Promise.race([
      provider.complete(request).finally(() => clearTimeout(timer)),
      new Promise<LLMResponse>((_, reject) => {
        timer = setTimeout(() => reject(new TimeoutError(this.providerName(provider))), ms)
        timer.unref()
      }),
    ])
  }

  private async executeWithStrategy(
    provider: ILLMProvider,
    request: LLMRequest,
    index: number,
  ): Promise<LLMResponse> {
    let lastError: unknown

    // cheap failover: 250ms base, capped, so 5-provider chain stays well under 60s Vercel budget
    for (let retry = 0; retry < 2; retry++) {
      try {
        if (retry > 0) {
          await sleep(250 * Math.pow(2, retry - 1 + Math.min(index, 1)))
        }
        return await this.completeWithTimeout(provider, request)
      } catch (err) {
        lastError = err
        if (ProviderChain.isHardStop(classifyError(err))) throw err
      }
    }

    return this.tryRemainingModels(
      provider,
      this.providerName(provider),
      () => this.completeWithTimeout(provider, request),
      lastError,
    )
  }

  private onSuccess(name: string): void {
    const breaker = this.circuitBreakers.get(name)
    if (!breaker) return
    breaker.state = 'CLOSED'
    breaker.failureCount = 0
    breaker.cooldownUntil = 0
    breaker.probeScheduledAt = 0
  }

  private tripBreaker(name: string, cooldownMs: number, permanent = false): void {
    const breaker = this.circuitBreakers.get(name)
    if (!breaker) return

    breaker.failureCount++

    // A permanent failure (bad key, unpaid account) trips on the spot: waiting
    // for the threshold just burns the remaining attempts on a dead provider.
    if (!permanent) {
      const threshold = this.chainConfig.failureThreshold ?? 1
      if (breaker.failureCount < threshold) return
    }

    breaker.state = 'OPEN'
    const effectiveCooldown = this.chainConfig.cooldownMs ?? cooldownMs
    breaker.cooldownUntil = effectiveCooldown === Infinity ? Infinity : Date.now() + effectiveCooldown

    if (this.chainConfig.probeEnabled ?? true) {
      if (effectiveCooldown > 30_000 && effectiveCooldown !== Infinity) {
        breaker.probeScheduledAt = Date.now() + effectiveCooldown - 30_000
      } else {
        breaker.probeScheduledAt = 0
      }
    } else {
      breaker.probeScheduledAt = 0
    }
  }

  private requireActiveProviders(): ILLMProvider[] {
    const active = this.computeActiveProviders()
    if (active.length === 0) {
      throw new AllProvidersFailedError(['all providers in OPEN state'], 'unavailable')
    }
    return active
  }

  private computeActiveProviders(): ILLMProvider[] {
    for (const [, breaker] of this.circuitBreakers) {
      if (breaker.state !== 'OPEN') continue

      const probeEnabled = this.chainConfig.probeEnabled ?? true
      if (probeEnabled && breaker.probeScheduledAt > 0 && Date.now() >= breaker.probeScheduledAt) {
        breaker.state = 'HALF_OPEN'
        breaker.probeScheduledAt = 0
        continue
      }

      if (breaker.cooldownUntil > 0 && breaker.cooldownUntil !== Infinity && Date.now() >= breaker.cooldownUntil) {
        breaker.state = 'HALF_OPEN'
        breaker.cooldownUntil = 0
      }
    }

    return this.providers.filter((p) => {
      const breaker = this.circuitBreakers.get(this.providerName(p))
      if (!breaker) return true
      return breaker.state !== 'OPEN'
    })
  }

  private providerName(provider: ILLMProvider): string {
    const idx = this.providers.indexOf(provider)
    return idx >= 0 && idx < this.providerNames.length
      ? this.providerNames[idx]
      : provider.constructor.name.replace('Provider', '').toLowerCase()
  }

  /**
   * Announces a provider transition exactly once. The "Using X (primary)"
   * line is emitted a single time per chain instance; fallbacks stay
   * per-call so operator logs show every hop without 20 identical lines.
   */
  private announce(name: string, isPrimary: boolean): void {
    if (isPrimary) {
      if (this.announcedPrimary.has(name)) return
      this.announcedPrimary.add(name)
      console.info(`Using ${name} (primary)`)
      return
    }
    console.info(`Falling back to ${name}`)
  }

  private freshState(): CircuitBreakerState {
    return { state: 'CLOSED', failureCount: 0, cooldownUntil: 0, probeScheduledAt: 0 }
  }

  getBreakerState(name: string): CircuitBreakerState | undefined {
    return this.circuitBreakers.get(name)
  }

  setModel(model: string): void {
    const first = this.providers[0]
    if (first) first.setModel(model)
  }

  getContextWindow(): number {
    return this.providers[0]?.getContextWindow() ?? 8192
  }

  /** The provider that serves the next request (first initialized in the chain). */
  getProviderName(): string | undefined {
    return this.providerNames[0]
  }

  getModel(): string {
    return this.providers[0]?.getModel?.() ?? ''
  }
}

function emptyGenerator(): AsyncGenerator<LLMChunk> {
  return (async function* () {})()
}

function firstChunkGenerator(
  first: LLMChunk,
  rest: AsyncGenerator<LLMChunk>,
): AsyncGenerator<LLMChunk> {
  return (async function* () {
    yield first
    yield* rest
  })()
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { validateApiKeys, MissingApiKeyError, detectSoleProvider } from '../../../src/llm/validateApiKeys.ts'
import type { LLMConfig } from '../../../src/llm/types.ts'

const ENV_VARS = ['GROQ_API_KEY', 'OPENAI_API_KEY', 'ANTHROPIC_API_KEY', 'OPENCODE_API_KEY', 'OPENROUTER_API_KEY'] as const
const ORIGINAL: Record<string, string | undefined> = {}

beforeEach(() => {
  for (const v of ENV_VARS) {
    ORIGINAL[v] = process.env[v]
    delete process.env[v]
  }
})

afterEach(() => {
  for (const v of ENV_VARS) {
    if (ORIGINAL[v] !== undefined) {
      process.env[v] = ORIGINAL[v]
    } else {
      delete process.env[v]
    }
  }
})

describe('validateApiKeys', () => {
  it('throws MissingApiKeyError when groq selected and no GROQ_API_KEY', () => {
    expect(() => validateApiKeys({ provider: 'groq' })).toThrow(MissingApiKeyError)
  })

  it('error message includes signup URL for groq', () => {
    try {
      validateApiKeys({ provider: 'groq' })
      throw new Error('should have thrown')
    } catch (err) {
      expect(err).toBeInstanceOf(MissingApiKeyError)
      expect((err as Error).message).toContain('https://console.groq.com')
      expect((err as Error).message).toContain('GROQ_API_KEY')
    }
  })

  it('passes when GROQ_API_KEY is set for groq provider', () => {
    process.env.GROQ_API_KEY = 'test-key'
    expect(() => validateApiKeys({ provider: 'groq' })).not.toThrow()
  })

  it('throws when openai selected and no OPENAI_API_KEY', () => {
    expect(() => validateApiKeys({ provider: 'openai' })).toThrow(MissingApiKeyError)
  })

  it('error message includes signup URL for openai', () => {
    try {
      validateApiKeys({ provider: 'openai' })
      throw new Error('should have thrown')
    } catch (err) {
      expect((err as Error).message).toContain('https://platform.openai.com/api-keys')
    }
  })

  it('passes when OPENAI_API_KEY is set for openai provider', () => {
    process.env.OPENAI_API_KEY = 'test-key'
    expect(() => validateApiKeys({ provider: 'openai' })).not.toThrow()
  })

  it('throws when anthropic selected and no ANTHROPIC_API_KEY', () => {
    expect(() => validateApiKeys({ provider: 'anthropic' })).toThrow(MissingApiKeyError)
  })

  it('error message includes signup URL for anthropic', () => {
    try {
      validateApiKeys({ provider: 'anthropic' })
      throw new Error('should have thrown')
    } catch (err) {
      expect((err as Error).message).toContain('https://console.anthropic.com')
    }
  })

  it('passes when ANTHROPIC_API_KEY is set for anthropic provider', () => {
    process.env.ANTHROPIC_API_KEY = 'test-key'
    expect(() => validateApiKeys({ provider: 'anthropic' })).not.toThrow()
  })

  it('skips validation entirely for ollama provider', () => {
    expect(() => validateApiKeys({ provider: 'ollama' })).not.toThrow()
  })

  it('skips validation for unknown providers (no key required)', () => {
    expect(() => validateApiKeys({ provider: 'custom-local' })).not.toThrow()
  })

  it('validates only the selected provider, not others', () => {
    process.env.GROQ_API_KEY = 'test-key'
    expect(() => validateApiKeys({ provider: 'groq' })).not.toThrow()
  })

  it('validates the first failover entry when no explicit provider is set', () => {
    expect(() => validateApiKeys({ providers: [{ name: 'opencode', priority: 1 }, { name: 'groq', priority: 2 }] }))
      .toThrow(MissingApiKeyError)
  })

  it('passes when the first failover entry key is set', () => {
    process.env.OPENCODE_API_KEY = 'test-key'
    expect(() => validateApiKeys({ providers: [{ name: 'opencode', priority: 1 }, { name: 'groq', priority: 2 }] }))
      .not.toThrow()
  })

  it('validates opencode-go with OPENCODE_API_KEY', () => {
    expect(() => validateApiKeys({ provider: 'opencode-go' })).toThrow(MissingApiKeyError)
    process.env.OPENCODE_API_KEY = 'test-key'
    expect(() => validateApiKeys({ provider: 'opencode-go' })).not.toThrow()
  })

  it('uses apiKey from config.providers entries when env var missing', () => {
    const config: LLMConfig = {
      provider: 'groq',
      providers: [{ name: 'groq', apiKey: 'config-provided-key' }],
    }
    expect(() => validateApiKeys(config)).not.toThrow()
  })

  it('throws when apiKey is empty string in providers entry', () => {
    const config: LLMConfig = {
      provider: 'groq',
      providers: [{ name: 'groq', apiKey: '' }],
    }
    expect(() => validateApiKeys(config)).toThrow(MissingApiKeyError)
  })

  it('does not call process.exit', () => {
    const spy = vi.spyOn(process, 'exit') as any
    try {
      validateApiKeys({ provider: 'groq' })
    } catch {
      // the provider is expected to reject this key without throwing
    }
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })
})
describe('detectSoleProvider', () => {
  it('returns undefined when no provider key is set', () => {
    expect(detectSoleProvider()).toBeUndefined()
  })

  it('returns the provider whose key is the only one set', () => {
    process.env.GROQ_API_KEY = 'test-key'
    expect(detectSoleProvider()).toBe('groq')
  })

  it('throws when several provider keys are set instead of picking one', () => {
    process.env.GROQ_API_KEY = 'test-key'
    process.env.ANTHROPIC_API_KEY = 'test-key'
    expect(() => detectSoleProvider()).toThrow(/Several provider API keys/)
  })

  it('throws when one key maps to several providers', () => {
    process.env.OPENCODE_API_KEY = 'test-key'
    expect(() => detectSoleProvider()).toThrow(/works for both/)
  })
})

describe('validateApiKeys neutral provider resolution', () => {
  it('validates the sole non-Groq key instead of assuming groq', () => {
    process.env.ANTHROPIC_API_KEY = 'test-key'
    expect(() => validateApiKeys({})).not.toThrow()
  })

  it('defers to run-path guidance when no provider is configured', () => {
    expect(() => validateApiKeys({})).not.toThrow()
  })

  it('surfaces the ambiguous shared key instead of assuming a provider', () => {
    process.env.OPENCODE_API_KEY = 'test-key'
    expect(() => validateApiKeys({})).toThrow(/works for both/)
  })
})

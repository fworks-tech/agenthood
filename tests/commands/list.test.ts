import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

vi.mock('node:fs', async (importOriginal) => {
  const actual = await importOriginal<typeof import('node:fs')>()
  return { ...actual, existsSync: vi.fn(() => false), readFileSync: vi.fn(actual.readFileSync) }
})

import { existsSync, readFileSync } from 'node:fs'

describe('list command', () => {
  let output = ''

  beforeEach(() => {
    output = ''
    vi.spyOn(console, 'log').mockImplementation((...args) => {
      output += args.join(' ') + '\n'
    })
    vi.mocked(existsSync).mockReturnValue(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('lists all members', async () => {
    const { list } = await import( '../../src/commands/list.ts')
    const { MemberRegistry } = await import( '../../src/members/MemberRegistry.ts')
    await list()
    const members = new MemberRegistry().list().map((m) => m.name)
    expect(members.length).toBeGreaterThan(0)
    for (const m of members) {
      expect(output).toContain(m)
    }
  })

  it('shows inactive status when no skill files exist', async () => {
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toContain('⬜')
    expect(output).not.toContain('✅  active')
  })

  it('shows active for members whose skill file exists', async () => {
    vi.mocked(existsSync).mockImplementation((p) =>
      typeof p === 'string' && p.includes('scribe')
    )
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toMatch(/✅\s{2}/)
    expect(output).toContain('⬜')
  })

  it('prints the Society heading', async () => {
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toContain('The Society')
  })

  it('includes permission and provider columns', async () => {
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toContain('Permission')
    expect(output).toContain('Provider')
    // No built-in provider preference: the column is empty for shipped members
    expect(output).toMatch(/scribe[^\n]*\s-\s/)
    expect(output).toMatch(/doorman[^\n]*\s-\s/)
    expect(output).toContain('standard')
    expect(output).toContain('restricted')
  })

  it('shows token estimates for active skills', async () => {
    vi.mocked(existsSync).mockImplementation((p) =>
      typeof p === 'string' && p.includes('scribe')
    )
    vi.mocked(readFileSync).mockReturnValue('x'.repeat(400))
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toContain('~100')
  })

  it('prints a context budget summary', async () => {
    const { list } = await import( '../../src/commands/list.ts')
    await list()
    expect(output).toContain('Context budget')
    expect(output).toContain('%')
  })
})

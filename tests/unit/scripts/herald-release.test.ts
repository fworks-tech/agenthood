import { describe, it, expect } from 'vitest'
// @ts-expect-error untyped plugin
import { analyzeCommits } from '@semantic-release/commit-analyzer'
// @ts-expect-error untyped mjs module
import { changelogSection, parseCommits, latestTag, PARSER_OPTS, dependencySection } from '../../../scripts/herald-release.mjs'

describe('herald-release, latestTag', () => {
  it('picks the highest valid semver tag', () => {
    expect(latestTag(['v1.2.0', 'v1.10.0', 'v1.2.9'])).toBe('v1.10.0')
  })

  it('ignores tags that are not stable semver', () => {
    expect(latestTag(['v1.2.0', 'vBROKEN', 'v3.62.0rc1', 'v1.2.3-pre', 'v0.9.0'])).toBe('v1.2.0')
  })

  it('returns null when there are no tags', () => {
    expect(latestTag([])).toBeNull()
    expect(latestTag(['vBROKEN', 'v1.2.3-pre', 'v3.62.0rc1'])).toBeNull()
  })
})

describe('herald-release, changelogSection', () => {
  const notes = '# [3.63.0](https://github.com/fworks-tech/agenthood/compare/v3.62.0...v3.63.0) (2026-09-09)\n\n### Features\n\n* **cli:** add something ([9d0f](https://github.com/fworks-tech/agenthood/commit/9d0f))'

  it('does not duplicate the version H1 (generateNotes already emits it)', () => {
    const section = changelogSection({ notes, version: '3.63.0' })
    const headers = section.match(/^# \[3\.63\.0\]/gm) ?? []
    expect(headers).toHaveLength(1)
  })

  it('normalizes trailing blank lines to exactly the prepending separator', () => {
    const section = changelogSection({ notes: notes + '\n\n\n' })
    expect(section.endsWith('\n\n')).toBe(true)
    expect(section).not.toMatch(/\n{3,}$/)
  })
})

describe('herald-release, breaking headers', () => {
  it('reads the ! marker as a major release', async () => {
    // The Angular preset no longer declares the breaking-header pattern.
    // Without PARSER_OPTS, `feat!:` and `refactor!:` parse as no release, and
    // a major ships as a minor.
    const context = {
      commits: [
        { hash: 'a', message: 'feat(skills)!: enforce allowed-tools at call time' },
        { hash: 'b', message: 'refactor!: remove the no-op span API' },
      ],
      logger: { log() {} },
    } as unknown as Parameters<typeof analyzeCommits>[1]

    const type = await analyzeCommits({ parserOpts: PARSER_OPTS }, context)
    expect(type).toBe('major')
  })
})

describe('herald-release, parseCommits', () => {  const raw = [
    'abc1234\nfeat(cli): add helpers↯',
    'def5678\nfix(cli): handle windows paths\n\nbody continues\n↯',
  ].join('')

  it('splits on ordered log separator and maps hash/body', () => {
    const commits = parseCommits(raw)
    expect(commits).toEqual([
      { hash: 'abc1234', message: 'feat(cli): add helpers', gitTags: '' },
      { hash: 'def5678', message: 'fix(cli): handle windows paths\n\nbody continues', gitTags: '' },
    ])
  })

  it('drops empty blocks', () => {
    expect(parseCommits('')).toEqual([])
  })
})

describe('herald-release, dependencySection', () => {
  const commit = (hash: string, message: string) => ({ hash, message, gitTags: '' })

  it('surfaces deps and llm catalog chores the preset hides', () => {
    const section = dependencySection([
      commit('a06cd99', 'chore(deps): bump @anthropic-ai/sdk from 1.17.0 to 1.18.0 (#1198)'),
      commit('30bd7b0', 'chore(llm): sync OpenCode model catalog (#1199)'),
    ])
    expect(section).toContain('### Dependencies')
    expect(section).toContain('bump @anthropic-ai/sdk from 1.17.0 to 1.18.0 (#1198) (a06cd99)')
    expect(section).toContain('sync OpenCode model catalog (#1199) (30bd7b0)')
  })

  it('leaves other chores and release-worthy commits out', () => {
    expect(
      dependencySection([
        commit('1', 'chore(release): v4.5.1 (#1188)'),
        commit('2', 'feat(cli): add something'),
        commit('3', 'docs(academy): rewrite prose'),
      ]),
    ).toBe('')
  })
})

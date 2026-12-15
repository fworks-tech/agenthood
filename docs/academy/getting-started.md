# Getting Started with Agenthood

> **New to AI agent concepts?** Start with [Level 1](level-1-genai-rag-basics/README.md) first. This page is the practical setup track for using Agenthood.

## What is Agenthood

Agenthood is a suite of specialized AI agents that automate the work around your code: commit messages, PR reviews, security audits, changelogs, and more. It is one practical way to apply the concepts taught in this Academy.

Key terms used in this guide:

- **Agent:** an AI system that decides steps, uses tools, and works toward a goal.
- **Skill:** a folder with a `SKILL.md` file that tells an AI client how to do a specific job.
- **Member:** an Agenthood persona (for example, The Scribe) with a role, tools, and a skill.
- **The Society:** the set of Agenthood members and the standards they follow.

There are two ways to use members:

- **Runtime mode**: agents run on their own through the TypeScript CLI. They reason, use tools, and produce results without you prompting each step.
- **Skill mode**: members load as Markdown skill files into Claude Code, Copilot, or any agent runtime that supports skill files.

Both modes use the same member definitions. Use runtime mode for automation and skill mode for assisted work.

---

## Quick install

```bash
npm install --save-dev agenthood
npx agenthood init          # interactive setup (~2 minutes)
npx agenthood check         # verify everything is in place
```

Requirements: Node.js 22+, `git`, and `gh` CLI for PR sync. No API key required for basic setup.

---

## Command reference

| Command | What it does |
|---------|-------------|
| `init` | Install hooks, templates, and member skills into your project |
| `check` | Health check: confirm the Society is fully operational |
| `run <member> "<task>"` | Invoke a member as an autonomous agent |
| `list` | List all members with activation status |
| `pr-sync --pr <N>` | Auto-sync PR body with new commits |
| `activate <member>` | Enable a member's skill file in your runtime |
| `deactivate <member>` | Disable a member's skill file |
| `oath` | Read the Society oath |
| `eject` | Remove all Society files from your project |
| `diff [member]` | Show SKILL.md changes vs the versions locked in `agenthood.lock` |
| `skills [--show-disabled]` | List discovered skills in catalog order, and what is filtered out |

---

## Explicit skill activation

A task can start with one or more `/skill-name` tokens. They load that skill's
full instructions **before** the model reads the task, so you decide which
instructions it gets:

```bash
npx agenthood run builder "/scribe write the commit message for this diff"
npx agenthood run reviewer "/warden /auditor review this change"
npx agenthood run builder "/warden off implement the fix"
```

- `/name` activates; `/name off` keeps the skill out of this run.
- Only a leading run of slash tokens counts: a `/` inside a sentence is prose.
- An unknown name is reported and stripped, so a typo never reaches the model as
  a stray path.
- Activation goes through the same tool as model-driven activation, so the token
  budget, `metadata.conditions`, and `fallback` chains all apply.

The same skills are visible to a client that reads skill files: `npx agenthood init`
installs each member under its runtime's skill directory, where the client
exposes it as `/skill-name`. See the [activation matrix](skills-reference.md#invoking-a-member).

---

## Your first commit workflow

1. **Write code**: make changes in your project.
2. **Stage**: `git add -p`
3. **Commit**: `git commit`. The Doorman validates your message against conventional commits. If it fails, you get a clear reason and a suggestion.
4. **Push**: pre-push hooks run tests before the branch leaves your machine.
5. **Open a PR**: the PR body is pre-filled with the Society's template (`## What changed`, `## Why`, `## How to test`).
6. **Review**. The Reviewer checks correctness, security, performance, maintainability, and test coverage.
7. **Release**. The Herald determines the semver bump, generates the changelog, and publishes to npm.

Every step is automated, and each one has a member responsible for it.

---

## CI pipeline

The Society ships 7 workflows that enforce standards on every push and PR:

| Workflow | Members | What it does |
|----------|---------|-------------|
| `pr.yml` | Doorman, Auditor, Scribe, Warden, Librarian, Sentinel, Tester | 7 merged PR checks: commit messages, secrets, labels, file sizes, docs sync, member structure, test suite |
| `reviewer.yml` | The Reviewer | Reviews every pushed diff via LLM, posts findings as PR comment |
| `herald.yml` | The Herald | Posts a CI summary comment on every PR |
| `semantic-release.yml` | The Herald | Automated release and npm publish |
| `vscode-extension.yml` | The Envoy | Builds, tests, and packages the VS Code extension |
| `publish-vsce.yml` | The Envoy | Publishes extension to VS Code Marketplace on release |
| `distribution.yml` | The Envoy | Skills.sh verification, SkillsMP schema validation, traction badges |

These run on GitHub Actions. Every check must pass before merge.

---

## PR body sync

`npx agenthood pr-sync` keeps PR descriptions accurate as new commits land (replaced The Manuscript in v2.0.0). A `<!-- pr-sync: sha=... -->` marker splits the body into two zones: your narrative above, auto-generated content below.

```bash
# Fast path: no API key required, runs in CI
npx agenthood pr-sync --pr 42

# Preview changes without publishing
npx agenthood pr-sync --pr 42 --dry-run

# Context-aware: load conventions/ADRs through a member
npx agenthood run scribe "sync PR #42"
```

On each run, the sync detects new commits since the last marker, updates the `## What Changed` section, and can post a review comment. Each sync replaces the generated list with all commits added since the previous sync (not just the latest commit), so `## What Changed` may still omit earlier PR changes from before that baseline and should not be treated as a complete PR description. Your `## Why` and `## How to Test` sections are never touched.

For the full breakdown, see the [Skills Reference](skills-reference.md).

---

## Configuration

The Society reads from `.agenthood/config.json`, scaffolded by `init`:

```json
{
  "version": "1",
  "runtime": "claude-code",
  "members": ["scribe", "architect", "reviewer", "..."],
  "hooks": { "hooksPath": ".githooks" },
  "conventions": {
    "commitTemplate": ".gitmessage",
    "commitlintConfig": "commitlint.config.ts"
  },
  "providers": [
    { "name": "anthropic", "model": "claude-sonnet-5", "priority": 1 },
    { "name": "groq", "model": "llama-3.3-70b-versatile", "priority": 2 }
  ],
  "qualityGates": { "typescript": true, "tests": true, "lint": true }
}
```

**Key environment variables:**

The runtime automatically loads variables from a `.env` file in your project root.

| Variable | Required for | Default |
|----------|-------------|---------|
| `GROQ_API_KEY` | Runtime mode, Groq provider (free at console.groq.com) | - |
| `OPENCODE_API_KEY` | Runtime mode, OpenCode Go or Zen provider (free tier at opencode.ai) | - |
| `ANTHROPIC_API_KEY` | Runtime mode, Anthropic provider | - |
| `OPENAI_API_KEY` | Runtime mode, OpenAI provider | - |
| `GITHUB_TOKEN` | PR sync (auto-set in CI) | - |

There is no default provider: list the ones you use in `.agenthood/config.json`, or set exactly one key and the runtime uses it. One key must identify one provider: `OPENCODE_API_KEY` serves both `opencode` and `opencode-go`, so choose one explicitly. No API key is needed for skill-file mode or for `pr-sync` in CI.

---

## Alternative path: skill files

If you use Claude Code, Copilot, or another assistant, load members as skill files:

```bash
npx agenthood init
# Select your runtime when prompted: skills are installed automatically
```

The assistant loads the member's SKILL.md as context. Ask the Reviewer to check your PR, ask the Auditor to scan your auth flow. They know their role.

---

## Next steps

- [5-minute skill creation quickstart](quickstart.md): one working `SKILL.md` in under 20 lines
- [Skills Reference](skills-reference.md): all members, their tools, and invocation syntax
- [Level 1: GenAI & RAG Basics](level-1-genai-rag-basics/): LLMs, prompt engineering, RAG
- [Level 2: AI Agent Essentials](level-2-agent-essentials/): memory, planning, multi-agent
- [Level 3: Advanced Agent Skills](level-3-advanced-skills/): integration, performance, production
- [Architecture Decision Records](../adr/): why the Society is built the way it is
- [Online docs](https://agenthood.flabs.tech/getting-started/): hosted version of this guide

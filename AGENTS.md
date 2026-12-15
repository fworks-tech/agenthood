# AGENTS.md: The Member Registry

This file is the agent-agnostic convention source for the Agenthood.
All AI coding agents (Claude Code, Copilot, Codex) should read this file
to understand the Society's standards before taking any action in a repository.

---

## Commit Standards

- Follow [Conventional Commits](https://www.conventionalcommits.org/) strictly
- Format: `type(scope)!: subject`; `!` marks breaking changes
- Types: `feat`, `fix`, `docs`, `test`, `refactor`, `ci`, `chore`, `revert`
- Subject: imperative, lowercase, ≤150 chars, no trailing period
- One logical change per commit. If in doubt, split it
- Never write: `fix stuff`, `wip`, `update`, `changes`, `misc`, `asdf`
- Never add `Co-Authored-By` footers: commits carry the author's identity only

## Branch Standards

- **Always start a new branch from the latest default branch**: `git fetch origin && git checkout main && git pull origin main && git checkout -b type/issue-NUMBER-description`
- One branch per issue: `type/issue-NUMBER-short-description`
- Never commit directly to `main`
- Branch names are lowercase, hyphenated, no spaces

## Pull Request Standards

- Every PR links to an issue via `Closes #N` or `Fixes #N`
- PR title follows the same Conventional Commits format as commits
- PR description answers: what changed, why, how to test
- **HARD GATE: Never merge unless ALL of the following are green:**
  - **All CI checks** (GitHub Actions workflows, every job, every check)
  - **Tests** (`npm test` or equivalent, zero failures)
  - **Build** (`npm run build` or equivalent, zero errors)
  - **Lint** (`npm run lint` or equivalent, zero warnings/errors)
- A red CI run is a blocking failure. No exceptions. Rebase, fix, re-run. Do not merge on a previous green run if the latest run is red.
- If CI fails after merge conflicts are resolved, you must re-run CI and wait for green before merging.

## Agent Behavior Rules

- Always create a branch before making changes
- Always run tests before considering a task complete
- Always prefer editing existing files over creating new ones
- Never add comments that explain *what*. Only *why*, when non-obvious
- Never introduce abstractions beyond what the task requires
- Never push to remote without explicit user confirmation
- Never merge without explicit user confirmation
- **Never merge a PR with failing CI**: verify `gh pr checks` shows ALL green before merging

## The Members

Load skills from `skills/` to activate specialized agents:

- `scribe`: commit messages, PR descriptions, changelogs
- `architect`: spec-driven development, planning, ADRs
- `builder`: coding, implementation, refactoring, test updates, local validation
- `reviewer`: code review, quality gates
- `tester`: TDD, test generation, coverage
- `debugger`: error triage, root cause analysis
- `auditor`: security review, dependency audit
- `herald`: semantic versioning, release notes
- `librarian`: documentation, knowledge management
- `doorman`: validation, health checks, enforcement
- `oracle`: institutional knowledge, member authoring templates, naming guidance
- `envoy`: cross-provider translation, bootstrap generation, convention validation
- `sentinel`: Society document integrity, cross-member contradiction detection, structural drift
- `warden`: code smell detection, complexity enforcement, architectural boundary violations
- `steward`: context economy, member routing, provider cache strategy, session triage
- `mediator`: first-in-line intent routing, handoff sequencing
- `operator`: runtime health, deployment, incidents, rollback, monitoring
- `strategist`: goal refinement, requirement discovery, ambiguity resolution
- `mailman`: message delivery, content scheduling, notification dispatch, cross-posting
- `inspector`: visual-reasoning benchmarking, pixel-level analysis, multi-panel correspondence

## Confidence-Gated Routing

All routing decisions follow a confidence cascade: obvious requests route instantly,
ambiguous requests surface to refinement. No request pays the same routing cost.

**The Mediator** scores every intent classification (0-100%):
- >= 90%: route directly to the specialist
- 70-89%: route with stated confidence; the receiving member can reclassify
- 50-69%: run Parallel Evaluation (Strategist + Doorman) before routing
- < 50%: escalate to The Strategist for refinement

**The Steward** scores every task's complexity (0-100%) before model tier routing:
- 0-39%: budget tier (Haiku, Flash, mini)
- 40-69%: standard tier (Sonnet, GPT-4o, Gemini Pro)
- 70-100%: frontier tier (Opus, o1, Gemini 2.0)
- If complexity confidence < 80%: run parallel evaluation before committing to a tier

Every routing decision produces a type-safe record in `.agenthood/routing/`.
`intent` is one of `ambiguous`, `capacity-sensitive`, `entry-violation`,
`clear-specialist`; `confidence` is an integer 0-100; `target` is a registered
member; `reasoning` is the only free-text field. `agenthood verify` enforces
all of it and reports every violation at once. The full record shape is in
[skills/mediator/SKILL.md](skills/mediator/SKILL.md): do not duplicate
it here, or the two drift.

Binary classification without confidence is a guess. Calibrated confidence with
a cascade is a decision.

## Autonomous Runtime (agenthood run)

Members can also be executed as real LLM agents via the TypeScript runtime.
This is optional and additive: the prompt-driven workflow above continues to work unchanged.

```bash
# Build the runtime (once, after install)
npm run build

# Set the LLM provider key in your environment (do NOT commit it)
# Any provider works: OPENCODE_API_KEY (opencode.ai), GROQ_API_KEY (free
# tier at console.groq.com), ANTHROPIC_API_KEY, OPENAI_API_KEY and others.
# With exactly one key set, the runtime uses that provider; with several,
# choose one in .agenthood/config.json or pass --provider.
# One key must identify one provider: OPENCODE_API_KEY serves both
# "opencode" and "opencode-go", so pick one explicitly in config or --provider.
# Ollama needs no key for fully offline execution.

# List available members
npx agenthood list

# Invoke any member against a task
npx agenthood run scribe "write a commit message for the current diff"
npx agenthood run reviewer "review the open PR"
npx agenthood run architect "plan the implementation for issue #42"
```

The runtime reads `.agenthood/config.json` (written by `npx agenthood init`) and respects
the same `members` configuration. There is no built-in provider preference: the runtime
uses `provider` or the ordered `providers` list from the config, falls back to the sole
API key set in the environment, and otherwise fails with guidance. Members carry no
preferred provider. See
[ADR-008](docs/adr/ADR-008-typescript-runtime-over-python.md)
and [ADR-042](docs/adr/ADR-042-provider-routing-for-member-runs.md) for design decisions.

Every `agenthood run` records one decision and one provenance entry (success or
failure): the audit trail in `.agenthood/decisions/` and
`.agenthood/provenance/`, with tamper-evident hash-chain integrity and causal
links between decisions. See
[ADR-015](docs/adr/ADR-015-decision-intelligence-and-provenance.md) and
[decision-intelligence.md](docs/architecture/decision-intelligence.md).

> **ADR-008** supersedes the earlier Python/DeepAgents runtime approach.
> The TypeScript CLI in this repo is the single supported runtime for `agenthood run`.

# Autonomous Loops


## What you'll learn

- The difference between scheduled rituals and goal-driven loops.
- The controls needed before letting an agent run unattended.

## Prerequisites

- [Agent Workflows](../level-2-agent-essentials/04-agent-workflows.md) and [Safety and Guardrails](../level-2-agent-essentials/11-safety-and-guardrails.md).
- To run the scheduled Rituals workflow in GitHub Actions, set `OPENCODE_API_KEY` as a repository Actions secret. The workflow writes each ritual's report to the GitHub Actions step summary.

## What it is

An autonomous loop runs an agent on a schedule or a trigger, without a human prompting it each time: the morning briefing at 8am, the watchman that runs when a test fails in CI, the inspection that runs when a dependency is published. These are background processes, not chat interactions.

There are two kinds, and mixing them produces brittle systems. **Scheduled rituals** fire on a clock: every morning, every hour, every Monday. They are cron for agents, and each run starts fresh. **Goal chains** pursue a long-running objective across sessions: an agent working on an auth migration resumes where it stopped, loading prior progress each time.

The key architectural property is persistence. A context window does not persist. An agent that runs at 8am cannot remember what it concluded at 8am yesterday unless that conclusion was written to memory. Autonomous loops only work when the agent has the memory tiers from Level 2 article 05: episodic memory for past runs, project memory for codebase state, long-term memory for persistent goals.

---

## Why it matters in production

The agents that deliver value in production are the ones that run at 8am without anyone typing a query.

The watchman ritual is a good example. In the shipped workflow, it collects idle-file and branch facts in a fresh GitHub Actions checkout and writes the member's report to the GitHub Actions step summary every two hours. Because it runs in that fresh checkout, it cannot detect uncommitted work on contributors' machines; do not rely on it for that. A planned extension could also run tests and post a summary to Slack. Without a scheduled check, a problem can sit unnoticed until someone looks.

Goal chains solve the other production problem: long tasks that do not fit in one session. "Migrate the auth system from session tokens to OAuth2" is not a one-prompt task. It is a multi-day objective with dozens of steps. A goal chain persists the objective, tracks completed steps and resumes on the next run, which turns a project that would need a human project manager into a self-tracking workflow.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Goal-driven autonomy -> `GoalChain` (`src/workflows/GoalChain.ts`). Scheduled autonomy -> the Rituals layer (`.github/workflows/rituals.yml`, `docs/rituals/`).

> **Status in Agenthood:** `GoalChain` is shipped (`src/workflows/GoalChain.ts`). The Rituals layer (scheduled automation manifests) is shipped.

Two components handle autonomy: `GoalChain` and the Rituals layer:

```typescript
import { GoalChain } from 'agenthood'

// A persistent goal, stored in long-term memory and resumed across sessions
const chain = new GoalChain(longTermMemory)
const goal = await chain.create('Migrate auth from session tokens to OAuth2', '#142')

const docs = await chain.addSubGoal(goal.id, { description: 'Document the OAuth2 flow' })
await chain.addSubGoal(goal.id, { description: 'Map the auth endpoints' })
await chain.updateStatus(goal.id, docs.id, 'completed')

// The next run picks up where this one left off
const next = await chain.resume(goal.id)
// next = { description: 'Map the auth endpoints', status: 'pending' } | undefined
```

Rituals are scheduled automations: a markdown manifest in `docs/rituals/` that binds a schedule to a member:

```markdown
<!-- docs/rituals/morning-briefing.md -->
---
name: morning-briefing
schedule: '0 8 * * 1-5'   # weekdays, 8am
priority: SCHEDULED
member: herald
description: Daily 8am standup generated from git activity, open PRs, and idle work detection.
---
```

```markdown
<!-- docs/rituals/the-watchman.md -->
---
name: the-watchman
schedule: '0 */2 * * *'   # every 2 hours
priority: BACKGROUND
member: doorman
description: Every 2 hours, checks for uncommitted changes sitting idle and branches drifting from main.
---
```

Rituals are stateless between runs; `GoalChain` is stateful. The two are designed to compose: a ritual can advance a goal chain on a schedule.

---

## Hands-on example

Rituals are declared in `docs/rituals/` and run via the CLI:

```bash
npx agenthood ritual list
npx agenthood ritual run morning-briefing
npx agenthood ritual run the-inspection
```

`ritual list` prints every manifest with its schedule and bound member; `ritual run <name>` resolves the member from the manifest and points its task at the steps and report format defined there. The member produces the report in the manifest's format and every run records a decision plus a provenance entry in `.agenthood/` (ADR-015).

In CI the same manifests run on their declared cron schedules (`.github/workflows/rituals.yml`): the Morning Briefing arriving at 8am without anyone typing a query is the goal state. A parity test pins the workflow's schedules to the manifest frontmatter so the two cannot drift.

---

## Next step

- [Custom Toolkits](03-custom-toolkits.md): continue to the next article in this level.

## Further reading

- No ADR yet: GoalChain and rituals shipped as implementation/workflow manifests; no dedicated autonomy ADR.
- [`src/workflows/GoalChain.ts`](../../../src/workflows/GoalChain.ts): persistent multi-session goal tracking (shipped)
- [Rituals layer](../../rituals/): scheduled automation manifests (with scheduler + `ritual run`)
- [The Little Manual of API Design](https://web.archive.org/web/20240421073800/https://apisyouwonthate.com/books/the-little-manual-of-api-design): design principles for durable integration surfaces

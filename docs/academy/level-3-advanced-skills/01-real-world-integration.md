# Real-World Integration


## What you'll learn

- What makes real system integrations risky for agents.
- How to wrap external APIs as explicit tools with safe boundaries.

## Prerequisites

- [Tool Integration](../level-1-genai-rag-basics/09-tool-integration.md) and [Safety and Guardrails](../level-2-agent-essentials/11-safety-and-guardrails.md).

## What it is

Real-world integration is the layer that lets an agent act outside its own process: post a Slack message, comment on a GitHub PR, update a Linear ticket, file a Sentry alert. Without it, the agent is a function that returns strings. With it, the loop closes from reasoning to delivery.

A safe pattern is a typed adapter per external system (one adapter per API), each exposing a deliberate subset of actions. For example, a GitHub adapter might expose "create comment", "open PR", or "merge branch", but not the whole REST API. Each action has typed input, typed output, and a logged execution trace.

An agent with raw API access can reach the most destructive endpoint and call it. With a typed adapter it can only do what the adapter exposes, and the adapter exposes what you decided an agent should do. That makes the integration layer a security boundary as much as a delivery boundary.

---

## Why it matters in production

Untyped API calls break silently. When GitHub renames a field in its REST response, your agent's `comment.body` becomes `comment.body_b64` and the agent proceeds with garbage. The failure does not throw; it produces a wrong action based on a wrong assumption, and you find out when a user reports it.

Typed portal skills solve this at compile time. The `GitHubSkill` interface declares the shape it expects; if the upstream API drifts, the skill's adapter layer is the one place that needs updating, and the agent's logic is untouched. The integration boundary is also the maintenance boundary.

The second concern is auditability. Every external action (Slack post, PR comment, ticket update) must be logged before it executes, not after. An agent that posts to a customer channel and then logs the post cannot be rolled back. Portals logs intent, arguments and target *before* the HTTP call fires, so the trail exists even when the call fails or times out.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** External API integration as tool -> planned Portals + `ITool`/tool registry (`src/tools/ITool.ts`, `src/tools/ToolRegistry.ts`).

> **Status in Agenthood:** The Portals layer (`src/portals/`) is planned. The example below shows the intended shape.

`GitHubSkill` is the canonical example:

```typescript
import { GitHubSkill } from 'agenthood';

const github = new GitHubSkill({ token: process.env.GITHUB_TOKEN });

// Typed actions: no raw API surface, no unauthenticated calls
await github.createComment({
  repo: 'fworks-tech/agenthood',
  pr: 181,
  body: 'Reviewed by reviewer. 0 blockers, 2 nits. See trace.',
});

await github.openPR({
  repo: 'fworks-tech/agenthood',
  head: 'feat/issue-42-oauth-login',
  base: 'main',
  title: 'feat(auth): add OAuth2 login to API',
  body: 'Closes #42',
});

await github.mergePR({ repo: 'fworks-tech/agenthood', pr: 181, method: 'squash' });
```

Each method is a typed contract with an input schema, an output schema and a logged execution. The skill exposes no `deleteRepository` or `forcePush`; the security boundary is whatever it leaves out. `SlackSkill`, `LinearSkill`, `SentrySkill` and `NotionSkill` follow the same pattern.

---

## Hands-on example

```bash
# The Society's runtime composes portal skills into agent workflows
npx agenthood run herald "ship: cut release v1.8.0 and announce it"
```

The Herald orchestrates across portals: one agent, multiple integrations, one audit trail:

```
[think] Release v1.8.0 requires: tag, release notes, Slack announcement, Linear update.
[act]  github.createRelease({ tag: 'v1.8.0', notes: changelog })
[portal:github] logged → POST /repos/.../releases  (before execution)
[see]  Release v1.8.0 published.
[act]  slack.postMessage({ channel: '#engineering', text: 'v1.8.0 shipped: see changelog' })
[portal:slack]  logged → POST /conversations.postMessage  (before execution)
[see]  Message posted to #engineering.
[act]  linear.updateCycle({ cycle: 'current', status: 'released', version: 'v1.8.0' })
[portal:linear] logged → POST /cycles/update  (before execution)
[see]  Cycle updated.
[done] Release v1.8.0 shipped across GitHub, Slack, and Linear. 3 portal actions, 3 log entries.
```

Each `portal:*` line is the audit entry, written before the action. If any call fails, the log shows exactly which one and why.

---

## Next step

- [Autonomous Loops](02-autonomous-loops.md): continue to the next article in this level.

## Further reading

- No ADR yet: the Portals/integration layer is planned; no dedicated integration ADR.
- [`src/tools/ITool.ts`](../../../src/tools/ITool.ts) and [`src/tools/ToolRegistry.ts`](../../../src/tools/ToolRegistry.ts): portal integrations are now registered tools
- [GitHub REST API documentation](https://docs.github.com/en/rest): the target the GitHub portal wraps
- [Slack API](https://api.slack.com/): the target the Slack portal wraps

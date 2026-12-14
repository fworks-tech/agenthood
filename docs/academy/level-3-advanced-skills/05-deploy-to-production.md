# Deploy to Production


## What you'll learn

- What production agents need beyond a working demo (auth, limits, logs, rollback).
- How to think about safe rollout and operations.

## Prerequisites

- [Safety and Guardrails](../level-2-agent-essentials/11-safety-and-guardrails.md) and [Agent Evaluation](../level-2-agent-essentials/06-agent-evaluation.md).

## What it is

Deploying an agent to production is the step that turns a working prototype into a service real users depend on. It is the set of concerns that only exist once multiple users are involved: different permissions, rate limits, and uptime expectations.

The production layer has three parts. An **API** that exposes the agent as an HTTP endpoint, so users and other systems can call it without a CLI. **Auth middleware** that identifies the caller and scopes what they can access, so one user's agent run cannot read another user's context. **Rate limiting** that bounds how many requests a user can make in a window, so one runaway client does not exhaust the LLM budget for everyone.

These are the same concerns as any production API, plus one that is specific to agents: per-user context isolation. A multi-tenant agent must not share memory between users. User A's episodic memory, project memory, and long-term facts must be scoped to user A. Sharing memory across users is a security boundary violation. The HTTP API layer enforces this at the memory tier, not at the API edge, so isolation holds even when the API is bypassed.

---

## Why it matters in production

Most agent demos never ship. The gap is rarely capability, since a demo that writes code already works. The gap is auth, rate limits and a runbook nobody wrote.

Auth is the first failure. An agent with no auth is an open endpoint that can run arbitrary reasoning against your LLM budget. The first user to discover it will not be friendly. Auth is the boundary between an internal tool and a product, and it has to exist on day one of production.

Rate limiting is the second. An agent that can be called without limit will be called without limit: by a buggy client, by a script in a loop, by an attacker. Each call costs tokens. Without rate limiting, one client can spend your entire monthly LLM budget in an afternoon. Rate limiting protects both your budget and the other users who share it.

Teams skip the runbook and regret it. It answers what to do when the agent starts returning errors at 3am, when the LLM provider is down, or when a user reports a wrong answer. Without one, the on-call engineer guesses.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Production controls -> planned API/auth/rate-limit layer (M12) + existing guardrails/evals.

> **Status in Agenthood:** The HTTP API layer is planned (tracked in [M12: Platform](https://github.com/fworks-tech/agenthood/milestone/11)). The snippet below shows the intended shape.

The planned API is Express-based, with auth and rate limiting as composable middleware:

> **Real-world example:** The [Agenthood Studio playground](https://agenthood.flabs.tech/studio/playground) implements these patterns today: server-side rate limiting with Upstash Redis (falling back to in-memory), Content-Security-Policy headers, SSRF-protected proxy for Ollama and self-hosted providers, structured logging with field-level redaction, turnstile CAPTCHA gating on the chat API, and model validation against a known set. See the [source](https://github.com/fworks-tech/agenthood-site) and [architecture ADR](https://github.com/fworks-tech/agenthood-site/blob/main/docs/adr/002-studio-architecture.md).

```typescript
import { AgenthoodAPI, AuthMiddleware, RateLimitMiddleware } from 'agenthood';

const api = new AgenthoodAPI({
  agents: [new DeveloperAgent(), new ReviewerAgent(), new ScribeAgent()],
  memory: { isolation: 'per-user' },   // enforced at the memory tier
});

api.use(new AuthMiddleware({ strategy: 'jwt', audience: 'agenthood-api' }));
api.use(new RateLimitMiddleware({
  window: '1m', max: 20,               // 20 requests per minute per user
  burst: 5,                             // allow short bursts above the steady-state limit
}));

api.post('/agents/:name/run', async (req, res) => {
  const { name } = req.params;
  const { task } = req.body;
  const userId = req.auth.userId;       // scoped by AuthMiddleware

  const agent = api.agents.get(name);
  const result = await agent.run(task, { userId });  // memory isolated per userId
  res.json(result);
});

api.listen(3000);
```

The `memory: { isolation: 'per-user' }` setting is the agent-specific part. It tells the memory tiers from Level 2 article 05 to namespace every read and write by `userId`. User A's episodic memory query returns only user A's past runs. User B's project memory holds only user B's codebase index. The isolation is enforced at the memory layer, so even a bug in the API routing cannot leak context across users.

---

## Hands-on example

```bash
# Once the HTTP API layer ships (M12), deploy and call it like any HTTP service
agenthood serve --port 3000

# Authenticated request: the agent runs scoped to the caller
curl -X POST https://api.yourapp.com/agents/builder/run \
  -H "Authorization: Bearer $JWT" \
  -H "Content-Type: application/json" \
  -d '{"task": "refactor the auth middleware to use async/await"}'
```

Response:

```json
{
  "agent": "builder",
  "userId": "usr_8f3a",
  "output": "Refactored src/middleware/auth.ts to use async/await. 3 functions updated, 0 behavior changes.",
  "steps": 7,
  "cost": { "inputTokens": 1840, "outputTokens": 220, "totalCost": 0.0018 },
  "memoryScope": "usr_8f3a"
}
```

The `memoryScope` field is the proof of isolation: the run's memory was scoped to `usr_8f3a`, and no other user's context was accessible. The cost is reported per request, so the operator sees spend in real time.

---

## Operational runbook

The production runbook for an Agenthood deployment covers the failure modes that matter:

1. **LLM provider down**: `ProviderFailover` (see Level 3 article 04) routes to the next provider automatically. Verify the failover chain is configured before deploying.
2. **Agent looping forever**: `ThinkingBudget` (see Level 2 article 11) terminates the loop at the configured step/token limit. Set the budget per agent, not globally.
3. **User reports wrong answer**: pull the run's trace (every reasoning step and tool call is logged) and the eval scores for that case. The trace is the artifact; the eval baseline is the comparison.
4. **Cost spike**: `CostEstimator` aggregates per-user and per-agent spend. Alert on any user exceeding 2x their 7-day average.
5. **Memory leak across users**; this should be impossible (isolation is enforced at the memory tier), but if reported, check the `userId` propagation in the API middleware and the memory tier's namespace config.

---

## Next step

- [Authoring a Skill](06-author-a-skill.md): continue to the next article in this level.

## Further reading

- No ADR yet: the production API layer is planned (M12); no dedicated deployment ADR.
- [`src/llm/ProviderFailover.ts`](../../../src/llm/ProviderFailover.ts): failover building block referenced by the runbook (v2.0.0)
- [The Twelve-Factor App](https://12factor.net/): production deployment principles that apply to agent services too
- [M4: Foundation milestone](https://github.com/fworks-tech/agenthood/milestone/3): the base infrastructure milestone
- [M12: Platform milestone](https://github.com/fworks-tech/agenthood/milestone/11): the API and multi-tenancy milestone

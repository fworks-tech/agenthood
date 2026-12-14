# Level 3: Advanced Agent Skills

Six articles for engineers who have finished Level 2 and are ready to move from working agents to production-grade ones.

---

## Articles

| # | Article | Agenthood Component |
|---|---------|---------------------|
| 1 | [Real-World Integration](01-real-world-integration.md) | Portals layer (planned), `GitHubSkill` (planned), Slack, Linear |
| 2 | [Autonomous Loops](02-autonomous-loops.md) | `GoalChain` (shipped), Rituals layer (planned) |
| 3 | [Custom Toolkits](03-custom-toolkits.md) | `ISkill`, `SkillRegistry.discover()`; building your own `SKILL.md` member |
| 4 | [Optimize Performance](04-optimize-performance.md) | `CostEstimator` (shipped), `LLMRouter` dynamic routing, `ProviderFailover` |
| 5 | [Deploy to Production](05-deploy-to-production.md) | v3.0.0 API layer, auth middleware, rate limiting |
| 6 | [Authoring a Skill](06-author-a-skill.md) | `SKILL.md` contract: frontmatter, `allowed-tools`, `verify` |
| - | [Skills Reference](../skills-reference.md) | All members, tools, and invocation |

---

## What Level 3 covers

The six capabilities that separate agents you demo from agents you depend on: real-world integrations, autonomous scheduling, custom skill discovery, performance optimization, production deployment, and skill authoring. Each one maps to the Agenthood component that implements it, or to the milestone where it lands.

---

## You have finished the Academy

You started at Level 1 asking "what is a prompt?" and you end at Level 3 asking "how do I ship this and keep it running?"

There is no certificate at the end. What you should have is a standard. An agent you cannot evaluate is an agent you cannot ship, an agent you cannot observe is one you cannot trust, and an agent without guardrails is a liability. The Society enforces these because the industry often does not.

Back to [Academy Home](../README.md)

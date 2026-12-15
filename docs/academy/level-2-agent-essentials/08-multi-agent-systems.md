# Multi-Agent Systems


## What you'll learn

- When to split work across multiple agents/members.
- The coordination risks: handoff loss, conflicts, and unclear ownership.

## Prerequisites

- [Agent Workflows](04-agent-workflows.md).

## What it is

A multi-agent system is a setup where more than one agent works on the same problem. Real tasks need specialists, so the question is how the agents coordinate. The two patterns below produce very different systems.

**Peer-to-peer**: agents invoke each other directly. The Architect calls the Tester, the Tester calls the Developer, the Developer calls the Reviewer. Each agent decides on its own when to hand off. There is no central coordinator; the agents self-organize.

**Orchestrator-driven**: a central controller decides which agent runs, in what order and with what context. Agents do not call each other; each receives a task, executes it and returns a result.

The difference shows up the moment something fails. In a peer-to-peer system, a failure in one agent propagates to every agent that called it, and the propagation path is invisible; you cannot tell which agent triggered which. In an orchestrator system, the failure is localized to one step, and the orchestrator's log shows exactly which step failed and why.

---

## Why it matters in production

Peer-to-peer multi-agent systems have a hidden property: every agent is also a point of failure for every other agent. When the Developer agent calls the Reviewer agent and the Reviewer hangs, the Developer hangs. When the Tester calls the Developer with malformed input and the Developer hallucinates, the Tester proceeds on bad output. The failure propagation graph is the full connection graph, and the full connection graph is unmanageable past three agents.

The second problem is context leakage. In a peer-to-peer system, agents pass their full context to whoever they call. The Reviewer receives the Architect's planning context, the Tester's test context, and the Developer's implementation context: all merged into one opaque blob. The Reviewer cannot tell which context is relevant, so it reasons over all of it, and the irrelevant parts actively confuse it.

The orchestrator pattern solves both. Each agent receives only the context the orchestrator explicitly assigns. The Reviewer gets the diff and the test results, not the Architect's planning notes. Failures are localized: if the Developer fails, the orchestrator retries or escalates; no other agent is affected. And the invocation graph is a linear log, not a tangled web. This is why ADR-005 chose orchestrator over peer-to-peer for the Society's members.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Multi-agent coordination -> `WorkflowEngine` + `MemberOrchestrator` (Phase 1) (`src/workflows/WorkflowEngine.ts`, `src/reasoning/MemberOrchestrator.ts`).

> **Status in Agenthood:** `MemberOrchestrator` Phase 1 (member detection) is shipped at `src/reasoning/MemberOrchestrator.ts`. A dedicated `src/orchestrator/` layer is planned (see ADR-005).

Agents never invoke each other directly. `MemberOrchestrator` detects which members are relevant; `WorkflowEngine` executes a workflow definition.

```typescript
import { WorkflowEngine } from 'agenthood';

// The engine executes a workflow definition (see src/workflows/types.ts)
const engine = new WorkflowEngine();
const result = await engine.execute(workflowDefinition, executionContext);
```

This example is a conceptual sketch of the shipped API shape. `WorkflowDefinition` contains `name`, `description`, and `steps` (`src/workflows/types.ts`). Retry settings come from each protocol's config, not from `WorkflowDefinition`. The default `agent-protocol` returns a `Delegated to <agent>` placeholder and does not invoke the agent; running a real agent requires a protocol implementation beyond the default. `MemberOrchestrator` (Phase 1) detects members from keywords, files, and stage; it does not route or invoke them. A dedicated `src/orchestrator/` layer with approval gates is planned (ADR-005).

---

## Hands-on example

```bash
# The Steward routes a multi-member task through the orchestrator
npx agenthood run steward "ship: add OAuth2 login to the API"
```

The orchestrator log shows the linear invocation graph: no peer-to-peer tangle:

```
route  → architect (plan)
exec   → architect: "3 endpoints to add, 1 middleware to extend"
route  → tester (tests)
exec   → tester: "6 tests written - 3 happy path, 3 error cases"
route  → builder (implement)
exec   → builder: "OAuth2 middleware + 3 handlers implemented"
route  → parallel [reviewer, auditor]
exec   → reviewer: "approved, 1 nit"
exec   → auditor:  "no new vulnerabilities"
route  → scribe (commit)
exec   → scribe:  "feat(auth): add OAuth2 login to API"
done   → 5 members, 0 failures, 1 human approval gate
```

---

## Next step

- [Agentic RAG](09-agentic-rag.md): continue to the next article in this level.

## Further reading

- [ADR-005: Orchestrator pattern over peer-to-peer](../../adr/ADR-005-orchestrator-pattern.md): the decision and its alternatives
- [`src/workflows/WorkflowEngine.ts`](../../../src/workflows/WorkflowEngine.ts): the workflow engine (shipped; the full orchestrator routing from ADR-005, Phases 2-3, remains roadmap)
- [AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation](https://arxiv.org/abs/2308.08155): the multi-agent paper whose peer-to-peer model ADR-005 rejected

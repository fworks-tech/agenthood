# Agent Workflows


## What you'll learn

- The difference between a free agent loop and a deterministic workflow.
- When to use steps/gates instead of letting the model decide everything.

## Prerequisites

- [Build Your First Agent](03-build-your-first-agent.md).

## What it is

An agent workflow is a structured sequence of agent invocations (sequential, parallel, or both) that produces a complete artifact. One agent writes the spec. Another writes the tests. A third implements the code. A fourth reviews it. The workflow chains them so the output of one step becomes the input of the next.

The building blocks of a workflow are step types. A sequential step runs one agent and passes its output forward. A parallel step runs multiple agents simultaneously and merges their results. A human-in-the-loop step pauses the workflow until a person approves, rejects, or edits the output before the next step runs. Compose these three and you can express any real software delivery process.

The key insight is that a workflow is a directed graph, not a conversation: explicit inputs, outputs, and dependencies. Each step knows what it receives and what it must produce. There is no implicit context bleeding between steps.

---

## Why it matters in production

Real tasks are not single-agent. "Ship this feature" involves planning, testing, implementing, reviewing, and documenting. Without a workflow engine, you glue these together with imperative scripts, and the glue becomes the part that breaks.

The failure mode is context loss. When one agent finishes and another starts, the second agent needs the *output* of the first, not the entire conversation history. Workflows enforce this boundary: each step receives exactly what the workflow definition says it should receive, nothing more. This is what makes steps reusable and workflows debuggable.

Human-in-the-loop checkpoints are the other non-negotiable. An autonomous workflow that merges PRs without a human review is a liability. The workflow engine must pause, present the proposed action, and wait for a decision. ADR-005 calls this the approval model, and it is the reason the Society's orchestrator pattern includes `interrupt_on` gates.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Deterministic workflow steps -> `WorkflowEngine` (`src/workflows/WorkflowEngine.ts`).

The `WorkflowEngine` (shipped, `src/workflows/WorkflowEngine.ts`) executes a graph of typed steps, each with a defined input and output contract. Workflows are declared as data (a `WorkflowDefinition` of `WorkflowStep`s (types: `agent`, `human-in-loop`, `parallel`, `goal`, `tool`)) then executed by the engine:

```typescript
import { WorkflowEngine, type WorkflowDefinition } from 'agenthood';

const planAndBuild: WorkflowDefinition = {
  name: 'plan-and-build',
  description: 'Plan, test, implement, and review a change',
  steps: [
    { name: 'plan', type: 'agent', agentName: 'architect', task: 'plan the auth refactor' },
    { name: 'approve', type: 'human-in-loop', task: 'approve the plan' },
    { name: 'test', type: 'agent', agentName: 'tester', task: 'write tests for the plan' },
    { name: 'implement-and-doc', type: 'parallel', subSteps: [
      { name: 'implement', type: 'agent', agentName: 'builder', task: 'implement the refactor' },
      { name: 'docs', type: 'agent', agentName: 'librarian', task: 'update the docs' },
    ]},
    { name: 'review', type: 'agent', agentName: 'reviewer', task: 'review the changes' },
  ],
};

const result = await new WorkflowEngine().run(planAndBuild);
```

Each step produces a typed output that the next step consumes. The `HumanInLoopStep` pauses execution and emits an approval request: the workflow does not advance until the gate is resolved. `ParallelStep` runs its children concurrently and merges results when all complete.

---

## Hands-on example

```bash
# Run a predefined Society workflow
npx agenthood run steward "ship: add rate limiting to the API middleware"
```

The Steward routes the task through the appropriate members: Architect plans, Tester writes tests, Developer implements, Reviewer reviews. Each step's output is logged:

```
[1/5] architect  → plan: 3 files to modify, 1 new dependency
[2/5] HUMAN GATE     → approve-plan: approved
[3/5] tester     → 4 tests written (2 unit, 2 integration)
[4/5] parallel:
        builder → implemented rateLimiter.ts
        librarian → updated README and ADR-011 stub
[5/5] reviewer   → approved, 0 blockers, 2 nits
```

---

## Next step

- [Agent Memory](05-agent-memory.md): continue to the next article in this level.

## Further reading

- [ADR-005: Orchestrator pattern over peer-to-peer](../../adr/ADR-005-orchestrator-pattern.md): why workflows are orchestrated, not peer-to-peer
- [`src/workflows/WorkflowEngine.ts`](../../../src/workflows/WorkflowEngine.ts): workflow orchestration (shipped; see also `definitions/review-pr.ts` for a shipped workflow)
- [Patterns for Building LLM-based Systems & Products](https://eugeneyan.com/writing/llm-patterns/): Eugene Yan's pattern catalog

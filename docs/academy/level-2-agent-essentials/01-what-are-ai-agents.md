# What Are AI Agents


## What you'll learn

- What makes an agent different from a single prompt/response call.
- The observe-reason-act loop and where it can fail.

## Prerequisites

- [Level 1](../level-1-genai-rag-basics/README.md), especially Tool Integration.

## What it is

An AI agent is a system that perceives input, reasons about it, takes action and observes the result, then repeats until the problem is solved. The keyword is *repeats*: a single LLM call is one shot, an agent is a loop.

Every agent shares the same skeleton: observe the user's request, reason about what to do next, execute an action (call a tool, write code, query a database), observe the result of that action, and feed it back into the next reasoning step. This is the ReAct pattern, Reason + Act, and it is the architecture that separates agents from chatbots.

The three components that make the loop useful are tools, memory, and termination. Tools let the agent affect the world outside its context window; without them it can only talk. Memory lets it carry context across iterations and across sessions; without it the agent repeats work or loses prior results. Termination logic decides when the problem is solved and the loop can stop; without it the loop can run forever.

---

## Why it matters in production

A chatbot answers "how do I fix this bug?" with a plausible paragraph. An agent reads the code, runs the failing test, proposes a fix and verifies it passes.

The failure mode of a chatbot is hallucination: it sounds right and is wrong. The failure mode of a badly built agent is worse: it takes real actions based on wrong reasoning. An agent that deletes a file, merges a PR, or sends a message based on a hallucinated plan causes damage a chatbot never could.

That is why the loop has to be observable. Each reasoning step and each action is logged, inspectable and interruptible. The Society builds observability into the loop itself.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Agent loop (observe-reason-act) -> `BaseAgent` + `ReActLoop` (`src/agents/base/BaseAgent.ts`, `src/reasoning/ReActLoop.ts`).

Agenthood's agent architecture is built on two primitives: `BaseAgent` and `ReActLoop`. Every Society member (The Scribe, The Architect, The Reviewer) extends `BaseAgent` and runs its reasoning through `ReActLoop`. These components land in `src/agents/base/BaseAgent.ts` and `src/reasoning/ReActLoop.ts` (shipped in v2.0.0):

```typescript
export abstract class BaseAgent {
  abstract role: string;
  abstract skills: Skill[];

  async run(task: string): Promise<AgentResult> {
    return new ReActLoop(this).execute(task);
  }
}

export class ReActLoop {
  async execute(task: string): Promise<AgentResult> {
    let observation = task;
    while (!this.isComplete(observation)) {
      const thought = await this.reason(observation);
      const action  = await this.act(thought);
      observation  = await this.observe(action);
    }
    return this.finalize();
  }
}
```

`BaseAgent` defines the contract: a role, a set of skills, and a `run()` entry point. `ReActLoop` implements the observe-reason-act cycle. The loop terminates when the agent's reasoning produces a completion signal rather than another action. ADR-004 explains why Agenthood uses specialized `BaseAgent` subclasses instead of one general-purpose agent.

---

## Hands-on example

The simplest way to see an agent in action is the Society's own runtime:

```bash
# Invoke a Society member against a task
npx agenthood run builder "refactor the auth middleware to use async/await"
```

Or in TypeScript (as of v2.0.0):

```typescript
import { BaseAgent, ReActLoop } from 'agenthood';

class SummarizerAgent extends BaseAgent {
  role = 'the-summarizer';
  skills = [new ReadFileSkill(), new WriteFileSkill()];
}

const agent = new SummarizerAgent();
const result = await agent.run('Summarize src/cli.ts into three bullet points');
```

The `run()` call enters the ReAct loop. The agent reads the file, reasons about its structure, writes the summary, and exits. Each step is logged to the console so you can watch the loop in real time.

---

## Next step

- [Agentic Frameworks](02-agentic-frameworks.md): continue to the next article in this level.

## Further reading

- [ADR-004: Specialized members over general agent](../../adr/ADR-004-specialized-members-over-general-agent.md): why specialists beat one generalist
- [`src/agents/base/BaseAgent.ts`](../../../src/agents/base/BaseAgent.ts): the base agent class (v2.0.0)
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629): the foundational ReAct paper

# Build Your First Agent


## What you'll learn

- The minimal parts of a working agent (model, tools, loop, stop condition).
- How to read a small Agenthood agent implementation end to end.

## Prerequisites

- [What Are AI Agents](01-what-are-ai-agents.md).

## What it is

You will build a `DeveloperAgent` that extends `BaseAgent`, registers skills and runs the ReAct loop on a real coding task. The result is a running agent you can inspect and modify.

Four decisions shape the agent: its role, the skills it can use, how it reasons and when it stops. `BaseAgent` owns the loop, ReAct supplies the reasoning and termination is built in, which leaves the role and the skills to you.

---

## Why it matters in production

Engineers who skip this step can explain ReAct in a whiteboard session but cannot diagnose why their agent loops forever, why it calls the wrong tool, or why it returns a result that ignores the user's actual request.

A working first agent teaches you every integration point at once. You see how the LLM provider is called, how skills are dispatched, how memory is read and written, and how the loop decides to stop. Once you have built one, the Society's members stop being abstractions; they are just `BaseAgent` subclasses with different roles and skill sets, which is exactly what ADR-004 prescribes.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Minimal agent implementation -> extend `BaseAgent` (`src/agents/base/BaseAgent.ts`). `npx agenthood run <name>` runs registered Society members and can also fall back to registered core agents (for example `developer`) when no member matches; it does not run a project-defined subclass automatically.

`BaseAgent` lives in `src/agents/base/BaseAgent.ts` (shipped in v2.0.0). It defines the contract every Society member follows. Here is a complete, runnable `DeveloperAgent` that extends it:

```typescript
import { BaseAgent, Skill, AgentResult } from 'agenthood';

class ReadFileSkill implements Skill {
  name = 'read_file';
  description = 'Read the contents of a file at a given path.';

  async execute(args: { path: string }): Promise<string> {
    const { readFile } = await import('node:fs/promises');
    return readFile(args.path, 'utf-8');
  }
}

class WriteFileSkill implements Skill {
  name = 'write_file';
  description = 'Write content to a file at a given path.';

  async execute(args: { path: string; content: string }): Promise<string> {
    const { writeFile } = await import('node:fs/promises');
    await writeFile(args.path, args.content, 'utf-8');
    return `Wrote ${args.content.length} chars to ${args.path}`;
  }
}

class DeveloperAgent extends BaseAgent {
  role = 'builder';
  protected tools: ITool[] = [new ReadFileSkill(), new WriteFileSkill()];

  constructor(llm: ILLMProvider, reasoningLoop: ReActLoop, toolRegistry: ToolRegistry) {
    super(llm, reasoningLoop, toolRegistry);
  }

  protected async getSystemPrompt(_context: ExecutionContext): Promise<string> {
    return 'You are a builder agent. Read files, propose changes, verify them.';
  }
}

const agent = new DeveloperAgent();
const result: AgentResult = await agent.run(
  'Read src/utils.ts, find the deprecated function, and replace it with the modern signature.'
);

console.log(result.output);
console.log(`Completed in ${result.steps} reasoning steps.`);
```

This example shows the shape of a `BaseAgent` subclass. A working subclass must implement the abstract `tools` field as `ITool[]`, implement `getSystemPrompt()`, and pass the required constructor dependencies (`llm`, `reasoningLoop`, `toolRegistry`) to `super()`. `BaseAgent` and `ReActLoop` handle the loop; you define the agent's role, prompt, and tools.

---

## Hands-on example

```bash
# Run a registered built-in member (not the DeveloperAgent class above)
npx agenthood run builder "add input validation to the login handler"
```

If you want to test the pattern today, here is a minimal standalone version that uses the raw LLM API to simulate the loop:

```typescript
const llm = new GroqProvider({ model: 'llama-3.3-70b' });

const response = await llm.complete({
  system: 'You are a developer agent. Read files, propose changes, verify them.',
  user: 'Refactor the auth middleware to use async/await',
  temperature: 0.2,
});
console.log(response);
```

Expected output: a step-by-step plan, the specific files to change, and the reasoning behind each edit. The full `BaseAgent` loop automates the iteration; this standalone call shows you what one reasoning step produces.

---

## Next step

- [Agent Workflows](04-agent-workflows.md): continue to the next article in this level.

## Further reading

- [ADR-005: Orchestrator pattern](../../adr/ADR-005-orchestrator-pattern.md): how multiple agents compose without peer-to-peer coupling
- [`src/agents/base/BaseAgent.ts`](../../../src/agents/base/BaseAgent.ts): the class to extend (v2.0.0)
- [Building agents with LLMs](https://lilianweng.github.io/posts/2023-06-23-agent/): Lilian Weng's detailed breakdown

# Tool Integration


## What you'll learn

- How an LLM can call tools/functions instead of only generating text.
- What a tool contract (name, input, output) needs to be safe and useful.

## Prerequisites

- [Prompt Engineering](03-prompt-engineering.md) and [API Wrappers](08-api-wrappers.md).

## What it is

Tool Integration (also known as Function Calling) is the mechanism that allows an LLM to interact with the outside world. Instead of just returning text, the model can return a structured request to execute a specific function, such as reading a file, querying a database, or triggering a CI pipeline.

This is powered by the ReAct (Reasoning and Acting) loop: the agent observes its environment, reasons about what to do next, executes a tool, observes the result, and loops until the goal is achieved.

```mermaid
graph TD
    A[User Request] --> B[Agent Reasons]
    B --> C{Needs Tool?}
    C -->|Yes| D[Call Tool e.g., read_file]
    D --> E[Observe Output]
    E --> B
    C -->|No| F[Final Answer]
```

---

## Why it matters in production

Without tools, an LLM is cut off from the world. It cannot check whether code compiles, read a Slack message or commit to a repository.

Agents have to act, and letting an LLM run arbitrary code is a serious security risk. A tool is a typed boundary where the application validates the model's request, limits its scope and runs it.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Tool/function calling contract -> `ITool` / `ToolRegistry` / `ReActLoop` (`src/tools/`, `src/reasoning/ReActLoop.ts`). Discovered skill metadata uses `ISkillManifest` / `SkillDiscovery` (`src/skills/discovery/`).

Agenthood separates discovery metadata from execution. `ISkillManifest`/`SkillDiscovery` describe discovered skills. The execution contract is `ITool`, and `ToolRegistry` holds the tools a run can use. `ReActLoop` executes `ITool` instances obtained from `ToolRegistry`.

```typescript
export interface ITool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>; // JSON Schema
  execute(input: unknown, context: ExecutionContext): Promise<ToolResult>;
}

export class ToolRegistry {
  register(tool: ITool): void;
  get(name: string): ITool | undefined;
  list(): ITool[];
}
```

`ReActLoop` validates tool arguments against the tool's JSON Schema before execution. Workflow tool steps pass input to `ITool.execute()` after risk checks, without JSON Schema validation, so the tool still needs to validate its own input.

---

## Hands-on example

> **Status in Agenthood:** The runtime/skill APIs evolve; treat the snippets below as conceptual shapes and check `src/skills/discovery/` and `src/reasoning/ReActLoop.ts` for the current API.

```bash
# Invoke a member through the runtime
npx agenthood run architect "Draft an ADR for a new cache layer"
```

Conceptual TypeScript shape:

```typescript
// Conceptual shape (see ToolRegistry + ReActLoop in src/)
const registry = new ToolRegistry();
registry.register(readFileTool); // an ITool

const loop = new ReActLoop(provider /* tool registry wiring */);
await loop.run('Read package.json and summarize dependencies.');
```

---

## Next step

- [Level 2: AI Agent Essentials](../level-2-agent-essentials/README.md): continue to the next level.

## Further reading

- [ADR-025: ReAct Tool Loop](../../adr/ADR-025-react-loop.md): tool invocation and permission gating in the ReAct loop
- [`src/tools/ITool.ts`](../../../src/tools/ITool.ts): the tool execution contract (v2.0.0)
- [`src/tools/ToolRegistry.ts`](../../../src/tools/ToolRegistry.ts): tool registration and lookup
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629): the foundational paper on tool use

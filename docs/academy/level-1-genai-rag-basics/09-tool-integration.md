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

> **Agenthood mapping (concept -> reference):** Tool/function calling contract -> `ISkillManifest` / `SkillDiscovery` / `ReActLoop` (`src/skills/discovery/`, `src/reasoning/ReActLoop.ts`).

Agenthood implements this via the `ISkillManifest` interface, managed by the `SkillDiscovery`, and executed within a `ReActLoop`.

This allows members of the Society to use tools directly. The interface is in `src/skills/discovery/ISkillManifest.ts` (shipped in v2.0.0):

```typescript
export interface ISkillManifest {
  name: string;
  description: string;
  schema: JSONSchema;
  execute(args: any): Promise<string>;
}

export class SkillDiscovery {
  discover(projectDir: string): ISkillManifest[];
  get(name: string): ISkillManifest | undefined;
  list(): ISkillManifest[];
}
```

Every action is defined by a strict `JSONSchema` contract.

---

## Hands-on example

> **Status in Agenthood:** The runtime/skill APIs evolve; treat the snippets below as conceptual shapes and check `src/skills/discovery/` and `src/reasoning/ReActLoop.ts` for the current API.

```bash
# Invoke a member through the runtime
npx agenthood run architect "Draft an ADR for a new cache layer"
```

Conceptual TypeScript shape:

```typescript
// Conceptual shape (see SkillDiscovery + ReActLoop in src/)
const discovery = new SkillDiscovery();
const skills = await discovery.discover();

const loop = new ReActLoop(provider /* tools/skills wiring */);
await loop.run('Read package.json and summarize dependencies.');
```

---

## Next step

- [Level 2: AI Agent Essentials](../level-2-agent-essentials/README.md): continue to the next level.

## Further reading

- No ADR yet: tool and skill contracts are implemented in code; no dedicated tool-integration ADR.
- [`src/skills/discovery/ISkillManifest.ts`](../../../src/skills/discovery/ISkillManifest.ts): the skill contract (shipped in v2.0.0)
- [`src/skills/discovery/SkillDiscovery.ts`](../../../src/skills/discovery/SkillDiscovery.ts): dynamic skill discovery
- [ReAct: Synergizing Reasoning and Acting in Language Models](https://arxiv.org/abs/2210.03629): the foundational paper on tool use

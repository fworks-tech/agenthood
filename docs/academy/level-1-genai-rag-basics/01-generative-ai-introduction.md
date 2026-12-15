# Generative AI Introduction


## What you'll learn

- What generative AI is and how it differs from search or rule-based software.
- Where LLMs fit in a real product and where they fail.

## Prerequisites

- None. This is the starting point.

## What it is

Generative AI refers to models that create new content from patterns learned in training data (text, code, images, audio). In software work, the most common form is a Large Language Model (LLM): a model that takes text in and predicts useful text out.

Unlike deterministic software, generative output is probabilistic. You do not write an `if/else` path for every case; you provide input (a prompt) and the model predicts likely next tokens. That means the same request can vary, and your system needs checks around the model.

---

## Why it matters in production

If you treat a Generative AI model like a deterministic function, your system will fail. You will encounter hallucinations, non-deterministic output, and silent failures where the model returns confident but incorrect results.

Generative AI cannot be deployed naked. It needs guardrails, verification loops, and clear contracts around it. Without these, your agent can confidently corrupt data, break builds, or leak context. The Society puts every model call behind the `ILLMProvider` interface so the rest of the system can handle the result in one place.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** generative model call -> `ILLMProvider` contract (`src/llm/ILLMProvider.ts`) -> used by `npx agenthood run <member> ...`.

Agenthood treats the model as one part of a larger, deterministic machine. Generative AI sits behind the `ILLMProvider` abstraction.

The `ILLMProvider` interface is implemented at `src/llm/ILLMProvider.ts` (shipped in v2.0.0):

```typescript
export interface ILLMProvider {
  complete(request: LLMRequest): Promise<LLMResponse>;
  stream(request: LLMRequest): AsyncIterable<LLMResponse>;
  embed(text: string): Promise<number[]>;
  getContextWindow(): number;
  setModel(model: string): void;
}
```

Everything the model produces passes through this boundary, so the rest of the system can check it.

---

## Hands-on example

The `ILLMProvider` interface is shipped in v2.0.0. You can invoke the Society's existing agents to see disciplined Generative AI in action:

```bash
# Ask The Scribe to write a commit message
npx agenthood run scribe "Write a commit message for the staged changes"
```

The agent is asked to follow the Conventional Commits standard. That shows how a prompt and an interface shape the task, but you still need to validate the output yourself. Plain-text responses without tool calls may bypass format validation.

---

## Next step

- [Basics of LLMs](02-basics-of-llms.md): continue to the next article in this level.

## Further reading

- [ADR-001: Markdown skills over code agents](../../adr/ADR-001-markdown-skills-over-code-agents.md)
- [`src/llm/ILLMProvider.ts`](../../../src/llm/ILLMProvider.ts): provider contract for model calls (v2.0.0)
- [`AGENTS.md`](https://github.com/fworks-tech/agenthood/blob/main/AGENTS.md): Society overview
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762): the transformer paper that started this

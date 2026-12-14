# Generative AI Introduction


## What you'll learn

- What generative AI is and how it differs from search or rule-based software.
- Where LLMs fit in a real product and where they fail.

## Prerequisites

- None. This is the starting point.

## What it is

Generative AI refers to algorithms (such as LLMs, image generators, and audio synthesis models) that can create new content based on training data. In the context of the Agenthood, it specifically means Large Language Models (LLMs) that process text to perform reasoning, code generation, and task execution.

Unlike deterministic software, Generative AI is probabilistic. You do not write a sequence of `if/else` statements to get a result; you provide a prompt, and the model predicts the most likely next tokens. That calls for a different mental model when you develop with it.

---

## Why it matters in production

If you treat a Generative AI model like a deterministic function, your system will fail. You will encounter hallucinations, non-deterministic output, and silent failures where the model returns confident but incorrect results.

Generative AI cannot be deployed naked. It must be wrapped in guardrails, verification loops, and strict contracts. Without these, your agent will confidently corrupt data, break builds, or leak context. The Society prevents this by putting every model call behind a strict contract.

---

## How Agenthood implements it

Agenthood is a framework of conventions, and it treats the model as one part of a larger, deterministic machine rather than as the whole system. Generative AI sits behind the `ILLMProvider` abstraction.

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

The agent follows the Conventional Commits standard, which is a good example of Generative AI constrained to produce reliable output.

---

## Next step

- [Basics of LLMs](02-basics-of-llms.md): continue to the next article in this level.

## Further reading

- [ADR-001: Markdown skills over code agents](../../adr/ADR-001-markdown-skills-over-code-agents.md)
- [`AGENTS.md`](https://github.com/fworks-tech/agenthood/blob/main/AGENTS.md): Society overview
- [Attention Is All You Need](https://arxiv.org/abs/1706.03762): the transformer paper that started this

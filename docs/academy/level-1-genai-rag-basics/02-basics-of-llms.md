# Basics of LLMs


## What you'll learn

- What an LLM does at inference time (tokens, context, prediction).
- Why the same prompt can produce different outputs and why hallucinations happen.

## Prerequisites

- [Generative AI Introduction](01-generative-ai-introduction.md).

## What it is

A Large Language Model (LLM) is a neural network trained on vast amounts of text data to predict the next word (or "token") in a sequence. When you give it a prompt, it calculates the highest-probability continuation based on the patterns it learned during training.

It does not "think" or "know" facts in a human sense. It maps statistical relationships between concepts. Understanding that is what makes it possible to build reliable agents, because it explains why models hallucinate, get confused by poor formatting, or need specific phrasing to perform well.

```mermaid
graph LR
    A[Input Prompt] --> B[Tokenization]
    B --> C[Transformer Layers]
    C --> D[Probability Distribution]
    D --> E[Next Token Selection]
    E --> F[Output Text]
```

---

## Why it matters in production

If you assume an LLM is a reasoning engine with perfect recall, you will design fragile systems. Because they are probabilistic, LLMs will confidently invent APIs, hallucinate facts, or drift away from instructions if the context window gets too noisy.

You cannot rely on an LLM to self-correct without explicit instruction. Design fallback mechanisms, retry loops, and validation steps instead. A raw LLM is a vulnerability. Governed by a strict state machine, it becomes a tool.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** LLM request/response -> `ILLMProvider.complete()` / `LLMResponse` (`src/llm/ILLMProvider.ts`, `src/llm/types.ts`).

Agenthood abstracts the complexities of LLMs behind the `ILLMProvider` interface, allowing you to swap between the 7 shipped providers (OpenCode Go, OpenCode Zen, Anthropic, Groq, OpenAI, OpenRouter, and Ollama) without rewriting your agent logic.

The `ILLMProvider` interface is implemented at `src/llm/ILLMProvider.ts` (shipped in v2.0.0):

```typescript
export interface ILLMProvider {
  /**
   * Generates a completion using the specified provider.
   */
  complete(request: LLMRequest): Promise<LLMResponse>;
}
```

By forcing all LLMs through a unified interface, Agenthood ensures that provider-specific quirks do not pollute the core logic of the Society's members.

---

## Hands-on example

To see how the Society interacts with LLMs under the hood, you can inspect the configuration of an existing member:

```bash
# Check the active members and their current configuration
npx agenthood check
```

Or in TypeScript (available since v2.0.0):

```typescript
import { AnthropicProvider } from 'agenthood';

const provider = new AnthropicProvider({ apiKey: process.env.ANTHROPIC_API_KEY });
const response = await provider.complete({ prompt: 'Explain the Society.' });
```

---

## Next step

- [Prompt Engineering](03-prompt-engineering.md): continue to the next article in this level.

## Further reading

- [ADR-005: Orchestrator pattern](../../adr/ADR-005-orchestrator-pattern.md)
- [`src/llm/ILLMProvider.ts`](../../../src/llm/ILLMProvider.ts): source implementation (shipped in v2.0.0)
- [Anthropic: Introduction to Prompting](https://docs.anthropic.com/en/docs/intro-to-prompting): a good introduction to the topic

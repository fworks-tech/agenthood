# LLM Parameters


## What you'll learn

- What temperature, top-p, max tokens, and stop sequences control.
- How to pick safe defaults for deterministic vs creative tasks.

## Prerequisites

- [Basics of LLMs](02-basics-of-llms.md).

## What it is

LLM parameters are the configuration knobs you pass to the API to alter how the model selects the next token. The most critical parameters are:

- **Temperature:** Controls randomness. `0.0` means strictly deterministic (always picking the highest probability token); `1.0` allows more creative, varied choices.
- **Top P (Nucleus Sampling):** Restricts token selection to a subset of tokens whose cumulative probability reaches `P`. It acts as a dynamic cutoff for wild guesses.
- **Max tokens:** Sets the maximum length of the model's response. It caps output size (and cost), but it does not make an answer "more complete".
- **Stop sequences:** Strings that tell the model to stop generating when they appear. Useful for keeping output inside a format (for example, stop at a closing marker).
- **Frequency/Presence Penalty:** Penalizes tokens based on how often they have already appeared in the text, preventing repetitive loops.

---

## Why it matters in production

Leaving these parameters unconfigured is asking for trouble. A coding agent running at `temperature: 1.0` will eventually invent syntax that does not exist. A creative writing agent running at `temperature: 0.0` will produce robotic, lifeless text.

Mismatched parameters lead to unstable agents. If you need JSON output, high entropy will cause formatting errors. Set these parameters explicitly for the task the agent is doing.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Model parameters (temperature/tokens/stop) -> `LLMRequest`/LLM types (`src/llm/types.ts`).

Agenthood defines strict parameter boundaries within the `LLMRequest` type. Each call to an `ILLMProvider` declares its parameters.

This keeps agents from running amok by accident. It is implemented in `src/llm/types.ts` (shipped in v2.0.0):

```typescript
export interface LLMRequest {
  prompt: string;
  temperature: number; // 0.0 for strict tasks, 0.7 for creative tasks
  topP?: number;
  maxTokens?: number;
  stopSequences?: string[];
}
```

The Doorman's commit validation sets `temperature: 0`, so the same input gives the same verdict.

---

## Hands-on example

You can configure these parameters directly when initializing the runtime layer.

The Agenthood runtime does not expose a `--temperature` CLI flag. Temperature can only be set programmatically via the TypeScript API:

```typescript
import { LLMRequest } from '@agenthood/llm';

const strictRequest: LLMRequest = {
  prompt: 'Format this data as JSON.',
  temperature: 0.0,
  maxTokens: 1000
};
```

---

## Next step

- [Chunking Strategies](05-chunking-strategies.md): continue to the next article in this level.

## Further reading

- No ADR yet: parameter defaults are set by provider implementations (for example `maxTokens` fallback in `AnthropicProvider`), not in `src/llm/types.ts`; no dedicated ADR.
- [`src/llm/types.ts`](../../../src/llm/types.ts): request/parameter type definitions (v2.0.0)
- [Cohere: Parameters Guide](https://docs.cohere.com/docs/temperature-top-p-and-top-k): how sampling parameters mathematically work

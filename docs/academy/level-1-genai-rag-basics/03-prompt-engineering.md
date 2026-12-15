# Prompt Engineering


## What you'll learn

- How to write prompts with clear role, task, context, and output format.
- How to reduce ambiguous answers and make outputs easier to verify.

## Prerequisites

- [Basics of LLMs](02-basics-of-llms.md).

## What it is

Prompt engineering is the discipline of structuring text so an LLM understands exactly what you want, how to format it, and what constraints to follow. It is the UI of the generative AI world.

Effective prompting relies on clear context, specific instructions, and formatted output schemas (like JSON or XML). The goal is to give the model the precise context it needs (task, constraints, examples, format) so it lands on the right answer.

```mermaid
graph TD
    A[Role/Persona] --> B[Task Definition]
    B --> C[Context/Input Data]
    C --> D[Formatting Rules]
    D --> E[Final Prompt]
```

---

## Why it matters in production

If your prompts are vague, the LLM will guess your intent. In a chat interface, a bad guess is annoying. In an autonomous agent, a bad guess means the agent deletes the wrong file, misinterprets code, or enters an infinite loop.

Production prompt engineering prevents context degradation. It ensures the model's output can be safely parsed by downstream code, dramatically reducing `JSON.parse` errors and unpredictable state transitions.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Prompt template/building -> `PromptBuilder` (`src/prompts/PromptBuilder.ts`) and member `SKILL.md` prompts.

Agenthood implements prompt engineering through the `PromptBuilder` utility and the strict Markdown templates defining its members (`skills/*/SKILL.md`).

The `PromptBuilder` is implemented at `src/prompts/PromptBuilder.ts` (shipped in v2.0.0):

```typescript
const prompt = new PromptBuilder()
  .setSystem(member.systemPrompt)
  .addContext(codeDiff)
  .setInstruction('Review this diff for security flaws.')
  .requireFormat('json')
  .build();
```

Instead of string concatenation, Agenthood uses typed builders and rigid templates so prompts stay consistent.

---

## Hands-on example

You can see how the Society structures prompts by reading any member file.

```bash
# Read The Reviewer's strict prompt instructions
cat skills/reviewer/SKILL.md
```

Or in TypeScript (pseudocode; see `src/prompts/PromptBuilder.ts` for the real API, which takes a `PromptRegistry` and builds by template name):

```typescript
// Pseudocode (simplified shape)
const prompt = builder.build('review', { code: diff, focus: 'security' });
// Returns a Message with the interpolated system prompt
```

---

## Next step

- [LLM Parameters](04-llm-parameters.md): continue to the next article in this level.

## Further reading

- [ADR-001: Markdown skills over code agents](../../adr/ADR-001-markdown-skills-over-code-agents.md)
- [`src/prompts/PromptBuilder.ts`](../../../src/prompts/PromptBuilder.ts): source implementation (shipped in v2.0.0)
- [OpenAI: Prompt Engineering Guide](https://platform.openai.com/docs/guides/prompt-engineering): best practices for structuring prompts

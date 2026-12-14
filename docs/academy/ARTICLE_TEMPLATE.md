# [Concept Name]

<!-- Opening: one plain sentence about what this article covers and who it is for.
     Write like an engineer explaining it to a colleague: concrete, specific,
     contractions welcome, sentence length varied. Avoid slogans, "not X but Y",
     three-item lists used for rhythm, and bold on every other phrase. -->

[One plain sentence about what this covers.]

---

## What it is

<!-- Plain-language explanation. No jargon without definition.
     Target: a TypeScript developer who knows nothing about this concept.
     Length: 2-4 paragraphs. No bullet lists in this section. -->

[Explanation here.]

---

## Why it matters in production

<!-- The failure mode this concept prevents. Real consequences.
     Not hypothetical: what actually breaks when you skip this.
     Length: 1-3 paragraphs or a short list of specific failure scenarios. -->

[Failure modes and consequences here.]

---

## How Agenthood implements it

<!-- Link to the actual class or interface in the source.
     Include a concise code snippet (10-20 lines max) showing the API.
     If the component is planned for a future milestone, say so clearly with the milestone number. -->

Agenthood implements this in `src/path/to/File.ts`:

```typescript
// Code snippet showing the key API
```

[Brief explanation of the implementation.]

---

## Hands-on example

<!-- Something the reader can run immediately.
     Prefer `npx agenthood run` commands. Fall back to copy-paste TypeScript.
     If this requires a future milestone, provide a minimal standalone example instead. -->

```bash
# What to run
npx agenthood run --example
```

Or in TypeScript:

```typescript
// Minimal runnable example
```

[Expected output or result.]

---

## Further reading

<!-- Three links:
     1. The relevant ADR (docs/adr/)
     2. The source file this article covers
     3. One high-quality external reference (paper, RFC, well-known blog post) -->

- `docs/adr/ADR-XXX-description.md`: the decision this component implements
- `src/path/to/File.ts`: source implementation
- [External reference title](https://example.com): brief note on why this source

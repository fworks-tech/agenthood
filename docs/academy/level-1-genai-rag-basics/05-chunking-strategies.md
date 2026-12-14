# Chunking Strategies


## What you'll learn

- Why large documents must be split before retrieval.
- How chunk size/overlap and structure-aware chunking affect answer quality.

## Prerequisites

- [LLM Parameters](04-llm-parameters.md) (context limits).

## What it is

Chunking is the process of breaking a large document into smaller, manageable pieces before embedding and storing them in a vector database. Because LLMs have context window limits and embedding models have maximum token constraints, you cannot process a 1,000-page manual all at once.

A chunking strategy determines *how* to break the text. You can split by character count, by word, by paragraph, or by semantic structure (like Markdown headers or code functions).

```mermaid
graph TD
    A[Large Document] --> B{Chunking Strategy}
    B -->|Fixed Size| C[Chunk 1: 500 tokens]
    B -->|Fixed Size| D[Chunk 2: 500 tokens]
    B -->|Semantic| E[Chunk 1: Function A]
    B -->|Semantic| F[Chunk 2: Function B]
```

---

## Why it matters in production

If you blindly chop text every 500 characters, you will split sentences in half and sever code blocks from their declarations. When the retriever fetches that chunk later, the LLM will lack the necessary context to answer the user's question, leading to hallucinations.

Bad chunking is a common cause of RAG failure. A `FixedSizeChunkStrategy` that respects the unit of meaning keeps the text's sense intact, which is what makes vector search accurate.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Document chunking -> `ChunkStrategy` / `FixedSizeChunkStrategy` / `MarkdownHierarchicalChunkStrategy` (`src/rag/ChunkStrategy.ts`).

Agenthood plans to implement chunking via the `ChunkStrategy` interface, using a `FixedSizeChunkStrategy` for code and markdown parsing.

This is implemented in `src/rag/ChunkStrategy.ts` (shipped in Phase 1):

```typescript
export interface ChunkStrategy {
  chunk(text: string, metadata: FileMetadata): DocumentChunk[];
}

export class FixedSizeChunkStrategy implements ChunkStrategy {
  chunk(text: string, metadata: FileMetadata): DocumentChunk[] {
    const size = metadata.type === 'code' ? 250 : 500;
    return splitByTokens(text, size, metadata);
  }
}
```

Code cannot be split at an arbitrary offset, because a function has to stay whole.

---

## Hands-on example

> **Status in Agenthood:** There is no dedicated `chunk` CLI command yet. The exercise below is local and conceptual.

Try this small experiment in Node (no Agenthood install needed):

```js
const text = "export class Agent { run() { return 1; } }\nexport class Tool { run() { return 2; } }";
const naive = [text.slice(0, 25), text.slice(25)]; // breaks mid-code
const byBlock = text.split(/\n(?=export )/);       // keeps units whole
console.log({ naive, byBlock });
```

Expected result: `naive` cuts a class in the middle; `byBlock` keeps each class intact. That is the chunking problem.

---

## Next step

- [RAG Fundamentals](06-rag-fundamentals.md): continue to the next article in this level.

## Further reading

- [ADR-010: LanceDB for Vector Storage](../../adr/ADR-010-lancedb-for-vector-storage.md)
- [`src/rag/ChunkStrategy.ts`](../../../src/rag/ChunkStrategy.ts): source implementation (shipped in Phase 1)
- [Pinecone: Chunking Strategies](https://www.pinecone.io/learn/chunking-strategies/): a good breakdown of the options

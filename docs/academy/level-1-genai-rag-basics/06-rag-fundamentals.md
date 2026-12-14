# RAG Fundamentals


## What you'll learn

- What Retrieval-Augmented Generation (RAG) is and when to use it.
- The basic flow: index, retrieve, augment the prompt, generate.

## Prerequisites

- [Chunking Strategies](05-chunking-strategies.md).

## What it is

Retrieval-Augmented Generation (RAG) is a pattern that gives an LLM access to external knowledge it was not trained on. Instead of relying purely on its internal weights, the system:

1. **Retrieves** relevant information from a database based on the user's query.
2. **Augments** the prompt by injecting that retrieved information into the context window.
3. **Generates** the final answer using the newly provided facts.

```mermaid
sequenceDiagram
    User->>System: Query
    System->>Vector DB: 1. Retrieve related chunks
    Vector DB-->>System: Top K results
    System->>LLM: 2. Augment prompt with chunks
    LLM-->>System: 3. Generate response
    System-->>User: Final Answer
```

---

## Why it matters in production

LLMs have a static knowledge cutoff and cannot access your private codebase, Slack messages, or documentation. If you ask an agent to "debug the billing service," it will hallucinate unless it can read the billing service code.

RAG grounds the LLM in your data. In production it reduces hallucinations, lets answers cite their sources, and lets an agent use proprietary data without fine-tuning the model.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Retrieve then generate (RAG) -> `KnowledgeGraphStore` / vector retrieval components (`src/rag/`, `src/memory/VectorStore.ts`).

Agenthood's RAG architecture starts with `KnowledgeGraphStore` for structural retrieval. The `Retriever` and `Indexer` components are implemented at `src/rag/` (shipped in Phase 1):

```typescript
export class Retriever {
  constructor(private vectorStore: VectorStore, private embedder: Embedder) {}

  async retrieveContext(query: string): Promise<DocumentChunk[]> {
    const vector = await this.embedder.embed(query);
    return this.vectorStore.search(vector, { topK: 5 });
  }
}
```

The agent retrieves the facts before it answers.

---

## Hands-on example

> **Status in Agenthood:** `KnowledgeGraphStore`, `Indexer`, and retriever components exist in `src/rag/`, but there is no dedicated `agenthood` CLI command for this flow yet.

Local exercise (no Agenthood install needed): simulate the RAG shape with a tiny "retriever".

```js
const docs = [
  { id: 'auth', text: 'Auth middleware checks JWT tokens.' },
  { id: 'rate', text: 'Rate limiter allows 100 req/min.' },
];
const query = 'How does auth work?';
const retrieved = docs.filter(d => query.toLowerCase().includes('auth') ? d.id === 'auth' : true);
const prompt = `Context:\n${retrieved.map(d => d.text).join('\n')}\n\nQuestion: ${query}`;
console.log(prompt);
```

Expected result: the prompt contains only the auth context, not every doc. Real RAG uses embeddings/vector search instead of `includes()`.

---

## Next step

- [Vector Databases](07-vector-databases.md): continue to the next article in this level.

## Further reading

- [ADR-010: LanceDB for Vector Storage](../../adr/ADR-010-lancedb-for-vector-storage.md)
- [`src/rag/KnowledgeGraphStore.ts`](../../../src/rag/KnowledgeGraphStore.ts): bidirectional graph store (shipped)
- [`src/memory/VectorStore.ts`](../../../src/memory/VectorStore.ts): LanceDB vector store (shipped)
- [IBM: What is RAG?](https://research.ibm.com/blog/retrieval-augmented-generation-RAG): an overview of the RAG pattern

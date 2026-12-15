# Vector Databases


## What you'll learn

- What embeddings and vector search are in plain terms.
- When a vector database is needed and what it stores.

## Prerequisites

- [RAG Fundamentals](06-rag-fundamentals.md).

## What it is

A Vector Database is a specialized storage system designed to hold high-dimensional mathematical representations of data (vectors or embeddings). When text is converted into an embedding, words with similar semantic meanings are placed closer together in mathematical space.

Unlike relational databases (SQL) that rely on exact keyword matches, vector databases perform "similarity searches." If you search for "dog," it will return documents about "puppies" and "canines" because their vectors are grouped near each other.

---

## Why it matters in production

Keyword search fails on natural-language questions such as "How do I fix the auth bug?". A RAG pipeline needs to retrieve documents by semantic relevance, not by exact text match.

A vector database makes similarity search fast enough for real-time agent workflows. Without one, comparing a query against thousands of codebase chunks is too slow to use.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Embedding + similarity search -> `IVectorStore` / `LanceDBStore` (`src/memory/VectorStore.ts`).

Agenthood implements vector storage using LanceDB, an embedded vector database that requires no external infrastructure. This aligns with the Society's principle of lightweight, local-first tooling.

This integration is managed via the `IVectorStore` interface in `src/memory/VectorStore.ts` using `@lancedb/lancedb` v0.30.0 (see ADR-010):

```typescript
import { LanceDBStore } from 'agenthood';

const store = new LanceDBStore(1536);
await store.connect('.agenthood/memory');
await store.add([
  { id: 'doc-1', vector: embedding, content: 'document text', metadata: { source: 'docs' }, createdAt: new Date() },
]);
const results = await store.search(queryVector, 5, { source: 'docs' });
```

It needs no cloud infrastructure and no external service. Semantic search runs locally.

---

## Hands-on example

> **Status in Agenthood:** `LanceDBStore` exists in `src/memory/VectorStore.ts`. Direct API users must call `connect()` before `add()`; the store does not initialize on its first `add()`. The runtime connects the store during startup in `ApplicationContext`. There is no dedicated `agenthood` CLI command for vector setup.

Inspect the real API shape:

```typescript
// Conceptual shape (see src/memory/VectorStore.ts for the real interface)
const db = new LanceDBStore(1536);
await db.connect('.agenthood/memory'); // required before add()
await db.add(chunks);
```

Local check (no Agenthood install needed): confirm the storage folder concept.

```bash
# After a run that uses memory, the local store lives under .agenthood/memory/
ls .agenthood/memory 2>/dev/null || echo "No local memory store yet"
```

---

## Next step

- [API Wrappers](08-api-wrappers.md): continue to the next article in this level.

## Further reading

- [ADR-010: LanceDB for Vector Storage](../../adr/ADR-010-lancedb-for-vector-storage.md)
- [`src/memory/VectorStore.ts`](../../../src/memory/VectorStore.ts): IVectorStore interface + LanceDBStore (shipped)
- [LanceDB Documentation](https://lancedb.github.io/lancedb/): why embedded vector databases are a good default

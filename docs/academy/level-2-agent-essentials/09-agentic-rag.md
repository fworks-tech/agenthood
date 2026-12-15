# Agentic RAG


## What you'll learn

- How agentic RAG differs from "retrieve once, then answer".
- How a classifier/agent decides when retrieval is needed.

## Prerequisites

- [RAG Fundamentals](../level-1-genai-rag-basics/06-rag-fundamentals.md) and [What Are AI Agents](01-what-are-ai-agents.md).

## What it is

Retrieval-Augmented Generation (RAG) comes in two flavors, and they behave differently enough that mixing them up costs real money.

**Passive RAG** retrieves unconditionally. Every query runs the same pipeline: embed it, search the vector store, inject the top-K chunks, generate. The model never gets to say it already knows the answer, that the question needs no retrieval, or that the vector store is the wrong source.

**Agentic RAG** makes retrieval a decision. The agent reads the query, checks what it already knows and what sources are available, then retrieves, switches source, or skips retrieval because the answer is already in context. Retrieval becomes a tool it calls when needed, not a pipeline that always runs.

The architectural difference is where the retrieval logic lives. In passive RAG, it lives in a hardcoded pipeline before the LLM. In Agentic RAG, it lives *inside* the agent's reasoning loop, as a `RetrievalClassifier` the agent invokes like any other tool. This is why Agentic RAG is a Level 2 concept, not Level 1; it requires the agent loop from article 01 and the multi-step reasoning from article 07.

---

## Why it matters in production

Passive RAG adds latency and cost on every query, including the ones that do not need it. "What is 2+2?" hits the vector store. "Summarize this file I just pasted" hits the vector store. At 1000 queries a day, that is 1000 unnecessary embeddings, 1000 unnecessary similarity searches, and 1000 prompts bloated with irrelevant chunks. The cost compounds, and the latency is user-visible.

Worse, passive RAG retrieves the wrong source for questions that need a different retrieval strategy. A question about "how do these two files relate?" needs a graph traversal, not a vector similarity search. A question about "what is the latest API signature?" needs a fresh code read, not a stale embedding. Passive RAG cannot adapt; it has one mode, and that mode is always-on vector search.

Agentic RAG handles both. It skips retrieval when the answer is in context, routes to a graph store for questions about relationships, and reads the file directly when the question is about current state. It also attaches provenance to every answer (source, chunk, retrieval path), so the reasoning can be audited.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Adaptive retrieval decision -> `RetrievalClassifier` + `AgenticRAG` (`src/tools/rag/RetrievalClassifier.ts`, `src/rag/AgenticRAG.ts`).

The foundation is `KnowledgeGraphStore` in `src/rag/`. The `AgenticRAG` class and `RetrievalClassifier` are implemented at `src/rag/AgenticRAG.ts` and `src/tools/rag/RetrievalClassifier.ts` (shipped in v2.6.0).

```typescript
// Repository-local example (illustrative wiring; see src/rag/AgenticRAG.ts)
import { AgenticRAG } from '../../../src/rag/AgenticRAG.ts';
import { RetrievalClassifier } from '../../../src/tools/rag/RetrievalClassifier.ts';

const agenticRag = new AgenticRAG({
  embedder,
  vectorStore: lanceVectorStore,
  knowledgeGraphStore: codeGraphStore,
  decisionSkill: new RetrievalClassifier(),
});

const results = await agenticRag.retrieve(
  'How does BaseAgent relate to ReActLoop?',
  executionContext,
);

// Proposed flow (illustrative, not observed output):
// decision: "relationship question -> route to graph"
// retrieval: graph store + vector store as selected by RetrievalClassifier
// answer: use results[].content / source / graphHops to ground the response
```

The `RetrievalClassifier` is what makes it agentic. It inspects the query, the current context, and the available sources, and emits a routing decision: `retrieve:vector`, `retrieve:graph`, `retrieve:direct`, or `skip`. The `AgenticRAG` orchestrator executes the decision and attaches provenance to the result.

---

## Hands-on example

Repository-local example (calls Agentic RAG retrieval). For a runnable setup that builds the mocks and context, see [`tests/unit/rag/AgenticRAG.test.ts`](../../../tests/unit/rag/AgenticRAG.test.ts).

```typescript
import { AgenticRAG } from '../../../src/rag/AgenticRAG.ts';
import type { ILLMProvider } from '../../../src/llm/ILLMProvider.ts';
import type { IVectorStore } from '../../../src/memory/VectorStore.ts';
import type { IGraphStore } from '../../../src/rag/KnowledgeGraphStore.ts';
import type { ExecutionContext } from '../../../src/core/ExecutionContext.ts';

// embedder: ILLMProvider (provides embed())
// vectorStore: IVectorStore (e.g. LanceDBStore)
// graphStore: IGraphStore (e.g. KnowledgeGraphStore)
// executionContext: ExecutionContext for the current run
const rag = new AgenticRAG({
  embedder,
  vectorStore,
  knowledgeGraphStore: graphStore,
});
const results = await rag.retrieve(
  'How does the auth middleware connect to the rate limiter?',
  executionContext,
);

for (const r of results) {
  console.log({ strategy: r.strategy, source: r.source, graphHops: r.graphHops });
}
```

Illustrative output shape for a standalone graph result (not observed):

```
{ strategy: 'graph', source: 'knowledge-graph', graphHops: 2 }
```

`graphHops` defaults to 2. When the query selects `both`, you also get vector results with their original vector source (for example, the chunk's source metadata).

The point is the call path: `retrieve()` asks the classifier for a strategy, then runs the selected retrieval path(s) instead of always doing vector search.

---

## Next step

- [Action Planning](10-action-planning.md): continue to the next article in this level.

## Further reading

- [`src/rag/KnowledgeGraphStore.ts`](../../../src/rag/KnowledgeGraphStore.ts): bidirectional graph store for structural relationships
- [`docs/adr/ADR-010-lancedb-for-vector-storage.md`](../../adr/ADR-010-lancedb-for-vector-storage.md): the embedded vector store backing semantic retrieval
- [Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection](https://arxiv.org/abs/2310.11511): the foundational Agentic RAG paper

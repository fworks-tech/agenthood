# Intelligent Retrieval and Routing

This article covers two production decisions: how an agent chooses a retrieval strategy, and how a system routes work to the right specialist. Agenthood is used as the reference implementation.

## What you'll learn

- What "intelligent retrieval" means: choose a retrieval strategy instead of always running vector search.
- How member/agent routing picks the right specialist for a task.
- How to map these concepts to a real codebase (Agenthood example).

## Prerequisites

- [Agentic RAG](09-agentic-rag.md) and [Multi-Agent Systems](08-multi-agent-systems.md).

---

## What it is

A capable agent system needs two decisions before it acts: what context to fetch, and who should do the work. Intelligent retrieval answers the first. Routing answers the second.

Intelligent retrieval classifies the question and chooses a strategy (`vector`, `graph`, `both`, or `skip`) instead of running the same search every time. Routing scores available specialists by signals such as keywords, changed files, and task stage, then picks a lead.

> **Status in Agenthood:** M6 ("Intelligence") shipped these components in v2.6.0. `MemberOrchestrator` Phase 2/3 and some orchestration features remain planned.

---

## Why it matters in production

- **Wrong retrieval wastes tokens.** A relationship question sent to vector-only search returns similar text, not the actual link.
- **Unnecessary retrieval adds latency.** Some prompts need no external context.
- **Wrong owner creates rework.** A security review routed to a generic builder misses the right checks.

Making these decisions explicit gives you logs, tests, and predictable behavior.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Strategy-aware retrieval + member routing -> `AgenticRAG` / `RetrievalClassifier` / `MemberOrchestrator` (`src/rag/`, `src/reasoning/`).

| Component | File | Status |
|---|---|---|
| `MarkdownHierarchicalChunkStrategy` | [`src/rag/ChunkStrategy.ts`](../../../src/rag/ChunkStrategy.ts) | v2.6.0 |
| `AgenticRAG` | [`src/rag/AgenticRAG.ts`](../../../src/rag/AgenticRAG.ts) | v2.6.0 |
| `RetrievalClassifier` | [`src/tools/rag/RetrievalClassifier.ts`](../../../src/tools/rag/RetrievalClassifier.ts) | v2.6.0 |
| `MemberOrchestrator` (Phase 1) | [`src/reasoning/MemberOrchestrator.ts`](../../../src/reasoning/MemberOrchestrator.ts) | v2.6.0 |

The retrieval components form a pipeline:

1. **Chunk with structure.** `MarkdownHierarchicalChunkStrategy` splits markdown by headings, producing parent sections and child chunks with metadata.
2. **Index with provenance.** Child chunks are embedded for vector search; parents keep section/line context.
3. **Retrieve with strategy.** `RetrievalClassifier` picks the strategy; `AgenticRAG` runs vector search, graph search, both, or skips retrieval.

```typescript
// Repository-local example (not exported from the package root)
import { MarkdownHierarchicalChunkStrategy } from '../../../src/rag/ChunkStrategy.ts';
import { Indexer } from '../../../src/rag/Indexer.ts';
import { AgenticRAG } from '../../../src/rag/AgenticRAG.ts';
import { MemberOrchestrator } from '../../../src/reasoning/MemberOrchestrator.ts';

const strategy = new MarkdownHierarchicalChunkStrategy();
const { parents, children } = strategy.chunk(markdownContent, {
  filePath: 'docs/api/reference.md',
  startLine: 1,
  endLine: 200,
});

const parentStorePath = '.agenthood/chunks';
const indexer = new Indexer({
  embedder: llmProvider,
  vectorStore: lanceVectorStore,
  hierarchicalChunkStrategy: strategy,
  parentStorePath,
});
await indexer.indexDocument('docs/api/reference.md', markdownContent);

const rag = new AgenticRAG({
  embedder: llmProvider,
  vectorStore: lanceVectorStore,
  knowledgeGraphStore: graphStore,
  parentStorePath, // same path used during indexing
});
const results = await rag.retrieve('How does BaseAgent relate to ReActLoop?', executionContext);

const orchestrator = new MemberOrchestrator();
const lead = orchestrator.getDefaultMember(
  orchestrator.detectMembers({ userMessage: 'review the security of the OAuth middleware', changedFiles: ['src/middleware/auth.ts'], currentStage: 'review' })
);
// 'reviewer'
```

`MemberOrchestrator` and `AgenticRAG` are available building blocks. They are not both wired into the default agent reasoning loop: `npx agenthood run --detect` prints member scores and then runs the named member, and `AgenticRAG` currently has no runtime caller under `src/`.

---

## Hands-on example

Inspect the real implementations (no CLI command needed):

```bash
# From the agenthood repo root
sed -n '1,170p' src/rag/AgenticRAG.ts
sed -n '1,80p' src/tools/rag/RetrievalClassifier.ts
sed -n '1,80p' src/reasoning/MemberOrchestrator.ts
```

What to look for: the strategy decision in `AgenticRAG`, the classification inputs, and the member scoring fields.

---

## Next step

- [Level 3: Advanced Agent Skills](../level-3-advanced-skills/README.md): continue to the next level.

## Further reading

- [ADR-005: Orchestrator pattern over peer-to-peer](../../adr/ADR-005-orchestrator-pattern.md): routing decision.
- [`src/rag/AgenticRAG.ts`](../../../src/rag/AgenticRAG.ts): orchestrator (v2.6.0).
- [`src/reasoning/MemberOrchestrator.ts`](../../../src/reasoning/MemberOrchestrator.ts): member detection (v2.6.0).
- [Building effective agents](https://www.anthropic.com/research/building-effective-agents): patterns for routing and tool-using agents
- [Agentic RAG](09-agentic-rag.md): the concept behind this implementation.

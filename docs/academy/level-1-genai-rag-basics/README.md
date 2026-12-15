# Level 1: GenAI & RAG Basics

Nine articles on the foundation: how LLMs work, how retrieval augments them, and how to prompt them. Reading the lessons requires no setup. Running the hands-on `npx agenthood run ...` examples (lessons 01, 08, and 09) requires a configured provider. No provider is preferred: if exactly one API key is set in the environment the runtime uses it (one key must identify one provider; `OPENCODE_API_KEY` is ambiguous between `opencode` and `opencode-go`), otherwise choose one in `.agenthood/config.json` or pass `--provider <name>` (for example `--provider groq`, which needs `GROQ_API_KEY`). Lesson 08's `--provider anthropic` example requires `ANTHROPIC_API_KEY` (or an Anthropic key in configuration).

## What you'll learn

- What LLMs do, what they fail at, and how to control their output.
- How prompts, parameters, chunking, retrieval (RAG), and vector search fit together.
- How to read an Agenthood implementation as a concrete example of each concept.

## Prerequisites

- Basic programming knowledge (TypeScript examples appear, but the concepts are language-agnostic).
- No prior AI agent experience.

---

## Articles

| # | Article | Agenthood Component |
|---|---------|---------------------|
| 1 | [Generative AI Introduction](01-generative-ai-introduction.md) | The Society's position in the GenAI ecosystem |
| 2 | [Basics of LLMs](02-basics-of-llms.md) | `ILLMProvider`, 7 providers |
| 3 | [Prompt Engineering](03-prompt-engineering.md) | `PromptBuilder`, member `SKILL.md` files |
| 4 | [LLM Parameters](04-llm-parameters.md) | `LLMRequest` type |
| 5 | [Chunking Strategies](05-chunking-strategies.md) | `ChunkStrategy`, `FixedSizeChunkStrategy`, `MarkdownHierarchicalChunkStrategy` |
| 6 | [RAG Fundamentals](06-rag-fundamentals.md) | `Retriever`, `Indexer`, `AgenticRAG` |
| 7 | [Vector Databases](07-vector-databases.md) | `VectorStore` (LanceDB), ADR-010 |
| 8 | [API Wrappers](08-api-wrappers.md) | `ILLMProvider` as abstraction pattern |
| 9 | [Tool Integration](09-tool-integration.md) | `ISkillManifest`, `SkillDiscovery`, `ReActLoop` |

---

## What Level 1 covers

These nine concepts matter before you build agents. Each one maps to an Agenthood component that implements it, enforces it, or fails loudly when it is missing.

When you finish Level 1, go to [Level 2: AI Agent Essentials](../level-2-agent-essentials/README.md).

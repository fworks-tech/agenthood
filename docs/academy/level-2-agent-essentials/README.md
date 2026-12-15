# Level 2: AI Agent Essentials

Twelve articles on the concepts where most people give up on agents: memory, planning, evaluation, coordination, and safety.

## What you'll learn

- How an agent loop works (reason, act, observe) and when to use workflows.
- How to give agents memory, evaluation, planning, and safety guardrails.
- How Agenthood implements these patterns, with notes where a component is still planned.

## Prerequisites

- [Level 1: GenAI & RAG Basics](../level-1-genai-rag-basics/README.md).
- Comfort reading small TypeScript examples.

---

## Articles

| # | Article | Agenthood Component |
|---|---------|---------------------|
| 1 | [What Are AI Agents](01-what-are-ai-agents.md) | `BaseAgent`, `ReActLoop` |
| 2 | [Agentic Frameworks](02-agentic-frameworks.md) | ADR-008: why Agenthood builds its own |
| 3 | [Build Your First Agent](03-build-your-first-agent.md) | `DeveloperAgent` extending `BaseAgent` |
| 4 | [Agent Workflows](04-agent-workflows.md) | `WorkflowEngine` (shipped), step types |
| 5 | [Agent Memory](05-agent-memory.md) | Short/Long/Episodic/Project/Residual memory tiers + decision/provenance records (ADR-015) |
| 6 | [Agent Evaluation](06-agent-evaluation.md) | `EvalRunner` + `BaselineComparator` (shipped), `EpisodeLearner` (shipped), 4 metrics |
| 7 | [Multi-Step Reasoning](07-multi-step-reasoning.md) | `ReActLoop`, `ChainOfThought` |
| 8 | [Multi-Agent Systems](08-multi-agent-systems.md) | `WorkflowEngine` (shipped), `ParallelStep` (planned), ADR-005 |
| 9 | [Agentic RAG](09-agentic-rag.md) | `AgenticRAG`, `RetrievalClassifier` |
| 10 | [Action Planning](10-action-planning.md) | `PlanSkill` (planned), `ArchitectAgent` |
| 11 | [Safety and Guardrails](11-safety-and-guardrails.md) | `RiskManager`, `ThinkingBudget`, `SafetyGuard` |
| 12 | [Intelligent Retrieval and Routing](12-m6-intelligence.md) | `MarkdownHierarchicalChunkStrategy`, `AgenticRAG`, `MemberOrchestrator` (M6) |

---

## What Level 2 covers

This is the gap between knowing about agents and building agents that work. These twelve concepts are where production systems diverge from demos. Each maps to an Agenthood component that handles it, or to a gap in the ecosystem Agenthood was built to fill.

When you finish Level 2, go to [Level 3: Advanced Agent Skills](../level-3-advanced-skills/README.md).

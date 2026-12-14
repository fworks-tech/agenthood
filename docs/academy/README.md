# Agenthood Academy

The Academy teaches AI agent concepts from "I know what a prompt is" to "I can ship agents that work in production." It uses Agenthood as a working reference implementation, but the concepts come first.

## Comece aqui

Pick the route that matches you:

- **New to AI agents?** Start at [Level 1](level-1-genai-rag-basics/README.md). No Agenthood setup required.
- **Want to use Agenthood in a project?** Read [Getting Started](getting-started.md), then the [5-minute quickstart](quickstart.md).
- **Want to author a skill?** Go straight to the [5-minute quickstart](quickstart.md) and [Level 3: Authoring a Skill](level-3-advanced-skills/06-author-a-skill.md).

## Key terms

- **Agent (AI agent):** a system that uses an LLM to decide steps, call tools, and work toward a goal.
- **LLM:** the language model that generates and reasons over text.
- **Skill:** a folder with a `SKILL.md` file that tells an AI client how to do a specific job.
- **Member:** an Agenthood persona (for example, The Scribe) with a role, tools, and a skill.
- **The Society:** the set of Agenthood members and the standards they follow.

---

## The Three Levels

| Level | Title | Articles | What You'll Know |
|-------|-------|----------|-----------------|
| [Level 1](level-1-genai-rag-basics/README.md) | GenAI & RAG Basics | 9 | How LLMs work, how RAG works, how to write prompts that don't embarrass you |
| [Level 2](level-2-agent-essentials/README.md) | AI Agent Essentials | 12 | How agents reason, remember, plan, and fail, and how to prevent the failure |
| [Level 3](level-3-advanced-skills/README.md) | Advanced Agent Skills | 6 | How to ship agents into production and keep them there |

---

## Level 1: GenAI & RAG Basics

The foundation: how LLMs work, how retrieval augments them, and how to prompt them without guessing.

1. [Generative AI Introduction](level-1-genai-rag-basics/01-generative-ai-introduction.md)
2. [Basics of LLMs](level-1-genai-rag-basics/02-basics-of-llms.md)
3. [Prompt Engineering](level-1-genai-rag-basics/03-prompt-engineering.md)
4. [LLM Parameters](level-1-genai-rag-basics/04-llm-parameters.md)
5. [Chunking Strategies](level-1-genai-rag-basics/05-chunking-strategies.md)
6. [RAG Fundamentals](level-1-genai-rag-basics/06-rag-fundamentals.md)
7. [Vector Databases](level-1-genai-rag-basics/07-vector-databases.md)
8. [API Wrappers](level-1-genai-rag-basics/08-api-wrappers.md)
9. [Tool Integration](level-1-genai-rag-basics/09-tool-integration.md)

---

## Level 2: AI Agent Essentials

Where most developers stop learning: the concepts behind agents that actually work.

1. [What Are AI Agents](level-2-agent-essentials/01-what-are-ai-agents.md)
2. [Agentic Frameworks](level-2-agent-essentials/02-agentic-frameworks.md)
3. [Build Your First Agent](level-2-agent-essentials/03-build-your-first-agent.md)
4. [Agent Workflows](level-2-agent-essentials/04-agent-workflows.md)
5. [Agent Memory](level-2-agent-essentials/05-agent-memory.md)
6. [Agent Evaluation](level-2-agent-essentials/06-agent-evaluation.md)
7. [Multi-Step Reasoning](level-2-agent-essentials/07-multi-step-reasoning.md)
8. [Multi-Agent Systems](level-2-agent-essentials/08-multi-agent-systems.md)
9. [Agentic RAG](level-2-agent-essentials/09-agentic-rag.md)
10. [Action Planning](level-2-agent-essentials/10-action-planning.md)
11. [Safety and Guardrails](level-2-agent-essentials/11-safety-and-guardrails.md)
12. [Intelligent Retrieval and Routing](level-2-agent-essentials/12-m6-intelligence.md)

---

## Level 3: Advanced Agent Skills

For engineers who have shipped agents and want to ship them better.

1. [Real-World Integration](level-3-advanced-skills/01-real-world-integration.md)
2. [Autonomous Loops](level-3-advanced-skills/02-autonomous-loops.md)
3. [Custom Toolkits](level-3-advanced-skills/03-custom-toolkits.md)
4. [Optimize Performance](level-3-advanced-skills/04-optimize-performance.md)
5. [Deploy to Production](level-3-advanced-skills/05-deploy-to-production.md)
6. [Authoring a Skill](level-3-advanced-skills/06-author-a-skill.md)

---

## Reference

- [Skills Reference](skills-reference.md): the 20 Society members, their tools, and invocation
- [Utility Skills](utility-skills.md): specialist skills beyond the members (Copilot library and deepagents ports)

---

## The Article Format

Every article follows the same structure:

1. **What you'll learn / Prerequisites**: goal and starting point
2. **What it is**: concept first, no jargon without definition
3. **Why it matters in production**: the failure mode this prevents
4. **How Agenthood implements it**: reference implementation, with a source link and code snippet
5. **Hands-on example**: runnable now, or clearly labeled as concept/status
6. **Next step / Further reading**: where to go next and what to read

Source links like `../../../src/...` point to files in the `agenthood` repository. They work when reading this Academy inside that repo; external/site renderers may need to map them to the canonical GitHub repo.

Where it helps, articles end with a LinkedIn post draft you can reuse. The Society shares what it learns.

Start from [ARTICLE_TEMPLATE.md](ARTICLE_TEMPLATE.md) and keep the section order.

---

## Use Agenthood (optional track)

If you want to apply these concepts with Agenthood in your own project:

```bash
npx agenthood init
```

The Society installs into your project in about five minutes. Start with [Getting Started](getting-started.md) or the [5-minute skill creation quickstart](quickstart.md).

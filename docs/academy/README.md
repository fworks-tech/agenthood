# Agenthood Academy

The Academy is the structured path from "I know what a prompt is" to "I ship agents that work in production." There are three levels, and each one assumes the one before it.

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
12. [M6: Intelligence](level-2-agent-essentials/12-m6-intelligence.md)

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

1. **What it is**: no jargon without definition
2. **Why it matters in production**: the specific failure mode this prevents
3. **How Agenthood implements it**: a link to the actual source, a working code snippet
4. **Hands-on example**: something you can run right now
5. **Further reading**: the ADR, the source file, one external reference

Where it helps, articles end with a LinkedIn post draft you can reuse. The Society shares what it learns.

Start from [ARTICLE_TEMPLATE.md](ARTICLE_TEMPLATE.md) and keep the section order.

---

## For Adopters

If you are using this Academy in your own project's documentation:

```bash
npx agenthood init
```

The Society installs into your project in about five minutes, and the standards it enforces stay useful after the sprint ends.

Start with the [5-minute skill creation quickstart](quickstart.md): one `SKILL.md` file, verified with `npx agenthood verify`.

# Skill Creation Quickstart

> This is the hands-on Agenthood track. For the AI concepts behind skills and agents, start at [Level 1](level-1-genai-rag-basics/README.md).

## What it is

A skill is one `SKILL.md` file: YAML frontmatter (the contract) plus a prompt body (the instructions). This guide creates a working skill in under 20 lines.

---

## 1. Create the file (~1 minute)

```bash
mkdir -p skills/code-formatter
```

Write `skills/code-formatter/SKILL.md`:

```markdown
---
name: code-formatter
description: Formats code files to project style. Use when code needs consistent formatting.
allowed-tools: file.read file.write
---

# Code Formatter

Format the file the user points you at to project style.
Preserve behavior. Never invent logic. Ask before reformatting more than one file.
```

That is the whole file. Three rules: `name` matches the directory (lowercase-hyphen), `description` says what the skill does **and** when to use it (`Use when ...`), and `allowed-tools` declares the minimum.

---

## 2. Verify (~30 seconds)

```bash
npx agenthood verify
```

Expected: the skill file is ready to copy. `npx agenthood verify` checks Society members, not `skills/code-formatter/SKILL.md`, so a `name` that does not match the directory can still pass this step. Before copying, confirm `name: code-formatter` matches the directory name.

---

## 3. Use it (~1 minute)

Copy it into your provider's skill path and invoke it there:

```bash
mkdir -p .agents/skills .claude/skills
cp -r skills/code-formatter .agents/skills/code-formatter
cp -r skills/code-formatter .claude/skills/code-formatter
```

`npx agenthood run` executes registered members, not arbitrary skill files, so the
command below hands the new skill's *format* to a member that is registered. To
use it as a standalone prompt, invoke it in your provider's skill path instead:

```bash
npx agenthood run scribe "format app.ts using the code-formatter rules"
```

---

## Next steps

- [Authoring a Skill](level-3-advanced-skills/06-author-a-skill.md): frontmatter contract, `allowed-tools` narrow-only rule, ship checklist
- [Getting Started](getting-started.md): install, first commit, CI
- [Skills Reference](skills-reference.md): all 20 members, tools, invocation

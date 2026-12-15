# Custom Toolkits


## What you'll learn

- How to package a reusable capability as a skill/toolkit.
- How Agenthood discovers skills and enforces a contract.

## Prerequisites

- [Tool Integration](../level-1-genai-rag-basics/09-tool-integration.md).

## What it is

A custom skill is a reusable capability packaged so an agent (or a runtime) can discover it and know when to use it. In Agenthood, that package is a directory containing a `SKILL.md` file. The frontmatter describes the skill (name, description, tools/metadata); the body gives the instructions.

Discovery is file-based: `SkillDiscovery` scans a skills directory and loads only subdirectories that contain `SKILL.md` (or `skill.md`). Each parsed file becomes an `ISkillManifest` (the metadata contract). There is no `SkillRegistry.discover()` step and no TypeScript class to register for this path.

The contract is what makes it safe. The manifest's `name` and `description` tell the runtime when the skill applies. `allowed-tools` limits which tools the skill can call; omitting it means no skill-specific tool restriction. `tier` controls script sandbox selection, not tool access. Discovery can still load a skill that has a manifest issue (for example, a name/directory mismatch) and emit a warning; spec validation is a separate step. Keep the manifest valid so activation and tooling behave predictably.

---

## Why it matters in production

Hardcoded instructions buried inside prompts are hard to review, reuse, and test. When "how to check deploy status" lives as ad-hoc text in one prompt, you cannot version it cleanly, share it across agents, or validate its metadata.

A skill package fixes that. It is a named, reviewable artifact with a manifest and instructions. Because discovery is deterministic (a folder with `SKILL.md`), adding a skill means adding a file in the right place and verifying it. Review happens on a small, self-contained document instead of prompt snippets scattered across the codebase.

---

## How Agenthood implements it

> **Agenthood mapping (concept -> reference):** Reusable skill package -> `SKILL.md` + `ISkillManifest` / `SkillDiscovery` (`src/skills/discovery/`).

`ISkillManifest` and `SkillDiscovery` live in `src/skills/discovery/` (shipped in v2.0.0). A minimal custom skill is a directory with one `SKILL.md`:

```markdown
---
name: deploy-status
description: Check whether a service is healthy in staging or production. Use when the user asks about deploy status, health, or running version.
allowed-tools: [file.read]
---

# Deploy Status

1. Confirm the service name and environment (`staging` or `production`).
2. Read the project's status file or saved dashboard output.
3. Report version, health, and last deploy time. If the check fails, report the error.
```

`SkillDiscovery` finds the skill by scanning for `SKILL.md`:

```typescript
import { SkillDiscovery } from 'agenthood';

const discovery = new SkillDiscovery();
const skills = await discovery.discover('.'); // pass the project root

const manifest = skills.find((s) => s.name === 'deploy-status');
console.log(manifest?.description);
```

The discovered `ISkillManifest` gives the runtime the skill's name, description, and declared bounds. The agent/runtime decides when to apply it based on that manifest.

---

## Hands-on example

```bash
# Create a skill directory (SkillDiscovery looks for SKILL.md inside subdirectories)
mkdir -p .agenthood/skills/deploy-status
cat > .agenthood/skills/deploy-status/SKILL.md << 'SKILL'
---
name: deploy-status
description: Check whether a service is healthy in staging or production. Use when the user asks about deploy status, health, or running version.
allowed-tools: [file.read]
---
# Deploy Status
Report the service version, health, and last deploy time.
SKILL

# Confirm the file is in a discoverable location
ls .agenthood/skills/deploy-status/SKILL.md
```

Expected result: the directory contains `SKILL.md` (lowercase `skill.md` is also accepted), so `SkillDiscovery` can pick it up when it scans `.agenthood/skills/`. If the file is named differently or placed outside a skill directory, it will not be discovered.

---

## Building Your Own Society Member

Since 3.0 the normal path is a document: a `SKILL.md` with instructions a model follows. No build step.

A member is a directory with one file:

```
skills/contrib/the-translator/SKILL.md
```

Four things make it real:

1. **Frontmatter**: `name` (matching the directory), a `description` that front-loads its trigger
   words, `license`, and for a third-party member `metadata.author` plus `source_url`.
2. **Six sections**: Overview, When to Use, Process, Red Flags, Rationalizations, Verification. The
   Sentinel checks for them; a reader relies on them.
3. **Location**: `skills/contrib/` is discovered automatically. In v4 there is no registry file to
   edit, no `register()` call, and no restart.
4. **A lockfile hash**: `npx agenthood verify --update-lock` records it so drift is detectable.

```bash
mkdir -p skills/contrib/the-translator
$EDITOR skills/contrib/the-translator/SKILL.md
npx agenthood verify --contrib          # structure, owner, source
agenthood skills                    # listed and not blocked
npx agenthood run builder "/the-translator summarize docs/spec.md for support"
```

A community member is listed in the README once it is reviewed and its `SKILL.md` is valid: CI
checks both. The full walkthrough, including a complete worked example, is
[Creating a Member](../../guides/creating-a-member.md); the contract and trust model are
[Third-Party Members](../../members/contrib-members.md).

**When to write code instead.** A document cannot call an API. If the member's job is to *fetch* or
*compute* rather than to *decide how*, write a bundled script under `scripts/` (it runs in Docker by
default). Prefer instructions; reach for code only when the work needs it.

---

## Next step

- [Optimize Performance](04-optimize-performance.md): continue to the next article in this level.

## Further reading

- [ADR-001: Markdown skills over code agents](../../adr/ADR-001-markdown-skills-over-code-agents.md): why skills are file-based contracts
- [`src/skills/discovery/ISkillManifest.ts`](../../../src/skills/discovery/ISkillManifest.ts): the skill contract every custom skill implements (v2.0.0)
- [`src/skills/discovery/SkillDiscovery.ts`](../../../src/skills/discovery/SkillDiscovery.ts): dynamic discovery via `SkillDiscovery.discover()` (v2.0.0)
- [JSON Schema](https://json-schema.org/): the input validation standard `inputSchema` uses
- [Creating a Member](../../guides/creating-a-member.md): the document path, step by step

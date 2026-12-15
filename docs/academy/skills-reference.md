# Skills Reference

Use this page when you need to know which Society member to invoke, what tools it has, or how to run it in runtime/skill mode.

This page documents the 20 Society members. Specialist skills that are not
members live in [Utility Skills](utility-skills.md).

---

## Invoking a member

Three activation paths, all landing on the same skill:

| Path | Example | Who decides |
|---|---|---|
| Agenthood runtime, named | `npx agenthood run reviewer "review this diff"` | you pick the member |
| Agenthood runtime, slash | `npx agenthood run builder "/scribe write the message"` | you force the skill into context |
| Model-driven | catalog in the system prompt, then `activate_skill` | the model picks from name + description |

A leading `/skill-name` in a task loads that skill before the model sees it;
`/skill-name off` suppresses it for the run. Names are the skill's frontmatter
`name`: flat, lowercase, hyphenated (`scribe`, `accessibility-auditor`, not `the-scribe`).

The harness never keyword-matches a task against skill descriptions. Activation
is either your explicit `/skill-name` or the model's own `activate_skill` call
after reading the catalog.

### Compatibility matrix

`npx agenthood init` writes each member into the runtime you select. How you invoke
it there is the client's own syntax:

| Runtime | Skill location | Invocation | Explicit-off |
|---|---|---|---|
| Agenthood CLI (`npx agenthood run`) | `.agents/skills/` (discovered) | `/skill-name` at the start of the task | `/skill-name off` |
| Claude Code | `.claude/skills/` | `/skill-name` | not supported by the client |
| GitHub Copilot | `.github/skills/` | `/skill-name` | not supported by the client |
| Gemini CLI | `.gemini/skills/` | `/skill-name` | not supported by the client |
| Any agentskills-compatible client | `.agents/skills/` | `/skill-name` or mention, per that client | per that client |

The catalog format adapts to the provider (`xml` for Anthropic, `json` for
OpenAI-family, `text` for Google); override it with `skills.catalogFormat` or
`skills.providerFormats` in `.agenthood/config.json`. `agenthood skills
--show-disabled` shows what the catalog leaves out and why.

---

## Engineering

### The Scribe

> *Turns your diff into prose worth reading.*

**Specialty:** Commit messages, PR descriptions, changelogs
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`, `pr_sync`
**Runtime:** `npx agenthood run scribe "write a commit message for the current diff"`

### The Architect

> *No code before the blueprint.*

**Specialty:** System design, ADRs, task decomposition, tech decisions
**Tools:** `file.read`, `file.write`, `code.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run architect "plan the implementation for issue #42"`

### The Builder

> *Builds the smallest verified change.*

**Specialty:** Coding, implementation, refactoring, local validation
**Tools:** `file.read`, `file.write`, `code.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run builder "implement the auth refactor"`

### The Tester

> *Red. Green. Refactor. Repeat.*

**Specialty:** TDD, test generation, coverage enforcement, edge cases
**Tools:** `file.read`, `file.write`, `code.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run tester "write tests for the auth module"`

### The Debugger

> *Five steps to the root cause. No guessing.*

**Specialty:** Error triage, root cause analysis, systematic recovery
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run debugger "diagnose the CI failure"`

### The Strategist

> *The right solution starts with the right problem.*

**Specialty:** Goal refinement, requirement discovery, ambiguity resolution
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run strategist "clarify the goals for the API rewrite"`

---

## Validation

### The Reviewer

> *Five axes, applied without mercy and with respect.*

**Specialty:** Code review across correctness, readability, architecture, security, performance
**Tools:** `file.read`, `file.write`
**Runtime:** `npx agenthood run reviewer "review the latest commit"`

### The Auditor

> *Reads everything. Trusts nothing.*

**Specialty:** Security review, dependency audit, secrets scanning, OWASP Top 10
**Tools:** `file.read`, `file.write`, `file.search`
**Runtime:** `npx agenthood run auditor "audit the authentication module"`

### The Doorman

> *Nothing gets in without proper credentials.*

**Specialty:** Commit message validation, branch protection, health checks, enforcement
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run doorman "validate the current branch"`

### The Sentinel

> *The Society cannot enforce standards it no longer understands.*

**Specialty:** Member file integrity, cross-member contradiction detection, structural drift
**Tools:** `file.read`, `file.write`, `file.search`
**Runtime:** `npx agenthood run sentinel "audit member files for consistency"`

### The Warden

> *The chaos does not arrive all at once. I am here for the accumulation.*

**Specialty:** Code smell detection, complexity enforcement, architectural boundary violations
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run warden "scan for code smells"`

---

## Analysis

### The Inspector

> *Every pixel accounted for, and every boundary crossed on purpose.*

**Specialty:** Visual-reasoning benchmarking, pixel ranking, cross-panel mapping, graph-cut classification, confidence calibration
**Tools:** `image_load`, `pixel_rank`, `coordinate_map`, `cut_classify`, `confidence_score`
**Runtime:** `npx agenthood run inspector "rank the 4 darkest pixels in panel (a) and map them to panel (c)"`

---

## Knowledge

### The Librarian

> *Decisions are recorded so they can be read later.*

**Specialty:** Documentation management, ADR creation, API references, knowledge management
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run librarian "document the API endpoints"`
**Society memory:** every run writes a decision record (`.agenthood/decisions/`) + provenance entry (`.agenthood/provenance/`): the audit trail the Librarian's postmortems link to

### The Oracle

> *Ask about the Society. The answer is in the record.*

**Specialty:** Institutional knowledge, member authoring templates, naming guidance, convention rationale
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run oracle "what members should I activate for a library project?"`
**Society memory:** past member decisions are searchable as precedent via `DecisionSearch`: the Oracle can answer "how did we decide X before?" from `.agenthood/decisions/`

---

## Lifecycle

### The Mediator

> *First in line: intent routing.*

**Specialty:** Intent classification, first-line handoff, orchestration entry
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run mediator "classify this request and route it to the right member"`

### The Herald

> *Announces with ceremony. Ships with precision.*

**Specialty:** Semantic versioning, changelog generation, release notes, scheduled reports
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run herald "generate the changelog for the next release"`

### The Envoy

> *One Society, the same rules in every runtime.*

**Specialty:** Cross-provider translation, bootstrap generation, convention validation across runtimes
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run envoy "translate skills for Copilot"`

### The Steward

> *I was born from the situation I exist to prevent.*

**Specialty:** Context economy, member routing, provider cache strategy, session triage
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run steward "optimize the agent configuration"`
**Society memory:** the provenance store's hash chain gives the Steward a tamper-evident record of past sessions to triage against

### The Operator

> *Operational health is ongoing work.*

**Specialty:** Runtime health, deployment, incidents, rollback, monitoring
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run operator "check the deployment health"`

### The Mailman

> *Neither snow nor rain nor API rate limits shall stay this courier from the swift completion of their rounds.*

**Specialty:** Message delivery, content scheduling, notification dispatch, cross-posting
**Tools:** `file.read`, `file.write`, `file.search`, `explain_code`
**Runtime:** `npx agenthood run mailman "schedule the weekly report"`

---

## Special skills

### PR body sync

PR body sync is handled by the `npx agenthood pr-sync` command (replaced The Manuscript in v2.0.0). For a context-aware run, invoke a member with the sync task.

```bash
# Fast path (no LLM, CI-friendly)
npx agenthood pr-sync --pr 42

# Context-aware path (loads member context)
npx agenthood run scribe "sync PR #42"
```

---

## Related

- [Getting Started](getting-started.md): install and first workflow
- [Utility Skills](utility-skills.md): specialist skills beyond the 20 members
- [Built-in Tools](../architecture/built-in-tools.md): canonical tool registry with scoping
- [Online docs](https://agenthood.flabs.tech/): hosted documentation site

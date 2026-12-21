# 📦 Release Notes

> Full version history for [Agenthood](https://github.com/fworks-tech/agenthood).
> Generated automatically: do not edit manually.

---

## v4.6.1: December 21, 2026

### 🐛 Bug Fixes

- **Ci:** repair pr standards workflow and refresh badges (#1208)

### 🔹 Dependencies

- bump the minor-patch group across 1 directory with 4 updates (#1233) (ff2b5ab)
- bump the minor-patch group with 8 updates (#1229) (f3a055c)
- bump @anthropic-ai/sdk from 1.18.0 to 1.21.0 (#1232) (39b8996)
- bump peter-evans/create-pull-request from 8.1.3 to 8.1.4 (#1225) (5b981c6)

---

## v4.6.0: December 15, 2026

### 🐛 Bug Fixes

- **Npm:** declare @opencode/plugin as optional peer (#1191)

### ✨ Features

- **Llm:** remove built-in provider preference (#1205)

### 🔹 Dependencies

- bump @anthropic-ai/sdk from 1.17.0 to 1.18.0 (#1198) (a06cd99)
- bump the minor-patch group with 7 updates (#1197) (690ef5d)
- sync OpenCode model catalog (#1199) (30bd7b0)
- bump the minor-patch group across 1 directory with 11 updates (#1194) (253b302)
- bump @anthropic-ai/sdk from 1.14.0 to 1.17.0 (#1195) (9570d99)
- bump actions/setup-node from 7.1.0 to 7.2.0 (#1193) (57aa143)
- sync OpenCode model catalog (#1196) (d780d59)

---

## v4.5.1: December 4, 2026

### 🐛 Bug Fixes

- **Input:** bound remote and MCP input sizes (#1187), refs #1186

---

## v4.5.0: November 24, 2026

### 🐛 Bug Fixes

- **Tests:** cast readdirSync mock to satisfy typecheck (#1156)
- **Trace:** guard printMcp against malformed decision files (#1155)

### ✨ Features

- **Mcp:** add a stdio client with per-member scope for host-declared servers (#1144)
- **Mcp:** cache tool lists per server (ADR-050) (#1174)
- **Mcp:** http transport for host-declared servers (#1172)
- **Mcp:** per-server env for stdio servers (#1170)
- **Mcp:** per-server readOnly grants for restricted members (#1171)
- **Mcp:** remote auth via env-substituted headers (#1173)
- **Trace:** show mcp servers, grants and invocations (#1148)

---

## v4.4.0: November 19, 2026

### 🐛 Bug Fixes

- **Ci:** retire librarian and auditor gate warnings once their checks pass (#1125)
- **Cli:** flag provenance entries the chain never covered (#1121)
- **Core:** stop url-query over-redaction and catch pkcs8 private keys (#1128), refs #1126
- **Deps:** sync the lockfile with package.json (#1132)

### ✨ Features

- **Observability:** record the provider that answered in the run trace (#1142)

---

## v4.3.0: November 19, 2026

### ✨ Features

- **Cli:** show run duration, cost and tokens in the audit (#1117)
- **Cli:** write validated routing records from stdin (#1118)

---

## v4.2.0: November 19, 2026

### 🐛 Bug Fixes

- **Opencode:** give a member run five minutes and an env override (#1109)
- **Trace:** apply --limit after dropping log entries (#1111)

### ✨ Features

- **Cli:** audit the decision trail in order and verify the chain (#1113)

---

## v4.1.2: November 18, 2026

### 🐛 Bug Fixes

- **Opencode:** run members on node and let a project .env win (#1106)

---

## v4.1.1: November 18, 2026

### 🐛 Bug Fixes

- **Opencode:** port the agenthood plugin to the v2 plugin api (#1103)

---

## v4.1.0: November 18, 2026

### 🐛 Bug Fixes

- **Ci:** give the automated reviewer real input and a deterministic gate (#1085)
- **Ci:** repair the scheduled rituals and lead the README with the audit record (#1089), refs #1087

### ✨ Features

- adopt the legacy utility skills and widen the public catalog (#1082)
- **Runtime:** let a host opt out of AGENTS.md prompt injection (#1100), refs #406, #1071
- **Skills:** cross-location skill dedup with opt-in merge (#1096)
- **Skills:** load skill bodies on demand at activation (#1097), refs #614

---

## v4.0.0: November 16, 2026

### 🐛 Bug Fixes

- **Ci:** accept --!> as an inline finding block terminator
- **Ci:** escape backslashes in Herald table cells
- **Ci:** hold the prose check to the lines it can police
- **Ci:** keep the workflow YAML valid after the prose pass
- **Cli:** keep a rotated key out of a tracked config
- **Cli:** keep bare "workflow" an error instead of listing chains
- **Cli:** keep the contrib contract report opt-in (#154)
- **Cli:** name chains.yaml when the file is malformed instead of a parser dump
- **Cli:** remove the last escaped em dashes from output
- **Cli:** show a hyphen for a missing table value
- **Commands:** keep special characters when applying an optimized description
- **Core:** cap the trajectory directory
- **Core:** index retained traces once during pruning
- **Cost:** record the provider that answered
- **Cost:** tolerate torn lines and rotate the ledger
- **Docs:** repair colons the dash pass broke
- **Hooks:** block a real token beside a placeholder
- **Hooks:** ignore empty and placeholder secret values
- **Marketplace:** validate the plugin manifest and sync its version
- **Memory:** serialize provenance writes across processes
- **Metrics:** bind the server to the configured host
- **Rag:** bound embedding concurrency
- **Reasoning:** escape regex metacharacters in file patterns
- **Release:** generate dash-free release notes deterministically
- **Release:** honor the ! breaking marker when computing the version
- **Release:** normalize a dash inherited from a commit subject
- **Security:** harden the environment samples and ignore rules
- **Security:** redact cloud tokens and debug payloads
- **Skills:** bound one-off arguments and script output
- **Skills:** clone remote sources into a unique directory
- **Skills:** close two authorization gaps in the script runner (#536, #607)
- **Skills:** escape activation notices before they enter the block (#549, #551)
- **Skills:** ignore declared tools that match no registered tool
- **Skills:** intersect the scopes of active skills
- **Skills:** normalize unicode names, warn on mismatch and resolve collisions (#517, #513, #524)
- **Skills:** refuse to overwrite an unparsable member lockfile
- **Skills:** remove regex backtracking in compatibility fallback
- **Tools:** compare real paths on both sides of the guard
- **Tools:** resolve a symlinked directory before allowing a path
- **Trace:** apply --limit to skill and tool trajectory listings
- **Trace:** keep one trajectory per run under a shared correlation id
- **Trace:** record step duration, run input and the step's provider cost
- **Workflows:** index chain steps so a repeated member keeps its own result

### 🔧 Code Refactoring

- remove the no-op span API from Tracer, refs #1048

### ✨ Features

- **Ci:** check every text file for AI-typical punctuation
- **Ci:** enforce the prose style on every pull request
- **Cli:** rank skill cost against use and show activation history (#605, #628)
- **Cli:** report skill token budgets and cross-location duplicates (#615, #616)
- **Community:** define the third-party member authoring contract (#154)
- **Llm:** add the multimodal provider interface and OpenAI implementation (#124)
- **Runtime:** load AGENTS.md / CLAUDE.md as per-repo agent instructions, refs #567
- **Skills:** activate through one tool, slash commands and structured blocks (#529, #530, #531, #535, #512)
- **Skills:** add compatibility, hidden and router to the frontmatter (#581, #516, #588)
- **Skills:** add metadata.version with semver validation (#579)
- **Skills:** add registry namespaces and .well-known catalogs (#593, #522)
- **Skills:** add the web-research skill from deepagents (#339)
- **Skills:** authorize script runs by activation and isolate untrusted skills (#536, #542, #543, #607)
- **Skills:** cache parsed skill metadata and bound the discovery scan (#525, #614, #617)
- **Skills:** cache successful script output behind an opt-in switch (#598)
- **Skills:** deduplicate activations, protect skill context and restore on resume (#532, #533, #618)
- **Skills:** detect outdated copies and roll back to a version (#570, #592, #591)
- **Skills:** enforce allowed-tools from SKILL.md at call time, refs #582
- **Skills:** format, filter and order the skill catalog per provider (#528, #556, #537, #538, #611, #512)
- **Skills:** gate skills on the model, tools and dependencies available here (#549, #551, #552, #553, #554, #555, #571)
- **Skills:** honour compaction-replay and keep nested invocation safe (#587), refs #532
- **Skills:** lint script interfaces and document the execution contract (#540, #547, #548)
- **Skills:** measure skill cost, health and activation health (#586, #597, #626, #627)
- **Skills:** parse conditions, priority, fallback and model-invocation opt-out (#537, #610, #611, #613)
- **Skills:** resolve user-scope skills through XDG data paths (#523)
- **Skills:** run bundled scripts with real runtimes, pinned one-offs and capped output (#539, #541, #544, #545, #546)
- **Skills:** validate license as SPDX and add the license command (#580), refs #588
- **Subagent:** delegate a skill to an isolated subagent context (#534, #612)
- **Trace:** persist every ReAct step and filter trajectories by skill or tool, refs #605
- **Verify:** fail on allowed-tools names agenthood does not know, refs #561
- **Workflows:** compose skills, conditions and parallel branches in chains (#609)
- **Workflows:** execute chains.yaml through WorkflowEngine, refs #609

### 🔹 BREAKING CHANGES

- **Skills:** enforce allowed-tools from SKILL.md at call time
- remove the no-op span API from Tracer

---

## v3.78.0: November 16, 2026

### 🐛 Bug Fixes

- **Core:** scope OpenCode catalog pricing to OpenCode providers (#1064), refs #1062

### ✨ Features

- **Llm:** derive OpenCode pricing and routing from the live model catalog (#1063), refs #1060

---

## v3.77.1: November 15, 2026

### 🐛 Bug Fixes

- **Llm:** restore the reviewer bot on gpt-5-nano via /v1/responses (#1056)
- **Llm:** surface incomplete responses and raise the output budget (#1059)

---

## v3.77.0: November 15, 2026

### ✨ Features

- **Members:** add host-registered custom members (#1051), refs #1040

---

## v3.76.1: November 15, 2026

### 🐛 Bug Fixes

- apply the repository audit findings (#1047)

---

## v3.76.0: November 15, 2026

### 🐛 Bug Fixes

- **Deps:** clear npm audit advisories blocking dependency PRs (#1042)

### ✨ Features

- **Skills:** rename members to drop 'the-' prefix for cross-tool compatibility (#583) (#1016)

---

## v3.75.0: October 8, 2026

### ✨ Features

- **Llm:** make the OpenCode Zen provider protocol-aware and add Jev System One (#1012), refs #589

---

## v3.74.0: October 8, 2026

### ✨ Features

- **Llm:** add OpenCode client session backend for agenthood run (#1009)

---

## v3.73.0: October 7, 2026

### ✨ Features

- **Vscode:** bump extension to v1.0.0 for Marketplace publish (#1007)

---

## v3.72.0: October 6, 2026

### ✨ Features

- **Orchestration:** agenthood-live autonomous orchestrator plugin (#1001)

---

## v3.71.1: September 30, 2026

### 🐛 Bug Fixes

- **Opencode:** support bare plugin specifier without killing host (#991), refs #990

---

## v3.71.0: September 28, 2026

### ✨ Features

- **Goals:** add goal command backed by GoalChain (#987)
- **Runtime:** arbitrate member runs through ConcurrencyQueue by origin (#986)
- **Trace:** persist one-step trajectory on run success and failure (#985)

---

## v3.70.2: September 28, 2026

### 🐛 Bug Fixes

- **Ci:** add sync-skills validation to prevent stale generated artifacts (#961)
- **Tests:** achieve full typecheck coverage for tests/ directory (#963)
- **Tests:** address remaining typecheck errors in test files (#963)
- **Tests:** address remaining typecheck errors with type assertions (#963)
- **Tests:** align 7 test files with current source API types (#963)
- **Tests:** fix shared helpers and cascade mocks for typecheck coverage (#963)
- **Tests:** resolve opencode-plugin ChildProcess type mismatches (#963)
- **Tests:** restore spy mocks and vitest import, clear typecheck gate (#976), refs #963
- **Tests:** revert opencode-plugin type casts to as any (#963)

---

## v3.70.1: September 27, 2026

### 🐛 Bug Fixes

- **Ci:** the publish job must clean release notes before tagging

---

## v3.70.0: September 27, 2026

### 🐛 Bug Fixes

- **Ci:** the bare-ref gate rejects cleanLine's own output (#971), refs #969, #663, #967
- **Herald:** clean generated release notes before gating and publishing (#969), refs #663, #968
- **Herald:** the release gate missed the linkified closing keyword (#968), refs #663, #967

### ✨ Features

- **Members:** add Jev-inspired confidence patterns to mediator and steward (#935)

---

## v3.69.0: September 27, 2026

### ✨ Features

- **Routing:** validate the confidence-gated cascade as a record (#958)
- **Skills:** budget the context window at skill activation (#966), refs #663

---

## v3.68.3: September 27, 2026

### 🐛 Bug Fixes

- **Dependabot:** stop the minor-patch group from swallowing 0.x majors, and land the four safe bumps (#948), refs #945, #946, #900, #947
- **Herald:** dedupe trailing ref pile in the changelog too (#956), refs #949, #948, #946, #900, #947, #945, #1, #953, #954
- **Herald:** release notes stop leaking issue refs, changelog stops claiming false closures (#951), refs #949, #948, #946, #900, #947, #945, #1, #950
- **Herald:** stop linkify artifacts corrupting release notes (#954), refs #951, #953, #950

---

## v3.68.2: September 26, 2026

### 🐛 Bug Fixes

- **Test:** raise the vitest timeout to fix the class, not the symptom (#934), refs #927, #914
- **Vscode-extension:** hold @types/vscode at the engines.vscode floor (#927), refs #914

---

## v3.68.1: September 26, 2026

### 🐛 Bug Fixes

- **Deps-dev:** bump vitest to 5 with the coverage provider and hoist nested mocks (#925), refs #920

---

## v3.68.0: September 26, 2026

### 🐛 Bug Fixes

- **Deps:** pin tree-sitter-go to 0.23.4 so npm ci resolves without ERESOLVE (#911), refs #910
- **Deps:** restore optional peers dropped from the lockfile by #916 (#924), refs #910

### ✨ Features

- v3.68 Convert & Trust: onboarding, fail-closed skill trust, cost observability (#913), refs #574, #619, #620, #578, #152, #151, #514, #515, #604, #606, #624, #625, #651, #465

---

## v3.67.0: September 21, 2026

### ✨ Features

- **Health:** probe providers with a real request (#905)
- **Llm:** configurable per-request timeout for provider calls (#903)
- **Memory:** add ttl option to short-term memory, prune residual signals on record (#906)
- **Safety:** enforce allowed-tools from SKILL.md frontmatter (#904)

---

## v3.66.0: September 20, 2026

### 🐛 Bug Fixes

- **Ci:** reviewer empty-tree range (#815) (#888)
- **Docs:** correct non-existent member references and tool vocabulary (#897), refs #790

### ✨ Features

- **Cli:** --json flag with pino structured logging (#647) (#892), refs #646
- **Cli:** add shared CLI error formatter with consistent exit codes (#891), refs #646
- **Create:** scaffold new skills from a template (#879), refs #602
- **Diff:** show drift between installed members and lockfile (#876), refs #664
- **Eject:** sweep lockfiles alongside artifacts (#874), refs #650
- **Init:** add --ci for non-interactive setup with --runtime and --members (#882), refs #673, #761
- **Init:** add --target flag for cross-client compatibility (#662) (#895)
- **Init:** create .agents/skills/ as primary cross-client location (#654) (#894)
- **Init:** prompt before overwriting an existing setup (#873), refs #643
- **List:** show token counts and context budget (#875), refs #657
- **Remove:** clean uninstall with lock pruning (#877), refs #590
- **Run:** add --sandbox flag with strict local profile (#880), refs #665
- **Sandbox:** add Docker container isolation detection (#884) (#896)
- **Skills:** discover skills in bare skills/ directory (#642) (#893)
- **Upgrade:** self-upgrade agenthood with config backup (#881), refs #667

---

## v3.65.2: September 18, 2026

### 🐛 Bug Fixes

- **Llm:** wrap tools in OpenAI function shape for chat-completions providers (#860)

---

## v3.65.1: September 17, 2026

### 🐛 Bug Fixes

- **Ci:** poll npm registry instead of fixed sleep in release verify (#857), refs #856

---

## v3.65.0: September 17, 2026

### 🐛 Bug Fixes

- **Ci:** gate ritual matrix entries in a step instead of job if (#855), refs #854

### ✨ Features

- **Eval:** cross-provider comparison with repeatable --provider flags (#849)

---

## v3.64.3: September 17, 2026

### 🐛 Bug Fixes

- **Ci:** cross-check blocking verdicts against listed findings (#851)

---

## v3.64.2: September 17, 2026

### 🐛 Bug Fixes

- **Llm:** runtime stream guard and structured provider logging (#847), refs #323, #322

---

## v3.64.1: September 17, 2026

### 🐛 Bug Fixes

- **Skills:** harden agenthood install against SSRF and path traversal (#843), refs #833, #842

---

## v3.64.0: September 16, 2026

### ✨ Features

- **Skills:** include packaged tool skills in runtime catalog (#833), refs #832

---

## v3.63.3: September 12, 2026

### 🐛 Bug Fixes

- **Verify:** narrow placeholder scan to marker form and skip code spans (#830), refs #816, #753

---

## v3.63.2: September 12, 2026

### 🐛 Bug Fixes

- **Scripts:** drop removed marked options for v15/v18 compat (#824)

---

## v3.63.1: September 9, 2026

### 🐛 Bug Fixes

- **Release:** route herald compute through a file, keep stdout json-only
- **Release:** untrack the herald notes artifact, keep the changelog-derived view

---

## v3.63.0: September 9, 2026

### 🐛 Bug Fixes

- **Cost:** add missing afterEach import and update docs
- **Cost:** remove unused vars, fix require(), simplify tests
- **Release:** keep semantic-release peer and install before pending check
- **Vitest:** exclude cost command from coverage gate

### ✨ Features

- **Cli:** add cost command with per-provider/per-member breakdown (#676)
- **Cli:** add doctor command for comprehensive diagnostics
- **Cli:** add rotate-key command for API key rotation with hot-reload (#678) (#784)
- **Rituals:** implement ritual command and scheduled rituals workflow (#794)
- **Skills:** add integrity verification to SkillDiscovery on load (#658) (#785)
- **Verify:** add --conflicts flag for overlapping skill-description detection

---

## v3.62.0: September 9, 2026

### 🐛 Bug Fixes

- **Deps:** bump js-yaml 4.3.1 → 4.3.2 in vscode-extension (#781)

### ✨ Features

- **Evals:** add description optimization command (#584) (#779)

---

## v3.61.0: September 9, 2026

### ✨ Features

- **Evals:** add blind A/B comparison with significance testing (#778), refs #558
- **Members:** validate skill output against declared format pattern (#774), refs #594

---

## v3.60.0: September 8, 2026

### ✨ Features

- **Evals:** add skill regression testing with iteration tracking and convergence detection (#775), refs #562

---

## v3.59.2: September 8, 2026

### 🐛 Bug Fixes

- **Packaging:** export dist/checkpoint/RunCheckpoint.js for host CheckpointStore use (#772), refs #771

---

## v3.59.1: September 8, 2026

### 🐛 Bug Fixes

- **Runtime:** resume restores loop state and answers the pending ask_human call (#768), refs #767

---

## v3.59.0: September 8, 2026

### ✨ Features

- **Runtime:** accept an injectable CheckpointStore for host-managed persistence (#766), refs #764

---

## v3.57.0: September 8, 2026

### ✨ Features

- **Evals:** add assertion-based output grading to the eval harness (#763), refs #559

---

## v3.56.6: September 7, 2026

### 🐛 Bug Fixes

- **Ci:** tolerate whitespace before the decision marker's --> (#757), refs #755, #756

---

## v3.56.5: September 7, 2026

### 🐛 Bug Fixes

- **Llm:** import chain providers concurrently to stop cold-start timeouts (#754), refs #465

---

## v3.56.4: September 7, 2026

### 🐛 Bug Fixes

- **Verify:** unify member-path resolution and add a lockfile CI integrity gate (#752), refs #740

---

## v3.56.3: September 7, 2026

### 🐛 Bug Fixes

- **React-loop:** emit tool.approval instead of a duplicate tool.called (#751), refs #748

---

## v3.56.2: September 7, 2026

### 🐛 Bug Fixes

- **Skills:** strip UTF-8 BOM so frontmatter parses on Windows-authored files (#750), refs #563

---

## v3.56.1: September 7, 2026

### 🐛 Bug Fixes

- **Exports:** re-expose ./dist/llm and ./dist/core for programmatic consumers (#749), refs #637, #739

---

## v3.56.0: September 7, 2026

### ✨ Features

- **Skill:** validate SKILL.md against the agentskills.io spec (#746), refs #634

---

## v3.55.7: September 7, 2026

### 🐛 Bug Fixes

- **Skill:** converge lockfile regeneration and make --update-lock actually work (#745), refs #635

---

## v3.55.6: September 7, 2026

### 🐛 Bug Fixes

- **Core:** graceful SIGINT shutdown for long-running agent sessions (#744), refs #633

---

## v3.55.5: September 7, 2026

### 🐛 Bug Fixes

- **Security:** delimit untrusted task and tool output against prompt injection (#743), refs #632

---

## v3.55.4: September 7, 2026

### 🐛 Bug Fixes

- **Security:** broaden SafetyGuard catastrophic command patterns (#742), refs #637

---

## v3.55.3: September 7, 2026

### 🐛 Bug Fixes

- **Llm:** redact secrets from outbound provider requests (#741), refs #631

---

## v3.55.2: September 7, 2026

### 🐛 Bug Fixes

- send x-opencode-session header for all OpenCode requests (#738)

---

## v3.55.1: September 7, 2026

### 🐛 Bug Fixes

- add x-opencode-session header for OpenCode Go tier (#736)

---

## v3.55.0: September 7, 2026

### ✨ Features

- **Registry:** add SkillRegistryClient, search, and upgrade commands (#729)

---

## v3.54.0: September 7, 2026

### ✨ Features

- **Provisioning:** add RemoteSkillSource for URL/git fetching with caching (#728)
- **Trajectory:** add TrajectoryStore and trace visualize/diff subcommands (#727)

---

## v3.53.0: September 7, 2026

### ✨ Features

- **Interactive:** add --interactive flag for human-in-the-loop confirmation (#726)

---

## v3.52.0: September 7, 2026

### ✨ Features

- **Logs:** add --tail and --follow flags to log command (#725)

---

## v3.51.0: September 7, 2026

### ✨ Features

- **Cli:** add agenthood completion command for bash/zsh/fish (#724)

---

## v3.50.0: September 7, 2026

### ✨ Features

- **Debug:** add --debug flag for LLM request/response logging (#723)

---

## v3.49.0: September 5, 2026

### ✨ Features

- **Checkpoint:** add run checkpoint persistence and --resume flag (#722)

---

## v3.48.0: September 5, 2026

### 🐛 Bug Fixes

- **Install:** use execFileSync to prevent shell injection

### ✨ Features

- **Cli:** add publish command and --dry-run for install

---

## v3.47.0: September 5, 2026

### 🐛 Bug Fixes

- **Mcp:** extract handlers, pin dep, update docs

### ✨ Features

- **Mcp:** add MCP server to expose skills as tools

---

## v3.46.0: September 5, 2026

### ✨ Features

- **Cli:** add install command for skills from URLs and git repos
- **Skills:** add quality tiers (official, community, experimental) with visual indicators

---

## v3.45.0: September 5, 2026

### ✨ Features

- **Config:** switch default model from deepseek-v4-flash to mimo-v2.5 (#686)

---

## v3.44.0: September 5, 2026

### ✨ Features

- **Ci:** dedupe analysis comments and post inline review findings (#684)

---

## v3.43.0: September 5, 2026

### ✨ Features

- **Plugin:** add official opencode plugin entry with member-run tool (#629)

---

## v3.42.0: September 4, 2026

### ✨ Features

- **Logging:** add structured log API and agenthood log command on trace store (#507)

---

## v3.41.1: September 4, 2026

### 🐛 Bug Fixes

- **Security:** surface absent-lockfile and missing-skill integrity states (#506)

---

## v3.41.0: September 3, 2026

### ✨ Features

- **Hitl:** ask_human park primitive with test stub provider (#502)

---

## v3.40.0: September 3, 2026

### ✨ Features

- **Hitl:** add ask_human park primitive for park-and-resume hosts (#501), refs #496

---

## v3.39.2: September 1, 2026

### 🐛 Bug Fixes

- **Llm:** harden provider failover priority, per-entry keys and cheap retry

---

## v3.39.1: August 30, 2026

### 🐛 Bug Fixes

- **Agenthood:** correct agent count 19 -> 20 in package description

---

## v3.39.0: August 30, 2026

### 🐛 Bug Fixes

- **Llm:** remove unused name parameter in stream callback
- **Llm:** use announce() in complete() for consistent logging

### ✨ Features

- **Runtime:** add RunEventBus tests and enrich reasoning telemetry, refs #474

---

## v3.38.1: August 30, 2026

### 🐛 Bug Fixes

- **Audit:** fail-closed tool gating, testable filter, and doc reconciliation
- **Audit:** harden audit filter against array and bad vulnerabilities shape
- **Ci:** exempt npm ecosystem tools from dependency audit
- **Ci:** fail closed on empty-node advisories in audit gate
- **Ci:** restore mixed-node advisory reporting in audit gate
- **Members:** address auditor and reviewer findings on member tool gating
- **Members:** prevent LLM from echoing SKILL.md content in responses, refs #473
- **Review:** address reviewer warnings on 6906423
- **Review:** sync institutional-knowledge steps 2/4 with oracle and harden audit filter

---

## v3.38.0: August 21, 2026

### 🐛 Bug Fixes

- **Ci:** remove stray Githubfx gitlink that broke CI checkout (#483)

### ✨ Features

- **Members:** reframe steward load routing and add mediator (#482), refs #474

---

## v3.37.1: August 21, 2026

### 🐛 Bug Fixes

- **Core:** clean up MemberAgent delegation smell and sanitize mailman (#469)

---

## v3.37.0: August 20, 2026

### ✨ Features

- **Skills:** add conversational style section to all Society members (#463)

---

## v3.36.0: August 20, 2026

### 🐛 Bug Fixes

- **Core:** require distinct markers before propagation fires
- **Security:** complete runtime split, flatten delegation nesting, and escape user_query boundary

### ✨ Features

- **Agents:** add mind virus immunity warning to system prompts
- **Core:** add injection-time SKILL.md integrity check
- **Core:** add viral-persona and propagation anomaly signals
- **Security:** complete mind virus defense: corrupt lockfile handling, marker clamp, redaction default, and test coverage for 461 fixes
- **Tools:** forbid message propagation in delegated tasks

---

## v3.35.1: August 19, 2026

### 🐛 Bug Fixes

- **Milestones:** leave CHANGELOG.md and release notes to semantic-release

---

## v3.35.0: August 16, 2026

### ✨ Features

- **Skills:** merge Copilot review, readme, api-doc, and unit-test patterns into existing members (#449)
- **Skills:** port bug-fix-teammate, cleanup-specialist, pull-request-assistant from Copilot library (#447)
- **Skills:** port concept-explainer, issue-manager, onboarding-plan from Copilot library (#445)
- **Skills:** port implementation-planner, debugging-tutor, accessibility-auditor from Copilot library (#446)
- **Skills:** port remember skill from deepagents (#448)

---

## v3.34.1: August 16, 2026

### 🐛 Bug Fixes

- resolve auditor follow-up warnings for scripts and delegation (#442)

---

## v3.34.0: August 16, 2026

### 🐛 Bug Fixes

- **Agents:** align docs with memory.write scoping, unify constructors, delegate exit to CLI
- **Agents:** align member tool grants with permission docs and close delegation boundaries
- **Agents:** apply review findings on trust boundaries and redaction
- **Agents:** close user_query injection, raise decision id entropy, align DeveloperAgent style
- **Agents:** delimit retrieved and project context as untrusted data
- **Agents:** escape retrieved context, redact traces by default, fail gate on ambiguous verdicts
- **Agents:** fail redaction closed, trim advertised tools, and delegate run errors to the CLI
- **Agents:** forward residualMemory through agent option bags
- **Agents:** restore user_query directive and close remaining trust-boundary escapes
- **Agents:** restrict delegation to read-only roles
- **Agents:** share redaction helpers, label prompt boundaries, and flatten the review gate
- **Agents:** share user_query wrapping, opt-in delegation, and redact sentry payloads
- **Ci:** harden decision gate and test-changed script against review findings
- **Members:** fail closed on empty tools and gate delegation for restricted members
- **Reasoning:** bound ReActLoop iterations with a maxSteps guard
- **Scripts:** escape academy site title
- **Scripts:** guard flag-like test paths and signal-death exits

### ✨ Features

- **Observability:** keep background-failure console visibility without a DSN

---

## v3.33.1: August 15, 2026

### 🐛 Bug Fixes

- **Agents:** restore Oracle model attribution on failures after runWithExecutor refactor (#436), refs #435

---

## v3.33.0: August 14, 2026

### 🐛 Bug Fixes

- **Agents:** emit trace envelope from OracleAgent.run
- **Commands:** match persisted pattern prefixes in status --learner
- **Observability:** correct health tracer probe and add config-dependent checks
- **Observability:** redact decision and provenance payloads and align envelope hashing

### ✨ Features

- **Cli:** add replay evaluation mode to eval command
- **Cli:** surface anomaly alerts in status --alerts
- **Config:** scaffold observability block in init config and make trace path configurable
- **Core:** accumulate tool-level LLM usage into trace token counts
- **Evals:** add EmbeddingIndex with ANN similarity search and upsert persistence, refs #313
- **Evals:** add versioned re-index migration for legacy zero-vector patterns
- **Evals:** query embedding index before hash fallback in EpisodeLearner
- **Observability:** allow source override through ExecutionContext
- **Observability:** wire AnomalyDetector into trace flush with alert persistence
- **Runtime:** inject EpisodeLearner with EmbeddingIndex into agent construction

---

## v3.32.0: August 14, 2026

### ✨ Features

- **Observability:** add optional sentry error reporting, refs #319
- **Observability:** expose episode learner learning status, refs #303

---

## v3.31.0: August 14, 2026

### ✨ Features

- **Observability:** add health check command and API, refs #321

---

## v3.30.0: August 14, 2026

### ✨ Features

- **Observability:** stamp traces with eval baseline quality, refs #306

---

## v3.29.0: August 14, 2026

### ✨ Features

- **Observability:** add anomaly detection for cost and quality, refs #306
- **Observability:** add trace retention and export policy, refs #307

---

## v3.28.0: August 14, 2026

### ✨ Features

- **Observability:** add redaction filter for trace payloads, refs #305

---

## v3.27.0: August 14, 2026

### ✨ Features

- **Evals:** add replay evaluator for behavior drift, refs #314

---

## v3.26.0: August 14, 2026

### ✨ Features

- **Cli:** add eval command with baseline regression gating, refs #298

---

## v3.25.0: August 14, 2026

### ✨ Features

- **Evals:** add baseline comparison for eval reports, refs #311

---

## v3.24.0: August 14, 2026

### ✨ Features

- **Evals:** add eval runner with llm-as-judge scoring, refs #310

---

## v3.23.0: August 14, 2026

### 🐛 Bug Fixes

- **Observability:** address review findings on trace pipeline

### ✨ Features

- **Core:** add OpenCode Go model pricing to cost estimator
- **Metrics:** per-member cost and quality summaries, refs #300

---

## v3.22.0: August 14, 2026

### ✨ Features

- **Cli:** add trace command: npx agenthood trace, refs #302

---

## v3.21.0: August 14, 2026

### ✨ Features

- **Observability:** add workflow and session correlation IDs, refs #301

---

## v3.20.0: August 14, 2026

### ✨ Features

- **Observability:** persist traces to a queryable store, refs #299

---

## v3.19.0: August 14, 2026

### ✨ Features

- **Evals:** define eval suite format with Ajv validation, refs #293

---

## v3.18.0: August 14, 2026

### ✨ Features

- **Core:** implement TokenCounter and CostEstimator, refs #296, #297

---

## v3.17.0: August 14, 2026

### 🐛 Bug Fixes

- **Deps:** bump nanoid to 3.3.18 to clear auditor gate

### ✨ Features

- **Observability:** emit trace envelope and in-memory ring-buffer tracer, refs #292, #295

---

## v3.16.0: August 12, 2026

### 🐛 Bug Fixes

- **Ci:** harden doorman gate, extract audit check, and dedupe workflow boilerplate
- **Ci:** run setup-env composite after checkout in pr.yml

### ✨ Features

- **Ci:** enforce PR descriptions link to an issue via doorman gate

---

## v3.15.0: August 12, 2026

### 🐛 Bug Fixes

- **Ci:** drop flag-terminator in pr comment helper, reject reflog refnames
- **Ci:** indent heredoc comment bodies to keep workflow YAML valid
- **Ci:** make new check scripts executable, document heredoc safety
- **Ci:** remove empty expression literal from workflow comment
- **Cli:** allowlist --provider values, drop unused go import
- **Cli:** component-level lock refname rule, case-insensitive per check-ref-format
- **Cli:** execFileSync for all pr-sync git/gh calls
- **Cli:** neutral skills-dir module, strict config parse, init failure exit
- **Cli:** refname validation mirrors git check-ref-format
- **Cli:** sanitize pr-sync marker shas and private temp files
- **Cli:** strict --pr parsing, untrusted prompt marker, sanitized key echo, diff-failure gate
- **Cli:** validate lockfile keys and use execFileSync in rollback
- **Init:** eject removes only member subdirs, never foreign skills
- **Llm:** friendly ollama connect errors and permanent 400 classification
- **Llm:** groq fails fast on missing key, validate chain primary, setup key guidance
- **Llm:** strip sampling extras for opencode-go to avoid upstream 400
- **Verify:** run lane checks before lockfile write; harden CI scripts per review

### ✨ Features

- **Init:** dry-run flag and agenthood-aware eject of skills dirs
- **Verify:** real lane-overlap checks for --strict

---

## v3.14.2: August 12, 2026

### 🐛 Bug Fixes

- **Ci:** severity-filter audit gate, three-dot diffs, revert pass-through, pin vsce

---

## v3.14.1: August 12, 2026

### 🐛 Bug Fixes

- **Ci:** anchor herald verdict updates to bot marker
- **Ci:** drop eval from herald summary, add issues permission, escape names
- **Ci:** grant actions read, dedupe herald concurrency, add script tests
- **Ci:** herald checkout step, full markdown escaping, scoped trials, multi-PR
- **Ci:** restore herald summary via inline github-script input

---

## v3.14.0: August 12, 2026

### 🐛 Bug Fixes

- **Ci:** exempt nested lockfiles from size limits, survive SIGPIPE in diff caps
- **Ci:** reuse agent-analysis action and harden verdict parsing
- **Hooks:** deduplicate doorman banner, POSIX-safe checks, lock vs extension deps
- **Hooks:** support breaking changes and revert commits, make pre-push advisory

### ✨ Features

- **Agents:** record decision and provenance per member run
- **Memory:** add causal chains and provenance store for member decisions
- **Memory:** add precedent search and society graph snapshots

---

## v3.13.6: August 8, 2026

### 🐛 Bug Fixes

- **Packaging:** ship scripts/ so postinstall resolves (#392)

---

## v3.13.5: August 8, 2026

### 🐛 Bug Fixes

- **Rag:** cache a tree-sitter parser per language (#390)

---

## v3.13.4: August 8, 2026

### 🐛 Bug Fixes

- **Ci:** enforce audit, declare commitlint, add build gate (#386)

---

## v3.13.3: August 7, 2026

### 🐛 Bug Fixes

- **Lint:** resolve lint errors and add ci gates
- **Llm:** clamp retry-after to 300 seconds
- **Llm:** guard NaN retry-after header in rate limit errors

---

## v3.13.2: August 6, 2026

### 🐛 Bug Fixes

- **Ci:** byte-truncate review diff to stay within argument limits
- **Ci:** guard member dir glob in librarian check
- **Ci:** ignore lifecycle scripts in agent analysis install
- **Ci:** mark truncated diffs in review prompt
- **Ci:** require RANGE env in agent analysis script
- **Ci:** review first push of a branch against empty tree
- **Ci:** truncate review diff at line boundaries

---

## v3.13.1: August 6, 2026

### 🐛 Bug Fixes

- **Ci:** fail agent analysis on missing or malformed decision block
- **Ci:** isolate agent analysis temp files per run

---

## v3.13.0: August 5, 2026

### 🐛 Bug Fixes

- **Ci:** always build before agent analysis runs
- **Docs:** point member skill references to skills canonical home
- **Docs:** update member counts and skill links after canonicalization
- **Marketplace:** add new members to agenthood-all bundle and update counts
- **Marketplace:** align copy with 19 members
- **Members:** satisfy sentinel and librarian checks for builder
- **Runtime:** route skill file changes to oracle and sentinel triggers
- **Runtime:** watch skills dir for operator drift and test sentinel pattern

### ✨ Features

- **Members:** add builder member
- **Members:** bring builder to full society standards
- **Runtime:** add builder to member triggers

---

## v3.12.0: July 9, 2026

### 🐛 Bug Fixes

- **Pr:** address reviewer and warden findings on PR #371

### ✨ Features

- **Llm:** add OpenRouter provider

---

## v3.11.1: July 9, 2026

### 🐛 Bug Fixes

- **Ci:** point member structure checks at canonical skills/ source, refs #366
- **Members:** make skills/ the single source of truth for member SKILL.md, refs #366
- **Members:** make tool tier construction order-independent
- **Project:** scope supersedes regex to its section
- **Security:** replace execSync postinstall eval and drop esbuild allowScripts

---

## v3.11.0: July 7, 2026

### 🐛 Bug Fixes

- **Cli:** add missing run command to COMMANDS map
- **Cli:** fix flag parsing and status member count, refs #367
- **Status:** remove readMetrics duplication, restore MetricsCollector with centralized usage

### ✨ Features

- **Commands:** add adapter for MetricsCollector to isolate infrastructure dependency

---

## v3.10.0: July 7, 2026

### ✨ Features

- add The Mailman: 17th Society member for delivery and cross-posting
- **Init:** strip junk files from init (#360)

---

## v3.9.1: July 6, 2026

### 🐛 Bug Fixes

- **Security:** sanitize error logging and pin dep versions

---

## v3.9.0: July 4, 2026

### ✨ Features

- fix vector store crash, seed during init, add semantic pattern matcher, refs #354, #312

---

## v3.8.2: July 4, 2026

### 🐛 Bug Fixes

- add root commitlint.config.ts for repo CI
- **Init:** resolve 11 failing health checks by correcting source paths and workflow, refs #14
- pin commitlint versions, tighten CI perms, split check, extract stripConfig
- **Struct:** sort workflow entries alphabetically in STRUCTURE.md

---

## v3.8.1: July 4, 2026

### 🐛 Bug Fixes

- **Groq:** add error mapping, shared stream utils, and OpenAIProvider validation
- **Groq:** resolve all Auditor, Warden, and Reviewer findings in GroqProvider, refs #324
- **Providers:** restore custom tool call handling in shared parseToolCall, refs #350

---

## v3.8.0: July 3, 2026

### 🐛 Bug Fixes

- **Ci:** track .agenthood/config.json for CI agent analysis

### ✨ Features

- **Skills:** add 16 platform integration skills (CLI-focused), refs #348

---

## v3.7.0: July 2, 2026

### 🐛 Bug Fixes

- **Ci:** update Sentinel to warn on clear-named skills, remove bridge directories
- **Skills:** add bridge docs/members/ dirs for clear-named skills

### ✨ Features

- **Skills:** add clear-named skill mirrors and shared reference checklists, refs #346

---

## v3.6.0: July 1, 2026

### 🐛 Bug Fixes

- **Core:** address Warden findings: extract memberLore, refactor run.ts, deduplicate constants, add injection guards
- **Core:** address Warden findings round 3: indentation, dead code, boolean naming, nesting, unused dep
- **Core:** address Warden/Auditor/Reviewer findings round 2

### ✨ Features

- **Core:** rename src/skills to src/tools, add skill discovery infrastructure

---

## v3.5.3: July 1, 2026

### 🐛 Bug Fixes

- **Groq:** update default model from decommissioned llama-3.1-70b to llama-3.3-70b-versatile
- **Groq:** update test expectation to match default model llama-3.3-70b-versatile

---

## v3.5.2: June 29, 2026

### 🐛 Bug Fixes

- **Ollama:** read baseUrl from config before falling back to env

---

## v3.5.1: June 29, 2026

### 🐛 Bug Fixes

- align 3 remaining stale doc references
- update all project-wide references after moving doc dirs to docs/

---

## v3.5.0: June 28, 2026

### 🐛 Bug Fixes

- **Ci:** add explicit return 0 in decision function and guard call
- **Ci:** add explicit return 0 in else branch for consistency
- **Ci:** add explicit return 0 to check_agenthood_decision
- **Ci:** address auditor findings: test-runner flag injection, npm ci, npm audit, temp paths
- **Ci:** address auditor high and medium findings
- **Ci:** address review findings: setup-node in action, smart tester, extract scripts, pin tools
- **Ci:** address reviewer and warden findings
- **Ci:** address warden stale-comment quoting, temp_dir casing, revert vscode npm ci
- **Ci:** align blocking detection in reviewer.yml with line-start grep pattern
- **Ci:** anchor blocking regex, ignore-scripts, extract helpers
- **Ci:** anchor blocking=true grep to require closing -->
- **Ci:** change AGENTHOOD_DECISION format to avoid false-positive true|false
- **Ci:** export OPENCODE_API_KEY, add setup-node cache, smart test selection
- **Ci:** fail workflows on blocking findings, restore api-key, fix registry paths, add execute permission
- **Ci:** install commitlint packages locally for config resolution
- **Ci:** match [blocking] in summary table cells not line start for reviewer
- **Ci:** narrow stale-comment matching, remove awk guard
- **Ci:** prevent set -e from killing script on CLI failure
- **Ci:** resolve commitlint tsx resolution and librarian false-positive
- **Ci:** resolve TASK unbound variable from subshell scoping and commitlint tsx resolution
- **Ci:** restrict blocking check to table rows only
- **Ci:** revert stale_previous_comment --arg in jq filter, add pipefail guard
- **Ci:** tighten blocking detection to line-start grep, bump header-max-length to 150
- **Ci:** use AGENTHOOD_DECISION for stale comment matching

### ✨ Features

- **Ci:** mark previous agent PR comments as outdated instead of deleting
- **Ci:** use structured decision block from LLM for blocking detection

---

## v3.4.0: June 28, 2026

### 🐛 Bug Fixes

- **Evals:** import ExecutionContext from correct module
- **Evals:** import ExecutionContext from correct module in tests

### ✨ Features

- **Evals:** implement EpisodeLearner: update LongTermMemory and ResidualMemory from eval scores, refs #119

---

## v3.3.0: June 28, 2026

### 🐛 Bug Fixes

- correct vitest JSON field names (num prefix), remove duplicate detect block in run.ts

### ✨ Features

- **Core:** implement metrics collector, status --watch/--json/--drift, quality gates drift detection and config

---

## v3.2.0: June 28, 2026

### 🐛 Bug Fixes

- address all review findings across 7 phase branches
- remove hardcoded member count from steward readme (maintenance trap)
- steward pre-load count should be 15 (16 members - 1 for steward itself)
- sync skills/ directory with members/ for ci compliance
- use 16 not 15 for steward pre-load count (matches registry)

### ✨ Features

- **Phase:** phase 0 - decision log, postmortem, auto-discover, refs #279, #280, #114
- **Phase:** phase 1 - protocol interfaces and workflow engine, refs #116
- **Phase:** phase 2 - workflow checkpoint and goal chain, refs #117, #118
- **Phase:** phase 3 - oracle, strategist, and operator agents, refs #113, #277, #278
- **Phase:** phase 4 - verify, rollback, and status commands, refs #275, #276, #281
- **Phase:** phase 5 - diff impact analyzer and quality gates, refs #115, #282
- **Phase:** phase 6 - review-pr workflow end-to-end

---

## v3.1.0: June 27, 2026

### 🐛 Bug Fixes

- **Docs:** address Reviewer findings on init check count and LanceDBStore API example, refs #286
- **Docs:** correct check count to 21 and fix insert->add API example, refs #286
- **Docs:** fix mentioned shipped version
- **Init,check:** align init ceremony with health check expectations, refs #286
- **Skills:** add output format section to reviewer SKILL.md for consistent rendering, refs #286
- sync skills/reviewer/SKILL.md with members/ changes, refs #286
- **Reviewer:** address review findings on output format and README, refs #286
- **Reviewer:** flatten heading hierarchy and add intra-section spacing example, refs #286
- **Reviewer:** use [SEVERITY] placeholder and move meta-instruction outside template, refs #286

### ✨ Features

- load .env file automatically via dotenv, refs #286

---

## v3.0.0: June 26, 2026

### 🐛 Bug Fixes

- address PR review feedback and update docs
- **Ci:** add GITHUB_TOKEN to Run Reviewer step
- **Ci:** address reviewer feedback on gh pr view error handling
- **Ci:** convert skills/ symlinks to regular files
- **Ci:** ensure all gh commands have GITHUB_TOKEN auth
- **Ci:** fix YAML indentation in sentinel, auditor, warden workflows
- **Ci:** install gitleaks binary before pre-check step
- **Ci:** remove noisy gitleaks pre-check step
- **Ci:** update sentinel to check file content instead of symlinks, refs #285
- **Cli:** wire detect flag through CLI parser
- implement all review findings from architect and reviewer
- **Security:** address all Auditor findings from PR #285

### 📝 Documentation

- **Governance:** create member RACI map and release policy, refs #283

### ✨ Features

- **Ci:** make API usage smart and economic
- **Llm:** add OpenCode Go provider
- **Llm:** add OpenCode Zen provider
- **Llm:** fix OpenCode provider for DeepSeek tool format compatibility, refs #285
- **Orchestration:** implement MemberOrchestrator detection, refs #201
- **Rag:** implement AgenticRAG with RetrievalDecisionSkill, refs #108
- **Rag:** implement HierarchicalChunkStrategy with parent-child chunking, refs #109

### 🔹 BREAKING CHANGES

- **Governance:** announcements, deprecation policy, compliance

---

## v2.5.1: June 26, 2026

### 🐛 Bug Fixes

- **Memory:** align ProjectMemoryImpl return types with ProjectMemory interface, refs #269

---

## v2.5.0: June 26, 2026

### 🐛 Bug Fixes

- **Deps:** pin tree-sitter-go and tree-sitter-python to v0.23.x to resolve peer dependency conflict, refs #269

### ✨ Features

- **Memory:** implement PersonalisationStore for per-project agent adaptation, refs #112
- **Memory:** implement ShortTerm, LongTerm, Episodic, and Project memory tiers, refs #262
- **Rag:** implement baseline RAG pipeline: ChunkStrategy, Indexer, Retriever, refs #263
- **Rag:** implement SocietyIndexer for members, ADRs, and conventions, refs #107
- **Rag:** implement TreeSitterParser for AST-based code structure extraction, refs #106

---

## v2.4.0: June 26, 2026

### 🐛 Bug Fixes

- address reviewer findings and update Phase 0 docs, refs #268
- ignore entire .agenthood/ directory except config.example.json, refs #110
- **Llm:** extract and granularize api key validation, refs #203

### ✨ Features

- **Core:** move schema validator to core and harden error messages, refs #205
- **Memory:** implement LanceDB vector store with IVectorStore interface, refs #261
- **Memory:** implement memory governance with IMemoryStore and InMemoryStore, refs #111
- **Memory:** implement ResidualMemory: decay-weighted trace signals, refs #110
- **Rag:** implement KnowledgeGraphStore for relationship-aware retrieval, refs #105
- **Reasoning:** add infinite loop detection to reactloop, refs #206

---

## v2.3.1: June 25, 2026

### 🐛 Bug Fixes

- **Workflows:** correct yaml indentation in member attribution comments (#260)

---

## v2.3.0: June 25, 2026

### 🐛 Bug Fixes

- **Academy:** compute relative link from non-index pages at correct depth, refs #243
- **Failover:** add embed model downgrade, 3-attempt backoff, JSDoc, align with spec
- **Failover:** trip permanent errors immediately, add model downgrade to stream()

### ✨ Features

- **Cli:** add provider selection logging, runtime guide, and failover integration tests, refs #207
- **Cli:** wire provider failover config into CLI and LLMRouter
- **Provider:** implement model downgrade and circuit breaker config, refs #217

---

## v2.2.0: June 23, 2026

### 🐛 Bug Fixes

- **Academy:** compute relative links from file dir instead of docs root

### ✨ Features

- **Academy:** replace MkDocs with Node.js build and deploy to GitHub Pages

---

## v2.1.0: June 23, 2026

### 🐛 Bug Fixes

- **Ci:** add npm ci step to gh-pages workflow before building
- **Config:** update stale commitlint.config.cjs references to .ts, refs #237
- **Llm:** make provider SDK imports lazy, lower engines.node to 22.14.0

### ✨ Features

- **Academy:** replace MkDocs with Node.js build and deploy to GitHub Pages

---

## v2.0.0: June 21, 2026

### 🐛 Bug Fixes

- **Agents:** add missing contextCompressor property declaration
- **Ci:** add build step before pr-sync in The Manuscript workflow
- **Ci:** fail gracefully on push events and split workflow triggers
- **Ci:** use node dist/cli.js instead of npx to avoid permission denied
- **Pr-sync:** use PR head SHA and preserve existing PR body
- **Providers:** handle missing GROQ_API_KEY in GroqProvider constructor
- remove dead ContextCompressor import that breaks build
- remove duplicated docs
- **Tests:** correct Artifact interface usage and add JSON.parse error handling
- **Test:** update commitlint test to import .ts config directly
- **Vscode-extension:** move test config to src/ for 100% typescript compilation

### 🔹 chore

- **Release:** mark v2.0.0 breaking changes

### ✨ Features

- add GroqProvider tests, schema validation, and runtime documentation
- **Agent:** implement ArchitectAgent, ReviewerAgent, QAAgent runtime classes
- **Commands:** add pr-sync command, PrSyncSkill, and The Manuscript workflow
- **Core:** add concurrency queue and safety guard
- **Core:** add RiskManager, SkillRegistry discovery, dynamic routing, and README rewrite, refs #103, #162, #102
- **Core:** implement ContextCompressor with token-aware memory summarization, refs #104
- **Core:** security hardening: Ajv, API key validation, symlink checks
- **Llm:** add Anthropic prompt caching with cache control breakpoint
- **Llm:** implement ProviderFailover for resilience (#161)
- **Llm:** provider failover with circuit breaker and per-member preferences
- **Members:** wire all 14 society members to agenthood run
- **Reasoning:** implement ContextCompressor for token management (#104)
- **Release:** generate user-friendly release notes via @semantic-release/exec
- **Runtime:** release v2.0.0: TypeScript runtime with autonomous agent execution, refs #202
- ship M4 foundation - TypeScript runtime with providers, agents, skills, and CLI
- **Skills:** export and register SubagentTaskSkill with delegate_task name, refs #3, #8, #9
- **Skills:** implement SubagentTaskSkill for agent delegation (#199)
- **Skills:** replace stub skills with real LLM and filesystem implementations
- **Workflow:** replace commit listing with LLM code review by The Reviewer

### 🔹 BREAKING CHANGES

- **Release:** The Manuscript PR body sync is replaced by The Reviewer commit review. The Python runtime and runtime/ directory are removed. The Society now runs exclusively on the TypeScript runtime with Groq as the default provider.

---

## v1.10.0: June 20, 2026

### ✨ Features

- **Skills:** add skills/ symlinks for all 14 members and Sentinel validation, refs #234

---

## v1.9.1: June 20, 2026

### 🐛 Bug Fixes

- **Academy:** remove source CNAME to prevent gh-pages redirect loop

---

## v1.9.0: June 20, 2026

### 🐛 Bug Fixes

- **Distribution:** add owner email and align version with repo release v1.8.4
- **Dot-folders:** audit and repair githooks, devcontainer, gitignore, and stale dirs

### ✨ Features

- **Distribution:** add .claude-plugin marketplace.json for Claude Code plugin discovery, refs #224
- **Workflows:** add Herald CI summary workflow that posts PR verdict comment

---

## v1.8.4: June 19, 2026

### 🐛 Bug Fixes

- **Academy:** revert GitHub Pages custom domain config (#194)

---

## v1.8.3: June 18, 2026

### 🐛 Bug Fixes

- **Academy:** move CNAME to docs root for GitHub Pages (#191), refs #185

---

## v1.8.2: June 18, 2026

### 🐛 Bug Fixes

- **Academy:** quote ADR nav title to fix YAML syntax (#187)

---

## v1.8.1: June 18, 2026

### 🐛 Bug Fixes

- **Academy:** resolve ADR rendering and broken cross-links (#186), refs #185

---

## v1.8.0: June 17, 2026

### ✨ Features

- **Registry:** submit Agenthood to SkillsMP and Skills.sh (#184)

---

## v1.7.2: June 17, 2026

### 🐛 Bug Fixes

- **Skill:** normalize SKILL.md structure for milestone M1 (#183), refs #66

---

## v1.7.1: June 17, 2026

### 🐛 Bug Fixes

- **Docs:** correct broken ADR-010 references and Academy CTA URLs (#180)

---

## v1.7.0: June 17, 2026

### ✨ Features

- **Npm:** improve package visibility with better keywords and badges

---

## v1.6.7: June 17, 2026

### 🐛 Bug Fixes

- **Ci:** remove registry-url and upgrade to Node 22 for npm OIDC
- **Ci:** switch to OIDC trusted publisher for npm publishing

---

## v1.6.6: June 15, 2026

### 🐛 Bug Fixes

- **Ci:** restore npm auth wiring for semantic-release (#164)
- **Release:** enable npm publishing in semantic-release (#146)

---

## v1.6.5: June 13, 2026

### 🐛 Bug Fixes

- **Release:** add semantic-release git plugin for changelog commits
- **Release:** enable npm publishing in semantic-release configuration

---

## v1.2.3: June 8, 2026

### 🐛 Bug Fixes

- **Docs:** restore missing changelog entries for v1.1.0-v1.2.1 (#83)

---

## v1.2.2: June 8, 2026

### 🐛 Bug Fixes

- **Release:** wire up npm publishing pipeline (#82)

---

## v1.2.1: June 8, 2026

### ✨ Features

- add integration test framework and improve TypeScript setup (#64), refs #63

---

## v1.2.0: June 2, 2026

### ✨ Features

- **Vscode:** implement workspace event bus for passive observation (#62), refs #56

---

## v1.1.1: June 2, 2026

### 🐛 Bug Fixes

- **Security:** remove embedded credential examples from docs (#61)

---

## v1.1.0: June 2, 2026

### 🐛 Bug Fixes

- **Release:** drop @semantic-release/git plugin (#55)

### ✨ Features

- **Runtime:** bootstrap Python package and 14-member registry (#51), refs #45
- **Vscode:** modernize with build, tests, and CI (#54), refs #52

---

## v1.0.3: June 2, 2026

### 🐛 Bug Fixes

- **Release:** remove prepublishonly script (#40)

---

## v1.0.2: June 2, 2026

### 🐛 Bug Fixes

- **Ci:** run npm ci before semantic-release to satisfy prepublishOnly (#38)
- **Ci:** use npm install instead of npm ci (no lockfile) (#39)

---

## v1.0.1: June 2, 2026

### 🐛 Bug Fixes

- **Ci:** pass NPM_TOKEN to semantic-release and install npm plugin (#37)
- **Release:** enable npm publish now that NPM_TOKEN is configured (#36)

---

## v1.0.0: June 2, 2026

### 🐛 Bug Fixes

- **Agents:** update stale member count from 13 to 14, refs #7
- **Check:** validate all 14 members in health check (#27), refs #25, #26
- **Ci:** add ADR presence check to librarian.yml (#20), refs #11
- **Ci:** add AGENTS.md to sentinel.yml trigger paths (#19), refs #10
- **Ci:** fix sentinel multi-word section checks
- **Ci:** use commitlint.config.cjs for esm compat
- **Conventions:** add vague-subject rule to commitlint config, refs #8
- **Docs:** correct member count to fourteen
- **Gitmessage:** replace project-specific scope examples with generic placeholders, refs #15
- **Portals:** create missing linear.md and jira.md connector docs (#28), refs #24
- **Release:** disable npm publish until NPM_TOKEN is configured (#33)

### ✨ Features

- **Adr:** create foundational ADRs for Agenthood's own architecture (#30), refs #12
- **Agentic-workflows:** clarify workflow files as manual-prompt templates (#31), refs #13
- **Bootstrap:** add .agenthood/config.example.json reference template, refs #9
- **Bootstrap:** implement agenthood setup command and init CLI (#23), refs #14
- **Doorman:** add pre-push hook blocking direct push to main
- **Hooks:** add commit-msg hook
- **Hooks:** add pre-commit hook
- **Members:** add branch scope and PR scope validation to architect and doorman
- **Members:** add N+1 commit pattern and PR granularity to scribe
- **Members:** add envoy
- **Members:** add oracle
- **Members:** add sentinel
- **Members:** add steward
- **Members:** add warden
- **Members:** register oracle and envoy in indexes
- **Members:** register sentinel and warden in indexes
- **Platform:** add npm package, VS Code extension, portals rename, and INITIATION
- **Setup:** add setup.sh, makefile, devcontainer
- **Society:** add skill files, rituals, agentic workflows, CI, and intelligence

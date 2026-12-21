## [4.6.1](https://github.com/fworks-tech/agenthood/compare/v4.6.0...v4.6.1) (2026-12-21)

### Bug Fixes

* **ci:** repair pr standards workflow and refresh badges ([#1208](https://github.com/fworks-tech/agenthood/issues/1208)) ([98b2261](https://github.com/fworks-tech/agenthood/commit/98b226196a750fa3330173b667a61935f8f67463))

### Dependencies

* bump the minor-patch group across 1 directory with 4 updates (#1233) (ff2b5ab)
* bump the minor-patch group with 8 updates (#1229) (f3a055c)
* bump @anthropic-ai/sdk from 1.18.0 to 1.21.0 (#1232) (39b8996)
* bump peter-evans/create-pull-request from 8.1.3 to 8.1.4 (#1225) (5b981c6)

# [4.6.0](https://github.com/fworks-tech/agenthood/compare/v4.5.1...v4.6.0) (2026-12-15)


### Bug Fixes

* **npm:** declare @opencode/plugin as optional peer ([#1191](https://github.com/fworks-tech/agenthood/issues/1191)) ([3e2e53d](https://github.com/fworks-tech/agenthood/commit/3e2e53db7356197267b4642e9c28fca1db2ac5d4))


### Features

* **llm:** remove built-in provider preference ([#1205](https://github.com/fworks-tech/agenthood/issues/1205)) ([83186c5](https://github.com/fworks-tech/agenthood/commit/83186c5f7b3aa1b06535e11e8e900509b68b753d))

### Dependencies

* bump @anthropic-ai/sdk from 1.17.0 to 1.18.0 (#1198) (a06cd99)
* bump the minor-patch group with 7 updates (#1197) (690ef5d)
* sync OpenCode model catalog (#1199) (30bd7b0)
* bump the minor-patch group across 1 directory with 11 updates (#1194) (253b302)
* bump @anthropic-ai/sdk from 1.14.0 to 1.17.0 (#1195) (9570d99)
* bump actions/setup-node from 7.1.0 to 7.2.0 (#1193) (57aa143)
* sync OpenCode model catalog (#1196) (d780d59)

## [4.5.1](https://github.com/fworks-tech/agenthood/compare/v4.5.0...v4.5.1) (2026-12-04)


### Bug Fixes

* **input:** bound remote and MCP input sizes ([#1187](https://github.com/fworks-tech/agenthood/issues/1187)) ([6e3ff1b](https://github.com/fworks-tech/agenthood/commit/6e3ff1b110e1a6b8c42f52d094671926a7dcc9f7)), refs #1186

# [4.5.0](https://github.com/fworks-tech/agenthood/compare/v4.4.0...v4.5.0) (2026-11-24)


### Bug Fixes

* **tests:** cast readdirSync mock to satisfy typecheck ([#1156](https://github.com/fworks-tech/agenthood/issues/1156)) ([bef3500](https://github.com/fworks-tech/agenthood/commit/bef3500d0597b10452a62f7cc446da17e2db2964))
* **trace:** guard printMcp against malformed decision files ([#1155](https://github.com/fworks-tech/agenthood/issues/1155)) ([fc66cc4](https://github.com/fworks-tech/agenthood/commit/fc66cc4ca5b1131f0dab4bfcc3bf89f9d9e4b25a))


### Features

* **mcp:** add a stdio client with per-member scope for host-declared servers ([#1144](https://github.com/fworks-tech/agenthood/issues/1144)) ([a5c8f41](https://github.com/fworks-tech/agenthood/commit/a5c8f41ebd637aeaf41e407863a2347029759c42))
* **mcp:** cache tool lists per server (ADR-050) ([#1174](https://github.com/fworks-tech/agenthood/issues/1174)) ([250a753](https://github.com/fworks-tech/agenthood/commit/250a75367bc40a9f65a24871c8855d68b9cb5102))
* **mcp:** http transport for host-declared servers ([#1172](https://github.com/fworks-tech/agenthood/issues/1172)) ([42f1245](https://github.com/fworks-tech/agenthood/commit/42f12456f754e09e2b58fbf36d34dfd4329b6207))
* **mcp:** per-server env for stdio servers ([#1170](https://github.com/fworks-tech/agenthood/issues/1170)) ([56b698a](https://github.com/fworks-tech/agenthood/commit/56b698ac984c5917838b4ab89e2abd9f0aa2806e))
* **mcp:** per-server readOnly grants for restricted members ([#1171](https://github.com/fworks-tech/agenthood/issues/1171)) ([ca6c313](https://github.com/fworks-tech/agenthood/commit/ca6c3130b8680f7f8a4319a31503564eea7bb7b8))
* **mcp:** remote auth via env-substituted headers ([#1173](https://github.com/fworks-tech/agenthood/issues/1173)) ([4519f07](https://github.com/fworks-tech/agenthood/commit/4519f07a55f97c782fd21646270a1038edd45770))
* **trace:** show mcp servers, grants and invocations ([#1148](https://github.com/fworks-tech/agenthood/issues/1148)) ([65885dc](https://github.com/fworks-tech/agenthood/commit/65885dcb1b922f48a260c56bffae39062ce5af2a))

# [4.4.0](https://github.com/fworks-tech/agenthood/compare/v4.3.0...v4.4.0) (2026-11-19)


### Bug Fixes

* **ci:** retire librarian and auditor gate warnings once their checks pass ([#1125](https://github.com/fworks-tech/agenthood/issues/1125)) ([adfa085](https://github.com/fworks-tech/agenthood/commit/adfa0857507df7bbcee4c944811852bced7e666c))
* **cli:** flag provenance entries the chain never covered ([#1121](https://github.com/fworks-tech/agenthood/issues/1121)) ([fec8299](https://github.com/fworks-tech/agenthood/commit/fec8299f91b754e9632567dd235fd34db4f64b84))
* **core:** stop url-query over-redaction and catch pkcs8 private keys ([#1128](https://github.com/fworks-tech/agenthood/issues/1128)) ([cce7264](https://github.com/fworks-tech/agenthood/commit/cce7264c22cd9fca9c709c41306cd02cff0180ed)), refs #1126
* **deps:** sync the lockfile with package.json ([#1132](https://github.com/fworks-tech/agenthood/issues/1132)) ([bb00ac2](https://github.com/fworks-tech/agenthood/commit/bb00ac222ac6ee5dff44693427f6732e1435d783))


### Features

* **observability:** record the provider that answered in the run trace ([#1142](https://github.com/fworks-tech/agenthood/issues/1142)) ([14285b6](https://github.com/fworks-tech/agenthood/commit/14285b6768e95986d3d5c6bf362090158c2b7d19))

# [4.3.0](https://github.com/fworks-tech/agenthood/compare/v4.2.0...v4.3.0) (2026-11-19)


### Features

* **cli:** show run duration, cost and tokens in the audit ([#1117](https://github.com/fworks-tech/agenthood/issues/1117)) ([ce123d1](https://github.com/fworks-tech/agenthood/commit/ce123d1903caf103fc42d590c6f219f4f60ed6c3))
* **cli:** write validated routing records from stdin ([#1118](https://github.com/fworks-tech/agenthood/issues/1118)) ([93993d3](https://github.com/fworks-tech/agenthood/commit/93993d3d3e08a3c49cb81de5479b20d5ef14aee4))

# [4.2.0](https://github.com/fworks-tech/agenthood/compare/v4.1.2...v4.2.0) (2026-11-19)


### Bug Fixes

* **opencode:** give a member run five minutes and an env override ([#1109](https://github.com/fworks-tech/agenthood/issues/1109)) ([f7b1217](https://github.com/fworks-tech/agenthood/commit/f7b1217a3a730108d392fb81eff1e7848151de44))
* **trace:** apply --limit after dropping log entries ([#1111](https://github.com/fworks-tech/agenthood/issues/1111)) ([717d5de](https://github.com/fworks-tech/agenthood/commit/717d5def4c60994c8bf10375d6fb60175b9d915e))


### Features

* **cli:** audit the decision trail in order and verify the chain ([#1113](https://github.com/fworks-tech/agenthood/issues/1113)) ([44d0151](https://github.com/fworks-tech/agenthood/commit/44d015192fe6828a967070baf9475443ce5bf532))

## [4.1.2](https://github.com/fworks-tech/agenthood/compare/v4.1.1...v4.1.2) (2026-11-18)


### Bug Fixes

* **opencode:** run members on node and let a project .env win ([#1106](https://github.com/fworks-tech/agenthood/issues/1106)) ([bd42a7f](https://github.com/fworks-tech/agenthood/commit/bd42a7f2ab1b84ff30ff991f86e51cba5d15b13f))

## [4.1.1](https://github.com/fworks-tech/agenthood/compare/v4.1.0...v4.1.1) (2026-11-18)


### Bug Fixes

* **opencode:** port the agenthood plugin to the v2 plugin api ([#1103](https://github.com/fworks-tech/agenthood/issues/1103)) ([1eb7cf6](https://github.com/fworks-tech/agenthood/commit/1eb7cf6aec9fec702e6696a72a4add667e58add6))

# [4.1.0](https://github.com/fworks-tech/agenthood/compare/v4.0.0...v4.1.0) (2026-11-18)


### Bug Fixes

* **ci:** give the automated reviewer real input and a deterministic gate ([#1085](https://github.com/fworks-tech/agenthood/issues/1085)) ([7729ef1](https://github.com/fworks-tech/agenthood/commit/7729ef1651c0bc3a151c7609412ac0b444b2128c))
* **ci:** repair the scheduled rituals and lead the README with the audit record ([#1089](https://github.com/fworks-tech/agenthood/issues/1089)) ([7d62f76](https://github.com/fworks-tech/agenthood/commit/7d62f76e850a4ee94214485d40d0b99dda77a7f7)), refs #1087


### Features

* adopt the legacy utility skills and widen the public catalog ([#1082](https://github.com/fworks-tech/agenthood/issues/1082)) ([65edc0f](https://github.com/fworks-tech/agenthood/commit/65edc0fa9d0e46ca71eb82862cbfa0a776224a78))
* **runtime:** let a host opt out of AGENTS.md prompt injection ([#1100](https://github.com/fworks-tech/agenthood/issues/1100)) ([1871c7a](https://github.com/fworks-tech/agenthood/commit/1871c7accc3deaa75da93cc49133583076808a00)), refs #406, #1071
* **skills:** cross-location skill dedup with opt-in merge ([#1096](https://github.com/fworks-tech/agenthood/issues/1096)) ([693ea62](https://github.com/fworks-tech/agenthood/commit/693ea620cce1d67a0376ca58b973410acb3d7329))
* **skills:** load skill bodies on demand at activation ([#1097](https://github.com/fworks-tech/agenthood/issues/1097)) ([ac317d3](https://github.com/fworks-tech/agenthood/commit/ac317d3f12998b445552ff707053d7976ca2ad75)), refs #614

# [4.0.0](https://github.com/fworks-tech/agenthood/compare/v3.78.0...v4.0.0) (2026-11-16)


### Bug Fixes

* **ci:** accept --!> as an inline finding block terminator ([938f665](https://github.com/fworks-tech/agenthood/commit/938f66580c92317f23c5e22d153baabf501afd76))
* **ci:** escape backslashes in Herald table cells ([d6d9779](https://github.com/fworks-tech/agenthood/commit/d6d9779cd61c7398b7813545b3a2fedd6247c382))
* **ci:** hold the prose check to the lines it can police ([b6af3ba](https://github.com/fworks-tech/agenthood/commit/b6af3ba79fd1059ef47e3b4b8ab93712a08ac37f))
* **ci:** keep the workflow YAML valid after the prose pass ([0deb3d2](https://github.com/fworks-tech/agenthood/commit/0deb3d2849ad056a189b8f8c2fd25252eb1380ee))
* **cli:** keep a rotated key out of a tracked config ([21af869](https://github.com/fworks-tech/agenthood/commit/21af86911e40696cac653954153ff50890fdb82f))
* **cli:** keep bare "workflow" an error instead of listing chains ([9966525](https://github.com/fworks-tech/agenthood/commit/996652582cf875d8d2642907410370603bd64b7f))
* **cli:** keep the contrib contract report opt-in ([#154](https://github.com/fworks-tech/agenthood/issues/154)) ([9ee9477](https://github.com/fworks-tech/agenthood/commit/9ee9477b04583847bae6a60c0bd0fa895885c1db))
* **cli:** name chains.yaml when the file is malformed instead of a parser dump ([ded48f3](https://github.com/fworks-tech/agenthood/commit/ded48f3c186a2515dd0cdbf5150aa5c82f1e2c01))
* **cli:** remove the last escaped em dashes from output ([e45330a](https://github.com/fworks-tech/agenthood/commit/e45330aa6e218e7a723137b134d8a3746d9c3450))
* **cli:** show a hyphen for a missing table value ([0aa38d2](https://github.com/fworks-tech/agenthood/commit/0aa38d21bece8cf1e7329064f9e6704a28c03f92))
* **commands:** keep special characters when applying an optimized description ([2070c59](https://github.com/fworks-tech/agenthood/commit/2070c5948e28d207e2b999b46f273722c29cbafa))
* **core:** cap the trajectory directory ([33bb251](https://github.com/fworks-tech/agenthood/commit/33bb25194a9a3d65bb19eb3d22f181bb46c78d67))
* **core:** index retained traces once during pruning ([a4cccef](https://github.com/fworks-tech/agenthood/commit/a4cccef31a7cf0c475e2512818af1f01b35ecc65))
* **cost:** record the provider that answered ([35f2f7d](https://github.com/fworks-tech/agenthood/commit/35f2f7d20c70cc4199154c82e4d2346782887ec9))
* **cost:** tolerate torn lines and rotate the ledger ([8313790](https://github.com/fworks-tech/agenthood/commit/83137906d81c062ab4803704cf2e74b2c0c2af35))
* **docs:** repair colons the dash pass broke ([0bed4ca](https://github.com/fworks-tech/agenthood/commit/0bed4caa9c3b36a697f7def93d22eb6c9289cde8))
* **hooks:** block a real token beside a placeholder ([e51277d](https://github.com/fworks-tech/agenthood/commit/e51277dd13fcfecc1f335d7532d0f4773016a601))
* **hooks:** ignore empty and placeholder secret values ([cc63fb2](https://github.com/fworks-tech/agenthood/commit/cc63fb2b97d8fdc3a2f76b2449232a24e2b4979c))
* **marketplace:** validate the plugin manifest and sync its version ([4c3ccdc](https://github.com/fworks-tech/agenthood/commit/4c3ccdc9b8073332635d98dd299ea5476d9d93f8))
* **memory:** serialize provenance writes across processes ([263d176](https://github.com/fworks-tech/agenthood/commit/263d17679ebac2c633c1ece22cd5b86d2427aef3))
* **metrics:** bind the server to the configured host ([5c4b2c8](https://github.com/fworks-tech/agenthood/commit/5c4b2c81d4901a95feb6d34b2cc98ef19978f3cd))
* **rag:** bound embedding concurrency ([7024ddb](https://github.com/fworks-tech/agenthood/commit/7024ddb17ddcecf6ffcf128e7f89ead26089947a))
* **reasoning:** escape regex metacharacters in file patterns ([bfb47fd](https://github.com/fworks-tech/agenthood/commit/bfb47fdcce8128c0bf74f58ecc61c41d51ed1f83))
* **release:** generate dash-free release notes deterministically ([7f4096f](https://github.com/fworks-tech/agenthood/commit/7f4096fd1f20536d755b293837a86b6934e82fd4))
* **release:** honor the ! breaking marker when computing the version ([c579168](https://github.com/fworks-tech/agenthood/commit/c579168e2b255eaf3806b31b4980e65238773c4c))
* **release:** normalize a dash inherited from a commit subject ([5235c72](https://github.com/fworks-tech/agenthood/commit/5235c726ca05ce2e86004f3f21a1cb5ddf9213cb))
* **security:** harden the environment samples and ignore rules ([d54ee7e](https://github.com/fworks-tech/agenthood/commit/d54ee7e99cf22634fcc0b9633ee904baf4721fbc))
* **security:** redact cloud tokens and debug payloads ([e2f9cbd](https://github.com/fworks-tech/agenthood/commit/e2f9cbda870be67a50e2f699afa14af26d02cfe9))
* **skills:** bound one-off arguments and script output ([2ca59a2](https://github.com/fworks-tech/agenthood/commit/2ca59a2829ad3c99fc7ac5be3a5630b23d5df776))
* **skills:** clone remote sources into a unique directory ([58c9c77](https://github.com/fworks-tech/agenthood/commit/58c9c77c5c68791d04e8b0b413601ae42fbd5445))
* **skills:** close two authorization gaps in the script runner ([#536](https://github.com/fworks-tech/agenthood/issues/536), [#607](https://github.com/fworks-tech/agenthood/issues/607)) ([b7f9ce6](https://github.com/fworks-tech/agenthood/commit/b7f9ce6267d76dcb7eb1a80a823b2379ec1cb8f5))
* **skills:** escape activation notices before they enter the block ([#549](https://github.com/fworks-tech/agenthood/issues/549), [#551](https://github.com/fworks-tech/agenthood/issues/551)) ([2d88b1b](https://github.com/fworks-tech/agenthood/commit/2d88b1b7475d49c4e674272eea64237dfc766420))
* **skills:** ignore declared tools that match no registered tool ([322d669](https://github.com/fworks-tech/agenthood/commit/322d669ae14fba9538f3a6438974a5e253729f25))
* **skills:** intersect the scopes of active skills ([c184068](https://github.com/fworks-tech/agenthood/commit/c1840685e1010c801bce4859bb28e7977ea9d94f))
* **skills:** normalize unicode names, warn on mismatch and resolve collisions ([#517](https://github.com/fworks-tech/agenthood/issues/517), [#513](https://github.com/fworks-tech/agenthood/issues/513), [#524](https://github.com/fworks-tech/agenthood/issues/524)) ([ca78542](https://github.com/fworks-tech/agenthood/commit/ca785420df3122324e796e7b57be7b375d37fbce))
* **skills:** refuse to overwrite an unparsable member lockfile ([8873730](https://github.com/fworks-tech/agenthood/commit/88737304a7d02e3748a9348de21883c2e86d7953))
* **skills:** remove regex backtracking in compatibility fallback ([6bc00a8](https://github.com/fworks-tech/agenthood/commit/6bc00a88b7d5b0134392332941cd61a6e4cd2fef))
* **tools:** compare real paths on both sides of the guard ([2f2ecd8](https://github.com/fworks-tech/agenthood/commit/2f2ecd80900281fc197e1772474d3740b9ec1dd3))
* **tools:** resolve a symlinked directory before allowing a path ([cc70b97](https://github.com/fworks-tech/agenthood/commit/cc70b97aaee5c08dc417465ec7d1d744329227cc))
* **trace:** apply --limit to skill and tool trajectory listings ([7f70ebb](https://github.com/fworks-tech/agenthood/commit/7f70ebb02e8a583ca29f6a87802f903e128534e5))
* **trace:** keep one trajectory per run under a shared correlation id ([9d11702](https://github.com/fworks-tech/agenthood/commit/9d11702a03658d4abf87e9ac6c30a7d2cd1b30b3))
* **trace:** record step duration, run input and the step's provider cost ([c04dba8](https://github.com/fworks-tech/agenthood/commit/c04dba830a20d1bf41dfc4f1ad4983414bdc9f23))
* **workflows:** index chain steps so a repeated member keeps its own result ([5cc802f](https://github.com/fworks-tech/agenthood/commit/5cc802fbafa010680308174bc3995fd3cf08672c))


### Code Refactoring

* remove the no-op span API from Tracer ([7898474](https://github.com/fworks-tech/agenthood/commit/78984746a993c99753c4cded77c6a6b3e41751ec)), refs #1048


### Features

* **ci:** check every text file for AI-typical punctuation ([7c61fc0](https://github.com/fworks-tech/agenthood/commit/7c61fc004be687247cb57a6637b488c47d22ead8))
* **ci:** enforce the prose style on every pull request ([5cac025](https://github.com/fworks-tech/agenthood/commit/5cac0258595593ccfcc649217b4bdc1c90880ad7))
* **cli:** rank skill cost against use and show activation history ([#605](https://github.com/fworks-tech/agenthood/issues/605), [#628](https://github.com/fworks-tech/agenthood/issues/628)) ([7db9b4f](https://github.com/fworks-tech/agenthood/commit/7db9b4f9144d79ad162a8866476e17f9b884df22))
* **cli:** report skill token budgets and cross-location duplicates ([#615](https://github.com/fworks-tech/agenthood/issues/615), [#616](https://github.com/fworks-tech/agenthood/issues/616)) ([9324ccf](https://github.com/fworks-tech/agenthood/commit/9324ccf40129dccfaab79e1a44b545a0f1f65914))
* **community:** define the third-party member authoring contract ([#154](https://github.com/fworks-tech/agenthood/issues/154)) ([c24a03f](https://github.com/fworks-tech/agenthood/commit/c24a03f2ee355410be4d09d2debe495b7bbddcb4))
* **llm:** add the multimodal provider interface and OpenAI implementation ([#124](https://github.com/fworks-tech/agenthood/issues/124)) ([b4af54e](https://github.com/fworks-tech/agenthood/commit/b4af54ee234e0476a02407c57dc3b76acab4faab))
* **runtime:** load AGENTS.md / CLAUDE.md as per-repo agent instructions ([104160e](https://github.com/fworks-tech/agenthood/commit/104160e678ff8df2b03993d751197467d9b1f26a)), refs #567
* **skills:** activate through one tool, slash commands and structured blocks ([#529](https://github.com/fworks-tech/agenthood/issues/529), [#530](https://github.com/fworks-tech/agenthood/issues/530), [#531](https://github.com/fworks-tech/agenthood/issues/531), [#535](https://github.com/fworks-tech/agenthood/issues/535), [#512](https://github.com/fworks-tech/agenthood/issues/512)) ([d85793b](https://github.com/fworks-tech/agenthood/commit/d85793b3564bed438b608cc9138364c5c043d39e))
* **skills:** add compatibility, hidden and router to the frontmatter ([#581](https://github.com/fworks-tech/agenthood/issues/581), [#516](https://github.com/fworks-tech/agenthood/issues/516), [#588](https://github.com/fworks-tech/agenthood/issues/588)) ([9a9275b](https://github.com/fworks-tech/agenthood/commit/9a9275bba78b52a152c7933171fde7dd68e5195f))
* **skills:** add metadata.version with semver validation ([#579](https://github.com/fworks-tech/agenthood/issues/579)) ([50ab8db](https://github.com/fworks-tech/agenthood/commit/50ab8dbf81d3dd6da0a28a3ce6947853c3d90404))
* **skills:** add registry namespaces and .well-known catalogs ([#593](https://github.com/fworks-tech/agenthood/issues/593), [#522](https://github.com/fworks-tech/agenthood/issues/522)) ([4b715c9](https://github.com/fworks-tech/agenthood/commit/4b715c96cadfeecb947c71bfb7b1f444578b749b))
* **skills:** add the web-research skill from deepagents ([#339](https://github.com/fworks-tech/agenthood/issues/339)) ([c1dea4d](https://github.com/fworks-tech/agenthood/commit/c1dea4d218e02d4ea1d96bbb893ced940d890e3d))
* **skills:** authorize script runs by activation and isolate untrusted skills ([#536](https://github.com/fworks-tech/agenthood/issues/536), [#542](https://github.com/fworks-tech/agenthood/issues/542), [#543](https://github.com/fworks-tech/agenthood/issues/543), [#607](https://github.com/fworks-tech/agenthood/issues/607)) ([8294103](https://github.com/fworks-tech/agenthood/commit/8294103ac2a2b2b8955d0e6a796e6d08fd38eb78))
* **skills:** cache parsed skill metadata and bound the discovery scan ([#525](https://github.com/fworks-tech/agenthood/issues/525), [#614](https://github.com/fworks-tech/agenthood/issues/614), [#617](https://github.com/fworks-tech/agenthood/issues/617)) ([7d30fc7](https://github.com/fworks-tech/agenthood/commit/7d30fc7bc8712b66a682d14013c76bb39f14f662))
* **skills:** cache successful script output behind an opt-in switch ([#598](https://github.com/fworks-tech/agenthood/issues/598)) ([aed1e33](https://github.com/fworks-tech/agenthood/commit/aed1e3376caf969dfac82935fc2b44752c781ed8))
* **skills:** deduplicate activations, protect skill context and restore on resume ([#532](https://github.com/fworks-tech/agenthood/issues/532), [#533](https://github.com/fworks-tech/agenthood/issues/533), [#618](https://github.com/fworks-tech/agenthood/issues/618)) ([ba7a3dc](https://github.com/fworks-tech/agenthood/commit/ba7a3dcb036a30928868a568df34568b94adf9cd))
* **skills:** detect outdated copies and roll back to a version ([#570](https://github.com/fworks-tech/agenthood/issues/570), [#592](https://github.com/fworks-tech/agenthood/issues/592), [#591](https://github.com/fworks-tech/agenthood/issues/591)) ([a1b423a](https://github.com/fworks-tech/agenthood/commit/a1b423ae81e932c02dd0540d764a022676bde2fd))
* **skills:** enforce allowed-tools from SKILL.md at call time ([f80a6ca](https://github.com/fworks-tech/agenthood/commit/f80a6ca242d1831ba9a32ff35d72e1c37b6e4318)), refs #582
* **skills:** format, filter and order the skill catalog per provider ([#528](https://github.com/fworks-tech/agenthood/issues/528), [#556](https://github.com/fworks-tech/agenthood/issues/556), [#537](https://github.com/fworks-tech/agenthood/issues/537), [#538](https://github.com/fworks-tech/agenthood/issues/538), [#611](https://github.com/fworks-tech/agenthood/issues/611), [#512](https://github.com/fworks-tech/agenthood/issues/512)) ([d6ff37a](https://github.com/fworks-tech/agenthood/commit/d6ff37a19ab9c0549dccd624cac5efce57f295ad))
* **skills:** gate skills on the model, tools and dependencies available here ([#549](https://github.com/fworks-tech/agenthood/issues/549), [#551](https://github.com/fworks-tech/agenthood/issues/551), [#552](https://github.com/fworks-tech/agenthood/issues/552), [#553](https://github.com/fworks-tech/agenthood/issues/553), [#554](https://github.com/fworks-tech/agenthood/issues/554), [#555](https://github.com/fworks-tech/agenthood/issues/555), [#571](https://github.com/fworks-tech/agenthood/issues/571)) ([61c9ef2](https://github.com/fworks-tech/agenthood/commit/61c9ef2efd05f12fe86b68ae470069f3fa34a288))
* **skills:** honour compaction-replay and keep nested invocation safe ([#587](https://github.com/fworks-tech/agenthood/issues/587)) ([88cac2f](https://github.com/fworks-tech/agenthood/commit/88cac2f3324df6e197697dc8d5b85153b5d6e684)), refs #532
* **skills:** lint script interfaces and document the execution contract ([#540](https://github.com/fworks-tech/agenthood/issues/540), [#547](https://github.com/fworks-tech/agenthood/issues/547), [#548](https://github.com/fworks-tech/agenthood/issues/548)) ([1136305](https://github.com/fworks-tech/agenthood/commit/11363050ade101eae0eb4e12113e1499994a7bbc))
* **skills:** measure skill cost, health and activation health ([#586](https://github.com/fworks-tech/agenthood/issues/586), [#597](https://github.com/fworks-tech/agenthood/issues/597), [#626](https://github.com/fworks-tech/agenthood/issues/626), [#627](https://github.com/fworks-tech/agenthood/issues/627)) ([7c06608](https://github.com/fworks-tech/agenthood/commit/7c06608133da4b3298c7e3bb7af128c0b18e46f3))
* **skills:** parse conditions, priority, fallback and model-invocation opt-out ([#537](https://github.com/fworks-tech/agenthood/issues/537), [#610](https://github.com/fworks-tech/agenthood/issues/610), [#611](https://github.com/fworks-tech/agenthood/issues/611), [#613](https://github.com/fworks-tech/agenthood/issues/613)) ([bb289bf](https://github.com/fworks-tech/agenthood/commit/bb289bf0cbc7094204f5ac47fbed4162901ed975))
* **skills:** resolve user-scope skills through XDG data paths ([#523](https://github.com/fworks-tech/agenthood/issues/523)) ([eee93a1](https://github.com/fworks-tech/agenthood/commit/eee93a18a0fe22338dcc0f47dd56a38bdc3404c2))
* **skills:** run bundled scripts with real runtimes, pinned one-offs and capped output ([#539](https://github.com/fworks-tech/agenthood/issues/539), [#541](https://github.com/fworks-tech/agenthood/issues/541), [#544](https://github.com/fworks-tech/agenthood/issues/544), [#545](https://github.com/fworks-tech/agenthood/issues/545), [#546](https://github.com/fworks-tech/agenthood/issues/546)) ([4a39206](https://github.com/fworks-tech/agenthood/commit/4a392069ba037857ae0b97c50d1317f31c36a7c3))
* **skills:** validate license as SPDX and add the license command ([#580](https://github.com/fworks-tech/agenthood/issues/580)) ([a0ab913](https://github.com/fworks-tech/agenthood/commit/a0ab91337fdb05c3810eb1ab0e7301c1a055ba71)), refs #588
* **subagent:** delegate a skill to an isolated subagent context ([#534](https://github.com/fworks-tech/agenthood/issues/534), [#612](https://github.com/fworks-tech/agenthood/issues/612)) ([60b1544](https://github.com/fworks-tech/agenthood/commit/60b15448a587685e430a061c512eec4f52e12db0))
* **trace:** persist every ReAct step and filter trajectories by skill or tool ([73ff347](https://github.com/fworks-tech/agenthood/commit/73ff3471f3364c5d3b5c1049aad927fbc65afbd8)), refs #605
* **verify:** fail on allowed-tools names agenthood does not know ([62fb016](https://github.com/fworks-tech/agenthood/commit/62fb01605671eaade3ceec4ce819ad225144aec8)), refs #561
* **workflows:** compose skills, conditions and parallel branches in chains ([#609](https://github.com/fworks-tech/agenthood/issues/609)) ([ece4b7f](https://github.com/fworks-tech/agenthood/commit/ece4b7fa94e15539047eb7286721a1c521b837a2))
* **workflows:** execute chains.yaml through WorkflowEngine ([d043399](https://github.com/fworks-tech/agenthood/commit/d043399c133582771d1c750bce8711a833753cb7)), refs #609


### BREAKING CHANGES

* **skills:** enforce allowed-tools from SKILL.md at call time
* remove the no-op span API from Tracer

# [3.78.0](https://github.com/fworks-tech/agenthood/compare/v3.77.1...v3.78.0) (2026-11-16)


### Bug Fixes

* **core:** scope OpenCode catalog pricing to OpenCode providers ([#1064](https://github.com/fworks-tech/agenthood/issues/1064)) ([3690853](https://github.com/fworks-tech/agenthood/commit/369085309eb40977b6b0026db9127fbf6cd170b5)), refs #1062


### Features

* **llm:** derive OpenCode pricing and routing from the live model catalog ([#1063](https://github.com/fworks-tech/agenthood/issues/1063)) ([3c0ce51](https://github.com/fworks-tech/agenthood/commit/3c0ce516e0acf595fd2f652d08093e422415988c)), refs #1060

## [3.77.1](https://github.com/fworks-tech/agenthood/compare/v3.77.0...v3.77.1) (2026-11-15)


### Bug Fixes

* **llm:** restore the reviewer bot on gpt-5-nano via /v1/responses ([#1056](https://github.com/fworks-tech/agenthood/issues/1056)) ([cec2259](https://github.com/fworks-tech/agenthood/commit/cec225968e129fcf7e37988a21d38231089a6075))
* **llm:** surface incomplete responses and raise the output budget ([#1059](https://github.com/fworks-tech/agenthood/issues/1059)) ([df8fe02](https://github.com/fworks-tech/agenthood/commit/df8fe02312e4229d485c7358f6d0c011ef7177eb))

# [3.77.0](https://github.com/fworks-tech/agenthood/compare/v3.76.1...v3.77.0) (2026-11-15)


### Features

* **members:** add host-registered custom members ([#1051](https://github.com/fworks-tech/agenthood/issues/1051)) ([5e40ad2](https://github.com/fworks-tech/agenthood/commit/5e40ad2dd85c61c25dc8512c5c50583c32cc1e65)), refs #1040

## [3.76.1](https://github.com/fworks-tech/agenthood/compare/v3.76.0...v3.76.1) (2026-11-15)


### Bug Fixes

* apply the repository audit findings ([#1047](https://github.com/fworks-tech/agenthood/issues/1047)) ([89f56e8](https://github.com/fworks-tech/agenthood/commit/89f56e89065ba48a329bc3d7ef5cb042a09c7e19))

# [3.76.0](https://github.com/fworks-tech/agenthood/compare/v3.75.0...v3.76.0) (2026-11-15)


### Bug Fixes

* **deps:** clear npm audit advisories blocking dependency PRs ([#1042](https://github.com/fworks-tech/agenthood/issues/1042)) ([5940e36](https://github.com/fworks-tech/agenthood/commit/5940e3690f2658420a6ed4a8f6c345bb2982dbfd))


### Features

* **skills:** rename members to drop 'the-' prefix for cross-tool compatibility ([#583](https://github.com/fworks-tech/agenthood/issues/583)) ([#1016](https://github.com/fworks-tech/agenthood/issues/1016)) ([27c78e3](https://github.com/fworks-tech/agenthood/commit/27c78e36af299969a88b30f40c821464e1922308))

# [3.75.0](https://github.com/fworks-tech/agenthood/compare/v3.74.0...v3.75.0) (2026-10-08)


### Features

* **llm:** make the OpenCode Zen provider protocol-aware and add Jev System One ([#1012](https://github.com/fworks-tech/agenthood/issues/1012)) ([66b83d7](https://github.com/fworks-tech/agenthood/commit/66b83d7dd637742ecb06dd5c1637ffba1e434bf6)), refs #589

# [3.74.0](https://github.com/fworks-tech/agenthood/compare/v3.73.0...v3.74.0) (2026-10-08)


### Features

* **llm:** add OpenCode client session backend for agenthood run ([#1009](https://github.com/fworks-tech/agenthood/issues/1009)) ([ca7aecb](https://github.com/fworks-tech/agenthood/commit/ca7aecbfcde0922ed074a8cbeb25291b85ea1cd8))

# [3.73.0](https://github.com/fworks-tech/agenthood/compare/v3.72.1...v3.73.0) (2026-10-07)


### Features

* **vscode:** bump extension to v1.0.0 for Marketplace publish ([#1007](https://github.com/fworks-tech/agenthood/issues/1007)) ([c8e5617](https://github.com/fworks-tech/agenthood/commit/c8e561731383b1238d61901b7e8e0b2a50514789))

# [3.72.0](https://github.com/fworks-tech/agenthood/compare/v3.71.1...v3.72.0) (2026-10-06)


### Features

* **orchestration:** agenthood-live autonomous orchestrator plugin ([#1001](https://github.com/fworks-tech/agenthood/issues/1001)) ([564696e](https://github.com/fworks-tech/agenthood/commit/564696e58c368b5482a3b411c603f879ef5a3681))

## [3.71.1](https://github.com/fworks-tech/agenthood/compare/v3.71.0...v3.71.1) (2026-09-30)


### Bug Fixes

* **opencode:** support bare plugin specifier without killing host ([#991](https://github.com/fworks-tech/agenthood/issues/991)) ([ccca1c5](https://github.com/fworks-tech/agenthood/commit/ccca1c5b9fce6f40806fe9d3e3e210a5ad0ee1df)), refs #990

# [3.71.0](https://github.com/fworks-tech/agenthood/compare/v3.70.2...v3.71.0) (2026-09-28)


### Features

* **goals:** add goal command backed by GoalChain ([#987](https://github.com/fworks-tech/agenthood/issues/987)) ([9379cc0](https://github.com/fworks-tech/agenthood/commit/9379cc0b02e8f2264fa0db973d6197c1e17c6dc7))
* **runtime:** arbitrate member runs through ConcurrencyQueue by origin ([#986](https://github.com/fworks-tech/agenthood/issues/986)) ([c8c5f09](https://github.com/fworks-tech/agenthood/commit/c8c5f0940b507f2185a1e1e6081c526fc3adb809))
* **trace:** persist one-step trajectory on run success and failure ([#985](https://github.com/fworks-tech/agenthood/issues/985)) ([5312bfa](https://github.com/fworks-tech/agenthood/commit/5312bfa2cc319449bb6677565e87c304399847cc))

## [3.70.2](https://github.com/fworks-tech/agenthood/compare/v3.70.1...v3.70.2) (2026-09-28)


### Bug Fixes

* **ci:** add sync-skills validation to prevent stale generated artifacts ([#961](https://github.com/fworks-tech/agenthood/issues/961)) ([f229e94](https://github.com/fworks-tech/agenthood/commit/f229e945e0fa76ad4c9065836552f6f5bfae3500))
* **tests:** achieve full typecheck coverage for tests/ directory ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([4b15535](https://github.com/fworks-tech/agenthood/commit/4b15535238aa33dbacd69b4a9110b00fe67f1253))
* **tests:** address remaining typecheck errors in test files ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([61be069](https://github.com/fworks-tech/agenthood/commit/61be069fb38c51e7843f28ffe192776820160398))
* **tests:** address remaining typecheck errors with type assertions ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([dd86176](https://github.com/fworks-tech/agenthood/commit/dd861761c812cdc09fb42cf989c3b85be8906803))
* **tests:** align 7 test files with current source API types ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([18d1277](https://github.com/fworks-tech/agenthood/commit/18d1277c4b43af878d802478e583ebe3a5b3b805))
* **tests:** fix shared helpers and cascade mocks for typecheck coverage ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([4f61dca](https://github.com/fworks-tech/agenthood/commit/4f61dca5c3f7d3d75a2a18b9072697dafad2e180))
* **tests:** resolve opencode-plugin ChildProcess type mismatches ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([a5bea8a](https://github.com/fworks-tech/agenthood/commit/a5bea8a4e88c22dffe92b2af462235175dc0b4fe))
* **tests:** restore spy mocks and vitest import, clear typecheck gate ([#976](https://github.com/fworks-tech/agenthood/issues/976)) ([5d3e82b](https://github.com/fworks-tech/agenthood/commit/5d3e82b171e1eca37a3b566205d127f1b074d3ea)), refs #963
* **tests:** revert opencode-plugin type casts to as any ([#963](https://github.com/fworks-tech/agenthood/issues/963)) ([c01fdc1](https://github.com/fworks-tech/agenthood/commit/c01fdc1907e2d14c43f0f93de71a0c7067efa742))

## [3.70.1](https://github.com/fworks-tech/agenthood/compare/v3.70.0...v3.70.1) (2026-09-27)


### Bug Fixes

* **ci:** the publish job must clean release notes before tagging ([359b9c9](https://github.com/fworks-tech/agenthood/commit/359b9c9c18f2311b55cd43825189075ff4552fb7))

# [3.70.0](https://github.com/fworks-tech/agenthood/compare/v3.69.0...v3.70.0) (2026-09-27)


### Bug Fixes

* **ci:** the bare-ref gate rejects cleanLine's own output ([#971](https://github.com/fworks-tech/agenthood/issues/971)) ([0b05cdf](https://github.com/fworks-tech/agenthood/commit/0b05cdf7b6b06c8c0d053e4151cc514c70e43f51)), refs #969, #663, #967
* **herald:** clean generated release notes before gating and publishing ([#969](https://github.com/fworks-tech/agenthood/issues/969)) ([b23c9fa](https://github.com/fworks-tech/agenthood/commit/b23c9fabfa2d7c780e64e282f0c51ab06c89d0f1)), refs #663, #968
* **herald:** the release gate missed the linkified closing keyword ([#968](https://github.com/fworks-tech/agenthood/issues/968)) ([8ad05ea](https://github.com/fworks-tech/agenthood/commit/8ad05eaccf87c59369df6b6d61984136f831ddd3)), refs #663, #967


### Features

* **members:** add Jev-inspired confidence patterns to mediator and steward ([#935](https://github.com/fworks-tech/agenthood/issues/935)) ([efa16cc](https://github.com/fworks-tech/agenthood/commit/efa16cc7715de1c512db8c64ff09377c8fcebcfe))

# [3.69.0](https://github.com/fworks-tech/agenthood/compare/v3.68.3...v3.69.0) (2026-09-27)


### Features

* **routing:** validate the confidence-gated cascade as a record ([#958](https://github.com/fworks-tech/agenthood/issues/958)) ([1e7bf61](https://github.com/fworks-tech/agenthood/commit/1e7bf614fe212cd41f8db41aaad1da3ab0687e48))
* **skills:** budget the context window at skill activation ([#966](https://github.com/fworks-tech/agenthood/issues/966)) ([726aebb](https://github.com/fworks-tech/agenthood/commit/726aebb409f809e58f7e54d0609d71e38c74a72b)), refs #663

## [3.68.3](https://github.com/fworks-tech/agenthood/compare/v3.68.2...v3.68.3) (2026-09-27)


### Bug Fixes

* **dependabot:** stop the minor-patch group from swallowing 0.x majors, and land the four safe bumps ([#948](https://github.com/fworks-tech/agenthood/issues/948)) ([9fe04e8](https://github.com/fworks-tech/agenthood/commit/9fe04e8daadf82b59a40a501764bf3d527f7b692)), refs #945, #946, #900, #947
* **herald:** dedupe trailing ref pile in the changelog too ([#956](https://github.com/fworks-tech/agenthood/issues/956)) ([96d8eae](https://github.com/fworks-tech/agenthood/commit/96d8eaedae38b2e7ef127adbabc4b837dbb49a94)), refs #949, #948, #946, #900, #947, #945, #1, #953, #954
* **herald:** release notes stop leaking issue refs, changelog stops claiming false closures ([#951](https://github.com/fworks-tech/agenthood/issues/951)) ([73afc34](https://github.com/fworks-tech/agenthood/commit/73afc341a0c72472ea7127094aaef9ed093b7430)), refs #949, #948, #946, #900, #947, #945, #1, #950
* **herald:** stop linkify artifacts corrupting release notes ([#954](https://github.com/fworks-tech/agenthood/issues/954)) ([2280cf8](https://github.com/fworks-tech/agenthood/commit/2280cf8c2caa610ba769bed0b63d375bda43973e)), refs #951, #953, #950

## [3.68.2](https://github.com/fworks-tech/agenthood/compare/v3.68.1...v3.68.2) (2026-09-26)


### Bug Fixes

* **test:** raise the vitest timeout to fix the class, not the symptom ([#934](https://github.com/fworks-tech/agenthood/issues/934)) ([0080126](https://github.com/fworks-tech/agenthood/commit/008012677762d1650e811630e9bc91499835ac88)), refs #927, #914
* **vscode-extension:** hold @types/vscode at the engines.vscode floor ([#927](https://github.com/fworks-tech/agenthood/issues/927)) ([86e61da](https://github.com/fworks-tech/agenthood/commit/86e61da8c02f5e445e14f4eb9aebb374dd82f360)), refs #914

## [3.68.1](https://github.com/fworks-tech/agenthood/compare/v3.68.0...v3.68.1) (2026-09-26)


### Bug Fixes

* **deps-dev:** bump vitest to 5 with the coverage provider and hoist nested mocks ([#925](https://github.com/fworks-tech/agenthood/issues/925)) ([95870be](https://github.com/fworks-tech/agenthood/commit/95870be8ae10a1ee5d1a91832e98bb78bc70c347)), refs #920

# [3.68.0](https://github.com/fworks-tech/agenthood/compare/v3.67.0...v3.68.0) (2026-09-26)


### Bug Fixes

* **deps:** pin tree-sitter-go to 0.23.4 so npm ci resolves without ERESOLVE ([#911](https://github.com/fworks-tech/agenthood/issues/911)) ([4cdd183](https://github.com/fworks-tech/agenthood/commit/4cdd183adf74f7261e1704b15c5d3afe88d2eb19)), refs #910
* **deps:** restore optional peers dropped from the lockfile by [#916](https://github.com/fworks-tech/agenthood/issues/916) ([#924](https://github.com/fworks-tech/agenthood/issues/924)) ([fdf6d40](https://github.com/fworks-tech/agenthood/commit/fdf6d4044ed22320603f4c03b7d85b1d0ac8488c)), refs #910


### Features

* v3.68 Convert & Trust: onboarding, fail-closed skill trust, cost observability ([#913](https://github.com/fworks-tech/agenthood/issues/913)) ([6a96cc8](https://github.com/fworks-tech/agenthood/commit/6a96cc862aeae413db124473d856e397f9f80741)), refs #574, #619, #620, #578, #152, #151, #514, #515, #604, #606, #624, #625, #651, #465

# [3.67.0](https://github.com/fworks-tech/agenthood/compare/v3.66.0...v3.67.0) (2026-09-21)


### Features

* **health:** probe providers with a real request ([#905](https://github.com/fworks-tech/agenthood/issues/905)) ([6e7d0db](https://github.com/fworks-tech/agenthood/commit/6e7d0db795189134c4718fcc924fc8bcfa9e91f2))
* **llm:** configurable per-request timeout for provider calls ([#903](https://github.com/fworks-tech/agenthood/issues/903)) ([c8c77cb](https://github.com/fworks-tech/agenthood/commit/c8c77cb405edc32073edce4042871d69a388214a))
* **memory:** add ttl option to short-term memory, prune residual signals on record ([#906](https://github.com/fworks-tech/agenthood/issues/906)) ([2e95210](https://github.com/fworks-tech/agenthood/commit/2e952100a5ec961b0f116eafca1578eff691dcb6))
* **safety:** enforce allowed-tools from SKILL.md frontmatter ([#904](https://github.com/fworks-tech/agenthood/issues/904)) ([cbbe169](https://github.com/fworks-tech/agenthood/commit/cbbe1694148152b70d6fa9525eb454934c25d3cb))

# [3.66.0](https://github.com/fworks-tech/agenthood/compare/v3.65.2...v3.66.0) (2026-09-20)


### Bug Fixes

* **ci:** reviewer empty-tree range ([#815](https://github.com/fworks-tech/agenthood/issues/815)) ([#888](https://github.com/fworks-tech/agenthood/issues/888)) ([d49914c](https://github.com/fworks-tech/agenthood/commit/d49914c6e78f551e64c4eef28d260edbe67fb270))
* **docs:** correct non-existent member references and tool vocabulary ([#897](https://github.com/fworks-tech/agenthood/issues/897)) ([ac164a2](https://github.com/fworks-tech/agenthood/commit/ac164a29b6f3b76b6eb407e4d83990b37d380413)), refs #790


### Features

* **cli:** --json flag with pino structured logging ([#647](https://github.com/fworks-tech/agenthood/issues/647)) ([#892](https://github.com/fworks-tech/agenthood/issues/892)) ([d16a2e4](https://github.com/fworks-tech/agenthood/commit/d16a2e4f1c81259b138f6efeb4f3d67082cb1654)), refs #646
* **cli:** add shared CLI error formatter with consistent exit codes ([#891](https://github.com/fworks-tech/agenthood/issues/891)) ([9d03b2d](https://github.com/fworks-tech/agenthood/commit/9d03b2dba537013935f448fb5477005681e5330f)), refs #646
* **create:** scaffold new skills from a template ([#879](https://github.com/fworks-tech/agenthood/issues/879)) ([a04ed94](https://github.com/fworks-tech/agenthood/commit/a04ed94a89d582ab9b81a57f70f6f3e0c627118d)), refs #602
* **diff:** show drift between installed members and lockfile ([#876](https://github.com/fworks-tech/agenthood/issues/876)) ([d8c021f](https://github.com/fworks-tech/agenthood/commit/d8c021fbdbd55166d907b0a52409fdb86dee3f47)), refs #664
* **eject:** sweep lockfiles alongside artifacts ([#874](https://github.com/fworks-tech/agenthood/issues/874)) ([e9efcdd](https://github.com/fworks-tech/agenthood/commit/e9efcddb4831ca17d0dd64f1a4487b631d8a5b4b)), refs #650
* **init:** add --ci for non-interactive setup with --runtime and --members ([#882](https://github.com/fworks-tech/agenthood/issues/882)) ([bc086e1](https://github.com/fworks-tech/agenthood/commit/bc086e1d50269970d52760efe82b0139825f4a91)), refs #673, #761
* **init:** add --target flag for cross-client compatibility ([#662](https://github.com/fworks-tech/agenthood/issues/662)) ([#895](https://github.com/fworks-tech/agenthood/issues/895)) ([699632a](https://github.com/fworks-tech/agenthood/commit/699632a91a4f6b926768cd2f57579d458db820b5))
* **init:** create .agents/skills/ as primary cross-client location ([#654](https://github.com/fworks-tech/agenthood/issues/654)) ([#894](https://github.com/fworks-tech/agenthood/issues/894)) ([ccaaf12](https://github.com/fworks-tech/agenthood/commit/ccaaf121b87ead657ab7fd13b1f452ec558efb65))
* **init:** prompt before overwriting an existing setup ([#873](https://github.com/fworks-tech/agenthood/issues/873)) ([30bf08a](https://github.com/fworks-tech/agenthood/commit/30bf08a0dc29dfa9504f644bb6265d0bedad521c)), refs #643
* **list:** show token counts and context budget ([#875](https://github.com/fworks-tech/agenthood/issues/875)) ([d21da8a](https://github.com/fworks-tech/agenthood/commit/d21da8a21474a27d46493b2b44bfbd37ed43204d)), refs #657
* **remove:** clean uninstall with lock pruning ([#877](https://github.com/fworks-tech/agenthood/issues/877)) ([df6df38](https://github.com/fworks-tech/agenthood/commit/df6df3832425d8871e47c075fbde86bc0bb26ded)), refs #590
* **run:** add --sandbox flag with strict local profile ([#880](https://github.com/fworks-tech/agenthood/issues/880)) ([f6576d9](https://github.com/fworks-tech/agenthood/commit/f6576d9a5d8c61adbaa7ed8e005edc44e7bd7398)), refs #665
* **sandbox:** add Docker container isolation detection ([#884](https://github.com/fworks-tech/agenthood/issues/884)) ([#896](https://github.com/fworks-tech/agenthood/issues/896)) ([85ce637](https://github.com/fworks-tech/agenthood/commit/85ce6376751621959c7ab809cd07a4f534a8e517))
* **skills:** discover skills in bare skills/ directory ([#642](https://github.com/fworks-tech/agenthood/issues/642)) ([#893](https://github.com/fworks-tech/agenthood/issues/893)) ([401e24a](https://github.com/fworks-tech/agenthood/commit/401e24ac626106521e24ef7b043151ae609ec939))
* **upgrade:** self-upgrade agenthood with config backup ([#881](https://github.com/fworks-tech/agenthood/issues/881)) ([4a9290b](https://github.com/fworks-tech/agenthood/commit/4a9290bd61b37670a2f023ec0e62c883f6defe8c)), refs #667

## [3.65.2](https://github.com/fworks-tech/agenthood/compare/v3.65.1...v3.65.2) (2026-09-18)


### Bug Fixes

* **llm:** wrap tools in OpenAI function shape for chat-completions providers ([#860](https://github.com/fworks-tech/agenthood/issues/860)) ([bde8acc](https://github.com/fworks-tech/agenthood/commit/bde8acc5abfc5f31aeb672c1e61202190fc083ff))

## [3.65.1](https://github.com/fworks-tech/agenthood/compare/v3.65.0...v3.65.1) (2026-09-17)


### Bug Fixes

* **ci:** poll npm registry instead of fixed sleep in release verify ([#857](https://github.com/fworks-tech/agenthood/issues/857)) ([b4a30bd](https://github.com/fworks-tech/agenthood/commit/b4a30bdebde9f777ab331e4c1631ce77741bfef1)), refs #856

# [3.65.0](https://github.com/fworks-tech/agenthood/compare/v3.64.3...v3.65.0) (2026-09-17)


### Bug Fixes

* **ci:** gate ritual matrix entries in a step instead of job if ([#855](https://github.com/fworks-tech/agenthood/issues/855)) ([86656c2](https://github.com/fworks-tech/agenthood/commit/86656c23838fb034c679d65e87a605aee1111588)), refs #854


### Features

* **eval:** cross-provider comparison with repeatable --provider flags ([#849](https://github.com/fworks-tech/agenthood/issues/849)) ([dbbbc6a](https://github.com/fworks-tech/agenthood/commit/dbbbc6ac1c99606a6a743fe3cf675d2097cf7ef9))

## [3.64.3](https://github.com/fworks-tech/agenthood/compare/v3.64.2...v3.64.3) (2026-09-17)


### Bug Fixes

* **ci:** cross-check blocking verdicts against listed findings ([#851](https://github.com/fworks-tech/agenthood/issues/851)) ([6b90eba](https://github.com/fworks-tech/agenthood/commit/6b90ebaecab0067001f1902ffe7efbda0ff07856))

## [3.64.2](https://github.com/fworks-tech/agenthood/compare/v3.64.1...v3.64.2) (2026-09-17)


### Bug Fixes

* **llm:** runtime stream guard and structured provider logging ([#847](https://github.com/fworks-tech/agenthood/issues/847)) ([629a8f3](https://github.com/fworks-tech/agenthood/commit/629a8f34f48f186f21fd6589de8688eda94a36ae)), refs #323, #322

## [3.64.1](https://github.com/fworks-tech/agenthood/compare/v3.64.0...v3.64.1) (2026-09-17)


### Bug Fixes

* **skills:** harden agenthood install against SSRF and path traversal ([#843](https://github.com/fworks-tech/agenthood/issues/843)) ([2213837](https://github.com/fworks-tech/agenthood/commit/2213837682cff02de65664f96dd1c600a95c856e)), refs #833, #842

# [3.64.0](https://github.com/fworks-tech/agenthood/compare/v3.63.3...v3.64.0) (2026-09-16)


### Features

* **skills:** include packaged tool skills in runtime catalog ([#833](https://github.com/fworks-tech/agenthood/issues/833)) ([807c827](https://github.com/fworks-tech/agenthood/commit/807c827910056765f2ba1bea244f63cacbc59b57)), refs #832

## [3.63.3](https://github.com/fworks-tech/agenthood/compare/v3.63.2...v3.63.3) (2026-09-12)


### Bug Fixes

* **verify:** narrow placeholder scan to marker form and skip code spans ([#830](https://github.com/fworks-tech/agenthood/issues/830)) ([aa42b57](https://github.com/fworks-tech/agenthood/commit/aa42b57f80716d04a7130173ddfd9a9e0d364ffc)), refs #816, #753

## [3.63.2](https://github.com/fworks-tech/agenthood/compare/v3.63.1...v3.63.2) (2026-09-12)


### Bug Fixes

* **scripts:** drop removed marked options for v15/v18 compat ([#824](https://github.com/fworks-tech/agenthood/issues/824)) ([e16f762](https://github.com/fworks-tech/agenthood/commit/e16f7622d74db63e3a761af6135b086ee825c521))

## [3.63.1](https://github.com/fworks-tech/agenthood/compare/v3.63.0...v3.63.1) (2026-09-09)


### Bug Fixes

* **release:** route herald compute through a file, keep stdout json-only ([62424e6](https://github.com/fworks-tech/agenthood/commit/62424e66cbaa42586b901d2d15ef1b2e22541c07))
* **release:** untrack the herald notes artifact, keep the changelog-derived view ([875b7c1](https://github.com/fworks-tech/agenthood/commit/875b7c1227b3f9556e9880ccd72c18eaed53292b))

# [3.63.0](https://github.com/fworks-tech/agenthood/compare/v3.62.0...v3.63.0) (2026-09-09)


### Bug Fixes

* **cost:** add missing afterEach import and update docs ([b4b8f11](https://github.com/fworks-tech/agenthood/commit/b4b8f11ca6bd1b23591d8a8c73febd7b41867747))
* **cost:** remove unused vars, fix require(), simplify tests ([97f7f07](https://github.com/fworks-tech/agenthood/commit/97f7f07724d7ac1a569fb908cac6cc7eb119d8fb))
* **release:** keep semantic-release peer and install before pending check ([a493fed](https://github.com/fworks-tech/agenthood/commit/a493fed5029d3384b13703607e0442c7779a260d))
* **vitest:** exclude cost command from coverage gate ([38a595c](https://github.com/fworks-tech/agenthood/commit/38a595c974a8e33f14f103f7b58fe0d30b873484))


### Features

* **cli:** add cost command with per-provider/per-member breakdown ([#676](https://github.com/fworks-tech/agenthood/issues/676)) ([f92ccc4](https://github.com/fworks-tech/agenthood/commit/f92ccc4ecd153c22b3a67fab1b011ef37ecd85df))
* **cli:** add doctor command for comprehensive diagnostics ([8da19ee](https://github.com/fworks-tech/agenthood/commit/8da19ee847d45980325878bcb5db297da2f4eb3f))
* **cli:** add rotate-key command for API key rotation with hot-reload ([#678](https://github.com/fworks-tech/agenthood/issues/678)) ([#784](https://github.com/fworks-tech/agenthood/issues/784)) ([aeb7236](https://github.com/fworks-tech/agenthood/commit/aeb72366f63890f46312f8c7e0a8d3e5f4261de8))
* **rituals:** implement ritual command and scheduled rituals workflow ([#794](https://github.com/fworks-tech/agenthood/issues/794)) ([a08155a](https://github.com/fworks-tech/agenthood/commit/a08155aeaa9b5fc42b076cd0d810d233f12d83c4))
* **skills:** add integrity verification to SkillDiscovery on load ([#658](https://github.com/fworks-tech/agenthood/issues/658)) ([#785](https://github.com/fworks-tech/agenthood/issues/785)) ([27d5963](https://github.com/fworks-tech/agenthood/commit/27d5963c179f231c38c04c9ccf66a285902019c3))
* **verify:** add --conflicts flag for overlapping skill-description detection ([3cb1b83](https://github.com/fworks-tech/agenthood/commit/3cb1b83970366d2c7eabc7a0da4abd17d91dc85d))

# [3.62.0](https://github.com/fworks-tech/agenthood/compare/v3.61.0...v3.62.0) (2026-09-09)


### Bug Fixes

* **deps:** bump js-yaml 4.3.1 → 4.3.2 in vscode-extension ([#781](https://github.com/fworks-tech/agenthood/issues/781)) ([49d5c0b](https://github.com/fworks-tech/agenthood/commit/49d5c0b950f31937740497e51614b54d0e3d9abf))


### Features

* **evals:** add description optimization command ([#584](https://github.com/fworks-tech/agenthood/issues/584)) ([#779](https://github.com/fworks-tech/agenthood/issues/779)) ([a7daa68](https://github.com/fworks-tech/agenthood/commit/a7daa689a9e28dab19a7ea4f8792abaee1a5a2f3))

# [3.61.0](https://github.com/fworks-tech/agenthood/compare/v3.60.0...v3.61.0) (2026-09-09)


### Features

* **evals:** add blind A/B comparison with significance testing ([#778](https://github.com/fworks-tech/agenthood/issues/778)) ([786ad9c](https://github.com/fworks-tech/agenthood/commit/786ad9ceab8ebcc4f2c4694938a2c380cbc125d4)), refs #558
* **members:** validate skill output against declared format pattern ([#774](https://github.com/fworks-tech/agenthood/issues/774)) ([ca41314](https://github.com/fworks-tech/agenthood/commit/ca413146ec89d9f45f08305440c5c55cc03ab113)), refs #594

# [3.60.0](https://github.com/fworks-tech/agenthood/compare/v3.59.2...v3.60.0) (2026-09-08)


### Features

* **evals:** add skill regression testing with iteration tracking and convergence detection ([#775](https://github.com/fworks-tech/agenthood/issues/775)) ([7de2da8](https://github.com/fworks-tech/agenthood/commit/7de2da8d7b4ed997392e8f8030b2db073f30755c)), refs #562

## [3.59.2](https://github.com/fworks-tech/agenthood/compare/v3.59.1...v3.59.2) (2026-09-08)


### Bug Fixes

* **packaging:** export dist/checkpoint/RunCheckpoint.js for host CheckpointStore use ([#772](https://github.com/fworks-tech/agenthood/issues/772)) ([4a53742](https://github.com/fworks-tech/agenthood/commit/4a537429caded207ccb4f554b7d902aef429bc7c)), refs #771

## [3.59.1](https://github.com/fworks-tech/agenthood/compare/v3.59.0...v3.59.1) (2026-09-08)


### Bug Fixes

* **runtime:** resume restores loop state and answers the pending ask_human call ([#768](https://github.com/fworks-tech/agenthood/issues/768)) ([ca3546b](https://github.com/fworks-tech/agenthood/commit/ca3546bbccc3acc3b7a5d15df480823b2056d5b0)), refs #767

# [3.59.0](https://github.com/fworks-tech/agenthood/compare/v3.58.0...v3.59.0) (2026-09-08)


### Features

* **runtime:** accept an injectable CheckpointStore for host-managed persistence ([#766](https://github.com/fworks-tech/agenthood/issues/766)) ([19e124a](https://github.com/fworks-tech/agenthood/commit/19e124ab4bf93c75368443b14d117ce9bc80be0e)), refs #764

# [3.57.0](https://github.com/fworks-tech/agenthood/compare/v3.56.6...v3.57.0) (2026-09-08)


### Features

* **evals:** add assertion-based output grading to the eval harness ([#763](https://github.com/fworks-tech/agenthood/issues/763)) ([c52143c](https://github.com/fworks-tech/agenthood/commit/c52143c4abb7de578c65df226ba54aa321ed2aca)), refs #559

## [3.56.6](https://github.com/fworks-tech/agenthood/compare/v3.56.5...v3.56.6) (2026-09-07)


### Bug Fixes

* **ci:** tolerate whitespace before the decision marker's --> ([#757](https://github.com/fworks-tech/agenthood/issues/757)) ([65e37f2](https://github.com/fworks-tech/agenthood/commit/65e37f220e971d38a4847a1cbd5ce9baddc10e90)), refs #755, #756

## [3.56.5](https://github.com/fworks-tech/agenthood/compare/v3.56.4...v3.56.5) (2026-09-07)


### Bug Fixes

* **llm:** import chain providers concurrently to stop cold-start timeouts ([#754](https://github.com/fworks-tech/agenthood/issues/754)) ([a4ba0b4](https://github.com/fworks-tech/agenthood/commit/a4ba0b4ea2a85f2b5a588c2c7ed5d6a27e5d0b53)), refs #465

## [3.56.4](https://github.com/fworks-tech/agenthood/compare/v3.56.3...v3.56.4) (2026-09-07)


### Bug Fixes

* **verify:** unify member-path resolution and add a lockfile CI integrity gate ([#752](https://github.com/fworks-tech/agenthood/issues/752)) ([43ce288](https://github.com/fworks-tech/agenthood/commit/43ce288acebac941500306e04f528695626979b2)), refs #740

## [3.56.3](https://github.com/fworks-tech/agenthood/compare/v3.56.2...v3.56.3) (2026-09-07)


### Bug Fixes

* **react-loop:** emit tool.approval instead of a duplicate tool.called ([#751](https://github.com/fworks-tech/agenthood/issues/751)) ([fe77e39](https://github.com/fworks-tech/agenthood/commit/fe77e396d3fac93b44f2c6ac34e086f92be43c5e)), refs #748

## [3.56.2](https://github.com/fworks-tech/agenthood/compare/v3.56.1...v3.56.2) (2026-09-07)


### Bug Fixes

* **skills:** strip UTF-8 BOM so frontmatter parses on Windows-authored files ([#750](https://github.com/fworks-tech/agenthood/issues/750)) ([33d4259](https://github.com/fworks-tech/agenthood/commit/33d425959947ba88e78465458f8b8b75e70e8cce)), refs #563

## [3.56.1](https://github.com/fworks-tech/agenthood/compare/v3.56.0...v3.56.1) (2026-09-07)


### Bug Fixes

* **exports:** re-expose ./dist/llm and ./dist/core for programmatic consumers ([#749](https://github.com/fworks-tech/agenthood/issues/749)) ([f663c82](https://github.com/fworks-tech/agenthood/commit/f663c82ce0973010a9ed3c27c951614b80ed72ba)), refs #637, #739

# [3.56.0](https://github.com/fworks-tech/agenthood/compare/v3.55.7...v3.56.0) (2026-09-07)


### Features

* **skill:** validate SKILL.md against the agentskills.io spec ([#746](https://github.com/fworks-tech/agenthood/issues/746)) ([0c408f8](https://github.com/fworks-tech/agenthood/commit/0c408f8aff0ccdef609c1a722dd159d0b9c98f1b)), refs #634

## [3.55.7](https://github.com/fworks-tech/agenthood/compare/v3.55.6...v3.55.7) (2026-09-07)


### Bug Fixes

* **skill:** converge lockfile regeneration and make --update-lock actually work ([#745](https://github.com/fworks-tech/agenthood/issues/745)) ([3070ad4](https://github.com/fworks-tech/agenthood/commit/3070ad447d1842ffd70d27fb60e18739aaa669c1)), refs #635

## [3.55.6](https://github.com/fworks-tech/agenthood/compare/v3.55.5...v3.55.6) (2026-09-07)


### Bug Fixes

* **core:** graceful SIGINT shutdown for long-running agent sessions ([#744](https://github.com/fworks-tech/agenthood/issues/744)) ([8acc5da](https://github.com/fworks-tech/agenthood/commit/8acc5dad6dd809bd36a475e7a783e8bea58c816c)), refs #633

## [3.55.5](https://github.com/fworks-tech/agenthood/compare/v3.55.4...v3.55.5) (2026-09-07)


### Bug Fixes

* **security:** delimit untrusted task and tool output against prompt injection ([#743](https://github.com/fworks-tech/agenthood/issues/743)) ([3ff9cca](https://github.com/fworks-tech/agenthood/commit/3ff9cca22da90e4edd8ea5b75ba50cd7ec2aaa58)), refs #632

## [3.55.4](https://github.com/fworks-tech/agenthood/compare/v3.55.3...v3.55.4) (2026-09-07)


### Bug Fixes

* **security:** broaden SafetyGuard catastrophic command patterns ([#742](https://github.com/fworks-tech/agenthood/issues/742)) ([48b7600](https://github.com/fworks-tech/agenthood/commit/48b76000509fa6f94ec72c9064debe0be2dea897)), refs #637

## [3.55.3](https://github.com/fworks-tech/agenthood/compare/v3.55.2...v3.55.3) (2026-09-07)


### Bug Fixes

* **llm:** redact secrets from outbound provider requests ([#741](https://github.com/fworks-tech/agenthood/issues/741)) ([719fa92](https://github.com/fworks-tech/agenthood/commit/719fa92ba438c571eb9f9bae8e72d41f9150180f)), refs #631

## [3.55.2](https://github.com/fworks-tech/agenthood/compare/v3.55.1...v3.55.2) (2026-09-07)


### Bug Fixes

* send x-opencode-session header for all OpenCode requests ([#738](https://github.com/fworks-tech/agenthood/issues/738)) ([0a30c7b](https://github.com/fworks-tech/agenthood/commit/0a30c7b0435a63b73422b1f7a30bd8f464464388))

## [3.55.1](https://github.com/fworks-tech/agenthood/compare/v3.55.0...v3.55.1) (2026-09-07)


### Bug Fixes

* add x-opencode-session header for OpenCode Go tier ([#736](https://github.com/fworks-tech/agenthood/issues/736)) ([eb57f80](https://github.com/fworks-tech/agenthood/commit/eb57f80eecf2141fd3cae9912b6bef92bfcdd290))

# [3.55.0](https://github.com/fworks-tech/agenthood/compare/v3.54.0...v3.55.0) (2026-09-07)


### Features

* **registry:** add SkillRegistryClient, search, and upgrade commands ([#729](https://github.com/fworks-tech/agenthood/issues/729)) ([36abcc9](https://github.com/fworks-tech/agenthood/commit/36abcc9651a0dd87f0f574b187b042923522be98))

# [3.54.0](https://github.com/fworks-tech/agenthood/compare/v3.53.0...v3.54.0) (2026-09-07)


### Features

* **provisioning:** add RemoteSkillSource for URL/git fetching with caching ([#728](https://github.com/fworks-tech/agenthood/issues/728)) ([864c765](https://github.com/fworks-tech/agenthood/commit/864c7654b8b0dc6d7d33a0338caf7986cda6899e))
* **trajectory:** add TrajectoryStore and trace visualize/diff subcommands ([#727](https://github.com/fworks-tech/agenthood/issues/727)) ([9dcd452](https://github.com/fworks-tech/agenthood/commit/9dcd4527e41d42b56b0b80e5d3819ee338c3a8a9))

# [3.53.0](https://github.com/fworks-tech/agenthood/compare/v3.52.0...v3.53.0) (2026-09-07)


### Features

* **interactive:** add --interactive flag for human-in-the-loop confirmation ([#726](https://github.com/fworks-tech/agenthood/issues/726)) ([ced64af](https://github.com/fworks-tech/agenthood/commit/ced64af1d9379ca4f5b4fcc0278aa0b87d7cb628))

# [3.52.0](https://github.com/fworks-tech/agenthood/compare/v3.51.0...v3.52.0) (2026-09-07)


### Features

* **logs:** add --tail and --follow flags to log command ([#725](https://github.com/fworks-tech/agenthood/issues/725)) ([8c38005](https://github.com/fworks-tech/agenthood/commit/8c38005051399310611e5a5d6bd2db5f0ebf29a0))

# [3.51.0](https://github.com/fworks-tech/agenthood/compare/v3.50.0...v3.51.0) (2026-09-07)


### Features

* **cli:** add agenthood completion command for bash/zsh/fish ([#724](https://github.com/fworks-tech/agenthood/issues/724)) ([2b167b9](https://github.com/fworks-tech/agenthood/commit/2b167b9f613b077cd71c613177c27137a8c11b11))

# [3.50.0](https://github.com/fworks-tech/agenthood/compare/v3.49.0...v3.50.0) (2026-09-07)


### Features

* **debug:** add --debug flag for LLM request/response logging ([#723](https://github.com/fworks-tech/agenthood/issues/723)) ([f78ff03](https://github.com/fworks-tech/agenthood/commit/f78ff03cf37552ab7f1c7f82a1a0834ab32c91f4))

# [3.49.0](https://github.com/fworks-tech/agenthood/compare/v3.48.0...v3.49.0) (2026-09-05)


### Features

* **checkpoint:** add run checkpoint persistence and --resume flag ([#722](https://github.com/fworks-tech/agenthood/issues/722)) ([c02a1c3](https://github.com/fworks-tech/agenthood/commit/c02a1c3b3dd3a122cc290df98e1d6c32e6aa5e1c))

# [3.48.0](https://github.com/fworks-tech/agenthood/compare/v3.47.0...v3.48.0) (2026-09-05)


### Bug Fixes

* **install:** use execFileSync to prevent shell injection ([d5efc0a](https://github.com/fworks-tech/agenthood/commit/d5efc0ad015613dc9a33767789bbae80331ff1e5))


### Features

* **cli:** add publish command and --dry-run for install ([47fd803](https://github.com/fworks-tech/agenthood/commit/47fd803092efca22ffc34a1e21fe60cff2ccfa2a))

# [3.47.0](https://github.com/fworks-tech/agenthood/compare/v3.46.0...v3.47.0) (2026-09-05)


### Bug Fixes

* **mcp:** extract handlers, pin dep, update docs ([764f00e](https://github.com/fworks-tech/agenthood/commit/764f00eaa4928748e96ff8e3fc78604d7b3553d0))


### Features

* **mcp:** add MCP server to expose skills as tools ([adb99c7](https://github.com/fworks-tech/agenthood/commit/adb99c7337c260cbde24f433687f855855e0faca))

# [3.46.0](https://github.com/fworks-tech/agenthood/compare/v3.45.0...v3.46.0) (2026-09-05)


### Features

* **cli:** add install command for skills from URLs and git repos ([878d4f6](https://github.com/fworks-tech/agenthood/commit/878d4f68ffcd18ab63310a5e34426d3acd3e692d))
* **skills:** add quality tiers (official, community, experimental) with visual indicators ([b0036f2](https://github.com/fworks-tech/agenthood/commit/b0036f2b3573a5b398611d8eff962bf7213914e3))

# [3.45.0](https://github.com/fworks-tech/agenthood/compare/v3.44.0...v3.45.0) (2026-09-05)


### Features

* **config:** switch default model from deepseek-v4-flash to mimo-v2.5 ([#686](https://github.com/fworks-tech/agenthood/issues/686)) ([ce16703](https://github.com/fworks-tech/agenthood/commit/ce167035612282aadfe8f0250d160c75b98a7459))

# [3.44.0](https://github.com/fworks-tech/agenthood/compare/v3.43.0...v3.44.0) (2026-09-05)


### Features

* **ci:** dedupe analysis comments and post inline review findings ([#684](https://github.com/fworks-tech/agenthood/issues/684)) ([a01271b](https://github.com/fworks-tech/agenthood/commit/a01271b0775e6f09d06d9b359a07fd74c4a34bef))

# [3.43.0](https://github.com/fworks-tech/agenthood/compare/v3.42.0...v3.43.0) (2026-09-05)


### Features

* **plugin:** add official opencode plugin entry with member-run tool ([#629](https://github.com/fworks-tech/agenthood/issues/629)) ([6ebae81](https://github.com/fworks-tech/agenthood/commit/6ebae81fbacfdab40588d89490c597791305566c))

# [3.42.0](https://github.com/fworks-tech/agenthood/compare/v3.41.1...v3.42.0) (2026-09-04)


### Features

* **logging:** add structured log API and agenthood log command on trace store ([#507](https://github.com/fworks-tech/agenthood/issues/507)) ([e5bbd52](https://github.com/fworks-tech/agenthood/commit/e5bbd5204f8a819f3cceba9894edd4b9ef88162a))

## [3.41.1](https://github.com/fworks-tech/agenthood/compare/v3.41.0...v3.41.1) (2026-09-04)


### Bug Fixes

* **security:** surface absent-lockfile and missing-skill integrity states ([#506](https://github.com/fworks-tech/agenthood/issues/506)) ([acc0b95](https://github.com/fworks-tech/agenthood/commit/acc0b95c3f91d67dd64edd5d67a3bbc72838839b))

# [3.41.0](https://github.com/fworks-tech/agenthood/compare/v3.40.0...v3.41.0) (2026-09-03)


### Features

* **hitl:** ask_human park primitive with test stub provider ([#502](https://github.com/fworks-tech/agenthood/issues/502)) ([7e02577](https://github.com/fworks-tech/agenthood/commit/7e025772045044670835f97d4415b5c2763691ea))

# [3.40.0](https://github.com/fworks-tech/agenthood/compare/v3.39.2...v3.40.0) (2026-09-03)


### Features

* **hitl:** add ask_human park primitive for park-and-resume hosts ([#501](https://github.com/fworks-tech/agenthood/issues/501)) ([fed6d76](https://github.com/fworks-tech/agenthood/commit/fed6d761fd8b3e554bafdb52e8ef98128ac43610)), refs #496

## [3.39.2](https://github.com/fworks-tech/agenthood/compare/v3.39.1...v3.39.2) (2026-09-01)


### Bug Fixes

* **llm:** harden provider failover priority, per-entry keys and cheap retry ([7ab930d](https://github.com/fworks-tech/agenthood/commit/7ab930db3ecbc3ce05922b7f5dba19304f7c5571))

## [3.39.1](https://github.com/fworks-tech/agenthood/compare/v3.39.0...v3.39.1) (2026-08-30)


### Bug Fixes

* **agenthood:** correct agent count 19 -> 20 in package description ([cd977b3](https://github.com/fworks-tech/agenthood/commit/cd977b3b291f2e931c7580414baef76ac11f4319))

# [3.39.0](https://github.com/fworks-tech/agenthood/compare/v3.38.1...v3.39.0) (2026-08-30)


### Bug Fixes

* **llm:** remove unused name parameter in stream callback ([10879b9](https://github.com/fworks-tech/agenthood/commit/10879b9de17152bfb2542c8f506ddd3b786770a2))
* **llm:** use announce() in complete() for consistent logging ([192f772](https://github.com/fworks-tech/agenthood/commit/192f772a9b538ce2ddc6b2e3d698724902d3375b))


### Features

* **runtime:** add RunEventBus tests and enrich reasoning telemetry ([96d5478](https://github.com/fworks-tech/agenthood/commit/96d54780afa2daf273e1eb983de65e6a1db42ea8)), refs #474

## [3.38.1](https://github.com/fworks-tech/agenthood/compare/v3.38.0...v3.38.1) (2026-08-30)


### Bug Fixes

* **audit:** fail-closed tool gating, testable filter, and doc reconciliation ([7001ae3](https://github.com/fworks-tech/agenthood/commit/7001ae30178ce92c99ff91c1fceb19127c367cd9))
* **audit:** harden audit filter against array and bad vulnerabilities shape ([65863e1](https://github.com/fworks-tech/agenthood/commit/65863e100106d948803cdc5803fadf283a3ce54c))
* **ci:** exempt npm ecosystem tools from dependency audit ([8608af8](https://github.com/fworks-tech/agenthood/commit/8608af8dad9c3fc35bc56841e522780e59af628c))
* **ci:** fail closed on empty-node advisories in audit gate ([e98b892](https://github.com/fworks-tech/agenthood/commit/e98b892ab03dc20da7f725e5f09f87da8675468f))
* **ci:** restore mixed-node advisory reporting in audit gate ([722e49f](https://github.com/fworks-tech/agenthood/commit/722e49fea338e36789cbe740b7bd3bd63c45459f))
* **members:** address auditor and reviewer findings on member tool gating ([f0fdc32](https://github.com/fworks-tech/agenthood/commit/f0fdc328c654ee8e1ebb8a2bfdbd61b49e1118a1))
* **members:** prevent LLM from echoing SKILL.md content in responses ([364c1a8](https://github.com/fworks-tech/agenthood/commit/364c1a86782d5c4eeeba1be3723d4176ed0a491e)), refs #473
* **review:** address reviewer warnings on 6906423 ([c1422f9](https://github.com/fworks-tech/agenthood/commit/c1422f90d68a3fbc84542c74b79a1cd7c40d2538))
* **review:** sync institutional-knowledge steps 2/4 with oracle and harden audit filter ([b3f5425](https://github.com/fworks-tech/agenthood/commit/b3f5425b06b114e06eefd3a0f58ce01915583ff2))

# [3.38.0](https://github.com/fworks-tech/agenthood/compare/v3.37.1...v3.38.0) (2026-08-21)


### Bug Fixes

* **ci:** remove stray Githubfx gitlink that broke CI checkout ([#483](https://github.com/fworks-tech/agenthood/issues/483)) ([4e53cc8](https://github.com/fworks-tech/agenthood/commit/4e53cc8cb3c33ef5a4e7166162e9056a1207fb30))


### Features

* **members:** reframe steward load routing and add mediator ([#482](https://github.com/fworks-tech/agenthood/issues/482)) ([7c22904](https://github.com/fworks-tech/agenthood/commit/7c2290449d501021c5a61441d92f68e09db31a3b)), refs #474

## [3.37.1](https://github.com/fworks-tech/agenthood/compare/v3.37.0...v3.37.1) (2026-08-21)


### Bug Fixes

* **core:** clean up MemberAgent delegation smell and sanitize mailman ([#469](https://github.com/fworks-tech/agenthood/issues/469)) ([1a209ae](https://github.com/fworks-tech/agenthood/commit/1a209aebd3cb854bff9af876980d39663bbceeab))

# [3.37.0](https://github.com/fworks-tech/agenthood/compare/v3.36.0...v3.37.0) (2026-08-20)


### Features

* **skills:** add conversational style section to all Society members ([#463](https://github.com/fworks-tech/agenthood/issues/463)) ([ca618d4](https://github.com/fworks-tech/agenthood/commit/ca618d44396b86d1d0434c4552bdf8a0e9217bf2))

# [3.36.0](https://github.com/fworks-tech/agenthood/compare/v3.35.1...v3.36.0) (2026-08-20)


### Bug Fixes

* **core:** require distinct markers before propagation fires ([8621b53](https://github.com/fworks-tech/agenthood/commit/8621b5334867e5a9efc8836e07a2fb89dc09fbd4))
* **security:** complete runtime split, flatten delegation nesting, and escape user_query boundary ([d43cd1b](https://github.com/fworks-tech/agenthood/commit/d43cd1bfe8e9890b762e9a7ef479929d86c636d8))


### Features

* **agents:** add mind virus immunity warning to system prompts ([cdeedf8](https://github.com/fworks-tech/agenthood/commit/cdeedf85f3f744568dacb78b32d9ca036c6797fd))
* **core:** add injection-time SKILL.md integrity check ([41faff5](https://github.com/fworks-tech/agenthood/commit/41faff55408234b1beecbe76146fc6b5442f98d4))
* **core:** add viral-persona and propagation anomaly signals ([23d66b2](https://github.com/fworks-tech/agenthood/commit/23d66b22ea60c3d1e47f4f3de8bf908f7b6ca56d))
* **security:** complete mind virus defense: corrupt lockfile handling, marker clamp, redaction default, and test coverage for 461 fixes ([44b97ce](https://github.com/fworks-tech/agenthood/commit/44b97ce4af25122366dea395b9536880160dfb28))
* **tools:** forbid message propagation in delegated tasks ([9f57f32](https://github.com/fworks-tech/agenthood/commit/9f57f327172dac5fc8d19d9d1a36bb6f36de2d20))

## [3.35.1](https://github.com/fworks-tech/agenthood/compare/v3.35.0...v3.35.1) (2026-08-19)


### Bug Fixes

* **milestones:** leave CHANGELOG.md and release notes to semantic-release ([f613b56](https://github.com/fworks-tech/agenthood/commit/f613b561f72f2aa4de787a825eb04a43863838fa))

# [3.35.0](https://github.com/fworks-tech/agenthood/compare/v3.34.1...v3.35.0) (2026-08-16)


### Features

* **skills:** merge Copilot review, readme, api-doc, and unit-test patterns into existing members ([#449](https://github.com/fworks-tech/agenthood/issues/449)) ([3cecb97](https://github.com/fworks-tech/agenthood/commit/3cecb9721f46da5d333e3816871c0863acad1594))
* **skills:** port bug-fix-teammate, cleanup-specialist, pull-request-assistant from Copilot library ([#447](https://github.com/fworks-tech/agenthood/issues/447)) ([97f7df9](https://github.com/fworks-tech/agenthood/commit/97f7df9a6952ad8c3b54d0a5d18b013a26e9911a))
* **skills:** port concept-explainer, issue-manager, onboarding-plan from Copilot library ([#445](https://github.com/fworks-tech/agenthood/issues/445)) ([a774db4](https://github.com/fworks-tech/agenthood/commit/a774db449815295fe8bb90b0f9463f9853eab173))
* **skills:** port implementation-planner, debugging-tutor, accessibility-auditor from Copilot library ([#446](https://github.com/fworks-tech/agenthood/issues/446)) ([b5df0f1](https://github.com/fworks-tech/agenthood/commit/b5df0f1f933d4212975f594ea1ce51ed4df9a307))
* **skills:** port remember skill from deepagents ([#448](https://github.com/fworks-tech/agenthood/issues/448)) ([5973b28](https://github.com/fworks-tech/agenthood/commit/5973b28956b8faa2eb1023b5c4d5b1a875ecc667))

## [3.34.1](https://github.com/fworks-tech/agenthood/compare/v3.34.0...v3.34.1) (2026-08-16)


### Bug Fixes

* resolve auditor follow-up warnings for scripts and delegation ([#442](https://github.com/fworks-tech/agenthood/issues/442)) ([b5b39e7](https://github.com/fworks-tech/agenthood/commit/b5b39e7ee7907e78e855f88b590d0fa2f14e8145))

# [3.34.0](https://github.com/fworks-tech/agenthood/compare/v3.33.1...v3.34.0) (2026-08-16)


### Bug Fixes

* **agents:** align docs with memory.write scoping, unify constructors, delegate exit to CLI ([897c71e](https://github.com/fworks-tech/agenthood/commit/897c71eed5f7cd49ae872b8a148c015391128fa7))
* **agents:** align member tool grants with permission docs and close delegation boundaries ([ba35194](https://github.com/fworks-tech/agenthood/commit/ba3519402a488d05684d0099d47825e3a8c9a731))
* **agents:** apply review findings on trust boundaries and redaction ([b8f1147](https://github.com/fworks-tech/agenthood/commit/b8f11475a9f8f1e94a0509d7ad976b1890f864d9))
* **agents:** close user_query injection, raise decision id entropy, align DeveloperAgent style ([3cd8f1f](https://github.com/fworks-tech/agenthood/commit/3cd8f1f8be23ad0c8469d02cc486b221a1bf8459))
* **agents:** delimit retrieved and project context as untrusted data ([6526ab6](https://github.com/fworks-tech/agenthood/commit/6526ab67fdd82b8092c890f5da69ac813f301b1c))
* **agents:** escape retrieved context, redact traces by default, fail gate on ambiguous verdicts ([4a9afe2](https://github.com/fworks-tech/agenthood/commit/4a9afe28a544b37e387c5b9e72d245a7554bbf79))
* **agents:** fail redaction closed, trim advertised tools, and delegate run errors to the CLI ([a515deb](https://github.com/fworks-tech/agenthood/commit/a515deb9b915ec5d13d967fec118c87952570395))
* **agents:** forward residualMemory through agent option bags ([ce7773e](https://github.com/fworks-tech/agenthood/commit/ce7773e3eb7cd1f5f0b57ee30280f1bc1bc196e3))
* **agents:** restore user_query directive and close remaining trust-boundary escapes ([50578c7](https://github.com/fworks-tech/agenthood/commit/50578c7f065e2303149d8d263fb5e2fb4a88fece))
* **agents:** restrict delegation to read-only roles ([582137c](https://github.com/fworks-tech/agenthood/commit/582137cb72ccf4cd5d9fafd23a6b61a57016e905))
* **agents:** share redaction helpers, label prompt boundaries, and flatten the review gate ([cea25d0](https://github.com/fworks-tech/agenthood/commit/cea25d0b0c17b2efedcf924e67fecc628c8332fc))
* **agents:** share user_query wrapping, opt-in delegation, and redact sentry payloads ([06ebfd8](https://github.com/fworks-tech/agenthood/commit/06ebfd834d8e09f26ed172f5bf291efe3e611c66))
* **ci:** harden decision gate and test-changed script against review findings ([36663a7](https://github.com/fworks-tech/agenthood/commit/36663a75d412c0c759fa957f18d97e9270425d8a))
* **members:** fail closed on empty tools and gate delegation for restricted members ([6fe44fb](https://github.com/fworks-tech/agenthood/commit/6fe44fbedc787b14fb65ba273c10684193dc411e))
* **reasoning:** bound ReActLoop iterations with a maxSteps guard ([734757b](https://github.com/fworks-tech/agenthood/commit/734757b9c22e5fa076b8a0964c35de74312f6b14))
* **scripts:** escape academy site title ([f0b11bb](https://github.com/fworks-tech/agenthood/commit/f0b11bb3ca2651f9bc24d04eafa9ac261ace6ac4))
* **scripts:** guard flag-like test paths and signal-death exits ([bacd2ad](https://github.com/fworks-tech/agenthood/commit/bacd2ad4a9b05732493681bab2e9225d754b2201))


### Features

* **observability:** keep background-failure console visibility without a DSN ([89e00b6](https://github.com/fworks-tech/agenthood/commit/89e00b655fcf3a9e32829b5144cbd86d1e058a4e))

## [3.33.1](https://github.com/fworks-tech/agenthood/compare/v3.33.0...v3.33.1) (2026-08-15)


### Bug Fixes

* **agents:** restore Oracle model attribution on failures after runWithExecutor refactor ([#436](https://github.com/fworks-tech/agenthood/issues/436)) ([93754e5](https://github.com/fworks-tech/agenthood/commit/93754e52b7c7695dd1597bea3f8c3a847215e46d)), refs #435

# [3.33.0](https://github.com/fworks-tech/agenthood/compare/v3.32.0...v3.33.0) (2026-08-14)


### Bug Fixes

* **agents:** emit trace envelope from OracleAgent.run ([4056ee7](https://github.com/fworks-tech/agenthood/commit/4056ee7e5d57902e4f40aec0730b374f9f60f0f3))
* **commands:** match persisted pattern prefixes in status --learner ([d9f0da8](https://github.com/fworks-tech/agenthood/commit/d9f0da85dff41d5558486e39f246d3dcf648cf77))
* **observability:** correct health tracer probe and add config-dependent checks ([25df73d](https://github.com/fworks-tech/agenthood/commit/25df73d5c987209f96189fe3eae0dc1855d19b68))
* **observability:** redact decision and provenance payloads and align envelope hashing ([41ec5ed](https://github.com/fworks-tech/agenthood/commit/41ec5ed2ca6299a51b497072df68feff60c555e3))


### Features

* **cli:** add replay evaluation mode to eval command ([ae9e23a](https://github.com/fworks-tech/agenthood/commit/ae9e23a64b045199b360a2ed6c9d1a30be717bef))
* **cli:** surface anomaly alerts in status --alerts ([ed83792](https://github.com/fworks-tech/agenthood/commit/ed83792308b2b6a831b82dab8298b009c271353e))
* **config:** scaffold observability block in init config and make trace path configurable ([08d63f4](https://github.com/fworks-tech/agenthood/commit/08d63f43e79f6e8e74fed709bf25799cfbe3c283))
* **core:** accumulate tool-level LLM usage into trace token counts ([853c86f](https://github.com/fworks-tech/agenthood/commit/853c86f9666e0eb55f3b886f841a2c23dea305eb))
* **evals:** add EmbeddingIndex with ANN similarity search and upsert persistence ([986b500](https://github.com/fworks-tech/agenthood/commit/986b5003c042582c187add7292e6b4c9ad02b68e)), refs #313
* **evals:** add versioned re-index migration for legacy zero-vector patterns ([0be2bd8](https://github.com/fworks-tech/agenthood/commit/0be2bd817f5f68aab409d922d534f3a286550081))
* **evals:** query embedding index before hash fallback in EpisodeLearner ([0b8ec07](https://github.com/fworks-tech/agenthood/commit/0b8ec075b9b4369f4c2deb54bfa9f7a8bf0aa664))
* **observability:** allow source override through ExecutionContext ([191045e](https://github.com/fworks-tech/agenthood/commit/191045e3106dff9a92e6b6cdefe879fbf4afb890))
* **observability:** wire AnomalyDetector into trace flush with alert persistence ([b8946c1](https://github.com/fworks-tech/agenthood/commit/b8946c1590f3688bbc24cca298540012f7f4bfd7))
* **runtime:** inject EpisodeLearner with EmbeddingIndex into agent construction ([9f0b5a8](https://github.com/fworks-tech/agenthood/commit/9f0b5a800fb8b4e661f756c79f44c389b3bfe0b6))

# [3.32.0](https://github.com/fworks-tech/agenthood/compare/v3.31.0...v3.32.0) (2026-08-14)


### Features

* **observability:** add optional sentry error reporting ([fee0865](https://github.com/fworks-tech/agenthood/commit/fee08659d761c3625576fb3bba083edd2ad85255)), refs #319
* **observability:** expose episode learner learning status ([68af9e9](https://github.com/fworks-tech/agenthood/commit/68af9e952bae7f736f85f080d32b36d79c12fe43)), refs #303

# [3.31.0](https://github.com/fworks-tech/agenthood/compare/v3.30.0...v3.31.0) (2026-08-14)


### Features

* **observability:** add health check command and API ([73d4d1f](https://github.com/fworks-tech/agenthood/commit/73d4d1f819f5d00aca19fc755d52abef53e87d64)), refs #321

# [3.30.0](https://github.com/fworks-tech/agenthood/compare/v3.29.0...v3.30.0) (2026-08-14)


### Features

* **observability:** stamp traces with eval baseline quality ([c3daf40](https://github.com/fworks-tech/agenthood/commit/c3daf40d85c0f11a40ddf83f0f54dfe882de1ed3)), refs #306

# [3.29.0](https://github.com/fworks-tech/agenthood/compare/v3.28.0...v3.29.0) (2026-08-14)


### Features

* **observability:** add anomaly detection for cost and quality ([f7ca9ae](https://github.com/fworks-tech/agenthood/commit/f7ca9aef3600aa71be045e05184dd61a980d8966)), refs #306
* **observability:** add trace retention and export policy ([3e73919](https://github.com/fworks-tech/agenthood/commit/3e739191ee89b7e98b771cb8d01c640b5804bb3a)), refs #307

# [3.28.0](https://github.com/fworks-tech/agenthood/compare/v3.27.0...v3.28.0) (2026-08-14)


### Features

* **observability:** add redaction filter for trace payloads ([ae21681](https://github.com/fworks-tech/agenthood/commit/ae2168120e0d9b7976873097080fcd325c4ac131)), refs #305

# [3.27.0](https://github.com/fworks-tech/agenthood/compare/v3.26.0...v3.27.0) (2026-08-14)


### Features

* **evals:** add replay evaluator for behavior drift ([27d729f](https://github.com/fworks-tech/agenthood/commit/27d729f8df51ef1d444f9d094c2ea5376d828aec)), refs #314

# [3.26.0](https://github.com/fworks-tech/agenthood/compare/v3.25.0...v3.26.0) (2026-08-14)


### Features

* **cli:** add eval command with baseline regression gating ([efb7e77](https://github.com/fworks-tech/agenthood/commit/efb7e77c11147ccf062d12cb30be987189c55ff4)), refs #298

# [3.25.0](https://github.com/fworks-tech/agenthood/compare/v3.24.0...v3.25.0) (2026-08-14)


### Features

* **evals:** add baseline comparison for eval reports ([72891d4](https://github.com/fworks-tech/agenthood/commit/72891d4ccff8341723e6da53560a5547d41b5158)), refs #311

# [3.24.0](https://github.com/fworks-tech/agenthood/compare/v3.23.0...v3.24.0) (2026-08-14)


### Features

* **evals:** add eval runner with llm-as-judge scoring ([86adfe8](https://github.com/fworks-tech/agenthood/commit/86adfe8c51afa8bab76fd40b98a5da2f056a7597)), refs #310

# [3.23.0](https://github.com/fworks-tech/agenthood/compare/v3.22.0...v3.23.0) (2026-08-14)


### Bug Fixes

* **observability:** address review findings on trace pipeline ([2df2591](https://github.com/fworks-tech/agenthood/commit/2df2591104b4b9ea497db0b5bd584079b5151ea0))


### Features

* **core:** add OpenCode Go model pricing to cost estimator ([3f9a31a](https://github.com/fworks-tech/agenthood/commit/3f9a31a12a5ce9cc6fefaf194a32f94d739ef82a))
* **metrics:** per-member cost and quality summaries ([c572b3a](https://github.com/fworks-tech/agenthood/commit/c572b3ab0a7876212433b832bd1fdff2e52c8eee)), refs #300

# [3.22.0](https://github.com/fworks-tech/agenthood/compare/v3.21.0...v3.22.0) (2026-08-14)


### Features

* **cli:** add trace command: npx agenthood trace ([8db2134](https://github.com/fworks-tech/agenthood/commit/8db2134627ea006769f3c40d9e43db57e6e68eba)), refs #302

# [3.21.0](https://github.com/fworks-tech/agenthood/compare/v3.20.0...v3.21.0) (2026-08-14)


### Features

* **observability:** add workflow and session correlation IDs ([b0b1602](https://github.com/fworks-tech/agenthood/commit/b0b1602c2cf65941d47ea0fb428a16169c3dc4d8)), refs #301

# [3.20.0](https://github.com/fworks-tech/agenthood/compare/v3.19.0...v3.20.0) (2026-08-14)


### Features

* **observability:** persist traces to a queryable store ([f20a0a3](https://github.com/fworks-tech/agenthood/commit/f20a0a355f9e110f25e1ea5739b000a3c6e666cc)), refs #299

# [3.19.0](https://github.com/fworks-tech/agenthood/compare/v3.18.0...v3.19.0) (2026-08-14)


### Features

* **evals:** define eval suite format with Ajv validation ([7d6679f](https://github.com/fworks-tech/agenthood/commit/7d6679f19fcdbb7a85f1a912a44252e62cb3f7d7)), refs #293

# [3.18.0](https://github.com/fworks-tech/agenthood/compare/v3.17.0...v3.18.0) (2026-08-14)


### Features

* **core:** implement TokenCounter and CostEstimator ([ac896d0](https://github.com/fworks-tech/agenthood/commit/ac896d003023504b6d2900811530c74ed22ce628)), refs #296, #297

# [3.17.0](https://github.com/fworks-tech/agenthood/compare/v3.16.0...v3.17.0) (2026-08-14)


### Bug Fixes

* **deps:** bump nanoid to 3.3.18 to clear auditor gate ([0673fe3](https://github.com/fworks-tech/agenthood/commit/0673fe3e14ee658694c55bce5347b495f5cf2602))


### Features

* **observability:** emit trace envelope and in-memory ring-buffer tracer ([2110aba](https://github.com/fworks-tech/agenthood/commit/2110aba8383b8d2cb6c2502a8aa5b4bb10291e70)), refs #292, #295

# [3.16.0](https://github.com/fworks-tech/agenthood/compare/v3.15.0...v3.16.0) (2026-08-12)


### Bug Fixes

* **ci:** harden doorman gate, extract audit check, and dedupe workflow boilerplate ([882f10d](https://github.com/fworks-tech/agenthood/commit/882f10dd7ee2cb3fa9e12f4673ac1a12880c5094))
* **ci:** run setup-env composite after checkout in pr.yml ([6737f33](https://github.com/fworks-tech/agenthood/commit/6737f3378700c81bba2cc38cdbe6af76a8b5330b))


### Features

* **ci:** enforce PR descriptions link to an issue via doorman gate ([24d5175](https://github.com/fworks-tech/agenthood/commit/24d51757bcb87f2647b928337ab5e7cbba06b480))

# [3.15.0](https://github.com/fworks-tech/agenthood/compare/v3.14.2...v3.15.0) (2026-08-12)


### Bug Fixes

* **ci:** drop flag-terminator in pr comment helper, reject reflog refnames ([ad3c69e](https://github.com/fworks-tech/agenthood/commit/ad3c69ed18db70aa05fa188cc0eaa9ae4e32288a))
* **ci:** indent heredoc comment bodies to keep workflow YAML valid ([e4a99ed](https://github.com/fworks-tech/agenthood/commit/e4a99ed5f1a05c83dcb024c7e4a84295aa38bdc4))
* **ci:** make new check scripts executable, document heredoc safety ([bbf882d](https://github.com/fworks-tech/agenthood/commit/bbf882d05b3798128f0a331af868e6f2cff4c4e5))
* **ci:** remove empty expression literal from workflow comment ([69446bf](https://github.com/fworks-tech/agenthood/commit/69446bf8631242993396170d3cf34ac24234336b))
* **cli:** allowlist --provider values, drop unused go import ([2af8839](https://github.com/fworks-tech/agenthood/commit/2af8839924d04191b96627f73d5d10f7564e4557))
* **cli:** component-level lock refname rule, case-insensitive per check-ref-format ([3c19e88](https://github.com/fworks-tech/agenthood/commit/3c19e8886d5cebe31732f6a0bbefec4af3b499b8))
* **cli:** execFileSync for all pr-sync git/gh calls ([60ba350](https://github.com/fworks-tech/agenthood/commit/60ba350a768c582c3a40d4553d40a56f481bc6cb))
* **cli:** neutral skills-dir module, strict config parse, init failure exit ([806b755](https://github.com/fworks-tech/agenthood/commit/806b75535b0bad6a09ae2603dfb65b0d874fb656))
* **cli:** refname validation mirrors git check-ref-format ([72e5033](https://github.com/fworks-tech/agenthood/commit/72e5033610b967a2a19cf6645f7c32828b9d8ddb))
* **cli:** sanitize pr-sync marker shas and private temp files ([3382d68](https://github.com/fworks-tech/agenthood/commit/3382d68f099af73824cf70eddf4de5274fed764e))
* **cli:** strict --pr parsing, untrusted prompt marker, sanitized key echo, diff-failure gate ([7423f14](https://github.com/fworks-tech/agenthood/commit/7423f14c78bfbd0db885b45e3d9916f0990d4cc2))
* **cli:** validate lockfile keys and use execFileSync in rollback ([b7d9237](https://github.com/fworks-tech/agenthood/commit/b7d92376e9dcdf545d7e55e4d9037169f36b0cfc))
* **init:** eject removes only member subdirs, never foreign skills ([e471009](https://github.com/fworks-tech/agenthood/commit/e471009268e0e55c2b096acfc772ed1024e60665))
* **llm:** friendly ollama connect errors and permanent 400 classification ([93d9326](https://github.com/fworks-tech/agenthood/commit/93d9326e88b795636115fe1d412d1b490d03f370))
* **llm:** groq fails fast on missing key, validate chain primary, setup key guidance ([0065475](https://github.com/fworks-tech/agenthood/commit/0065475d1597e1bb6dc6abde9295e760153fb037))
* **llm:** strip sampling extras for opencode-go to avoid upstream 400 ([f7cde7f](https://github.com/fworks-tech/agenthood/commit/f7cde7f29cf802b64676d8f6adae2856f5196fd3))
* **verify:** run lane checks before lockfile write; harden CI scripts per review ([a95e224](https://github.com/fworks-tech/agenthood/commit/a95e224af3de72a82ab661d326edf5960f252994))


### Features

* **init:** dry-run flag and agenthood-aware eject of skills dirs ([523bf19](https://github.com/fworks-tech/agenthood/commit/523bf1980bcc4bbbec89ff001534b1f27fc80bab))
* **verify:** real lane-overlap checks for --strict ([f795fda](https://github.com/fworks-tech/agenthood/commit/f795fdabbb70804549313f324a7f9df2abed33bc))

## [3.14.2](https://github.com/fworks-tech/agenthood/compare/v3.14.1...v3.14.2) (2026-08-12)


### Bug Fixes

* **ci:** severity-filter audit gate, three-dot diffs, revert pass-through, pin vsce ([4531b3a](https://github.com/fworks-tech/agenthood/commit/4531b3a33d1fb7ff7411dfdbd9d2d4eb15b08fd0))

## [3.14.1](https://github.com/fworks-tech/agenthood/compare/v3.14.0...v3.14.1) (2026-08-12)


### Bug Fixes

* **ci:** anchor herald verdict updates to bot marker ([4774aec](https://github.com/fworks-tech/agenthood/commit/4774aec33c600f1cf89979a33ed0cf6bcd970d65))
* **ci:** drop eval from herald summary, add issues permission, escape names ([08e9977](https://github.com/fworks-tech/agenthood/commit/08e9977765c628f2a6610e9ac329af5429299bfa))
* **ci:** grant actions read, dedupe herald concurrency, add script tests ([a7ccd36](https://github.com/fworks-tech/agenthood/commit/a7ccd366d80d73487ceec8c841ced99b02a8b5b9))
* **ci:** herald checkout step, full markdown escaping, scoped trials, multi-PR ([716e42c](https://github.com/fworks-tech/agenthood/commit/716e42cf1693a9d270036f3f0f9d4bfd14ca9d29))
* **ci:** restore herald summary via inline github-script input ([e230a2d](https://github.com/fworks-tech/agenthood/commit/e230a2db045006cedbfbe31fad37de70331f5b4f))

# [3.14.0](https://github.com/fworks-tech/agenthood/compare/v3.13.6...v3.14.0) (2026-08-12)


### Bug Fixes

* **ci:** exempt nested lockfiles from size limits, survive SIGPIPE in diff caps ([c31785e](https://github.com/fworks-tech/agenthood/commit/c31785ed7ce4a61f177d0270f71232b45832079f))
* **ci:** reuse agent-analysis action and harden verdict parsing ([a08f530](https://github.com/fworks-tech/agenthood/commit/a08f53099d54645f2d14bb80378c2b46ddf79267))
* **hooks:** deduplicate doorman banner, POSIX-safe checks, lock vs extension deps ([9a5a2c7](https://github.com/fworks-tech/agenthood/commit/9a5a2c7e3b2fa70f0377a0f40b9c4c60bfbcf267))
* **hooks:** support breaking changes and revert commits, make pre-push advisory ([b07c77c](https://github.com/fworks-tech/agenthood/commit/b07c77cb70795d57ae5e6de016ed3572b12ae513))


### Features

* **agents:** record decision and provenance per member run ([dd793f4](https://github.com/fworks-tech/agenthood/commit/dd793f4d90abb27f97eb57a6efe0f6dd2abb2968))
* **memory:** add causal chains and provenance store for member decisions ([6c4a3a0](https://github.com/fworks-tech/agenthood/commit/6c4a3a0dc3c6e0fcbc661c0b383404a5d00f36d7))
* **memory:** add precedent search and society graph snapshots ([a1e2bb2](https://github.com/fworks-tech/agenthood/commit/a1e2bb27addaa4347931bd46df5bf7ea55640627))

## [3.13.6](https://github.com/fworks-tech/agenthood/compare/v3.13.5...v3.13.6) (2026-08-08)


### Bug Fixes

* **packaging:** ship scripts/ so postinstall resolves ([#392](https://github.com/fworks-tech/agenthood/issues/392)) ([f298c4c](https://github.com/fworks-tech/agenthood/commit/f298c4ca24dc0fe0befb11e972ec684d3b4e324d))

## [3.13.5](https://github.com/fworks-tech/agenthood/compare/v3.13.4...v3.13.5) (2026-08-08)


### Bug Fixes

* **rag:** cache a tree-sitter parser per language ([#390](https://github.com/fworks-tech/agenthood/issues/390)) ([9f7a9d1](https://github.com/fworks-tech/agenthood/commit/9f7a9d16ca3746da29ba70c24c15985ea0e906b4))

## [3.13.4](https://github.com/fworks-tech/agenthood/compare/v3.13.3...v3.13.4) (2026-08-08)


### Bug Fixes

* **ci:** enforce audit, declare commitlint, add build gate ([#386](https://github.com/fworks-tech/agenthood/issues/386)) ([dfb261f](https://github.com/fworks-tech/agenthood/commit/dfb261f98c1c711ce9f7892173acdb7e56ec2381))

## [3.13.3](https://github.com/fworks-tech/agenthood/compare/v3.13.2...v3.13.3) (2026-08-07)


### Bug Fixes

* **lint:** resolve lint errors and add ci gates ([eb8bec8](https://github.com/fworks-tech/agenthood/commit/eb8bec87e12a8edfad1bfafb45dae078e3e3db6a))
* **llm:** clamp retry-after to 300 seconds ([d6f94c6](https://github.com/fworks-tech/agenthood/commit/d6f94c67960e5af358a6056560b7f48067a57862))
* **llm:** guard NaN retry-after header in rate limit errors ([061e28b](https://github.com/fworks-tech/agenthood/commit/061e28b41abe5ce2a081836a4771700785a41d65))

## [3.13.2](https://github.com/fworks-tech/agenthood/compare/v3.13.1...v3.13.2) (2026-08-06)


### Bug Fixes

* **ci:** byte-truncate review diff to stay within argument limits ([73fd46c](https://github.com/fworks-tech/agenthood/commit/73fd46c8b39d8b985c41247a38e5da08b7cc13eb))
* **ci:** guard member dir glob in librarian check ([728a5a5](https://github.com/fworks-tech/agenthood/commit/728a5a5daabcf0af5df1e537e2552b5f6cebd5ee))
* **ci:** ignore lifecycle scripts in agent analysis install ([b09547e](https://github.com/fworks-tech/agenthood/commit/b09547e0dcbf00b5598d44eaa30f826cf4f7297e))
* **ci:** mark truncated diffs in review prompt ([a680a70](https://github.com/fworks-tech/agenthood/commit/a680a7057b4cb6e3cf990ffbf9021895efb4ac05))
* **ci:** require RANGE env in agent analysis script ([79364aa](https://github.com/fworks-tech/agenthood/commit/79364aa069af586008dd6c4feb9dfb977f619838))
* **ci:** review first push of a branch against empty tree ([0135cff](https://github.com/fworks-tech/agenthood/commit/0135cff20f8200e24a2600709dfff025e83e1e66))
* **ci:** truncate review diff at line boundaries ([de4b2d3](https://github.com/fworks-tech/agenthood/commit/de4b2d3e2e4078d63e7f8f3f8cf56648774c700d))

## [3.13.1](https://github.com/fworks-tech/agenthood/compare/v3.13.0...v3.13.1) (2026-08-06)


### Bug Fixes

* **ci:** fail agent analysis on missing or malformed decision block ([4de9962](https://github.com/fworks-tech/agenthood/commit/4de9962c7eff00226fa7d88c80e7afa699489305))
* **ci:** isolate agent analysis temp files per run ([5524fd0](https://github.com/fworks-tech/agenthood/commit/5524fd0671892f426f3de59f56ef8559a5cfcc5e))

# [3.13.0](https://github.com/fworks-tech/agenthood/compare/v3.12.0...v3.13.0) (2026-08-05)


### Bug Fixes

* **ci:** always build before agent analysis runs ([d5f806a](https://github.com/fworks-tech/agenthood/commit/d5f806a8fb25ecbef24326bcff8fa6a1d9bf8fc5))
* **docs:** point member skill references to skills canonical home ([3b43411](https://github.com/fworks-tech/agenthood/commit/3b43411ea340c359bfef5221e43cec884d012995))
* **docs:** update member counts and skill links after canonicalization ([760e55f](https://github.com/fworks-tech/agenthood/commit/760e55f9a1c4394ef0dcb39e9ec14f37ee0fd930))
* **marketplace:** add new members to agenthood-all bundle and update counts ([23acbd2](https://github.com/fworks-tech/agenthood/commit/23acbd2af08b19164dbccff79eedd6f62e87d092))
* **marketplace:** align copy with 19 members ([af96478](https://github.com/fworks-tech/agenthood/commit/af9647827a0836bd98f2e970ec23b70e57fd8ff0))
* **members:** satisfy sentinel and librarian checks for builder ([ec0ed5d](https://github.com/fworks-tech/agenthood/commit/ec0ed5d2e37241e1d198621adf94e82717dac3ad))
* **runtime:** route skill file changes to oracle and sentinel triggers ([a304a8b](https://github.com/fworks-tech/agenthood/commit/a304a8bcfda2805deedaea5ccf3d33db56233eef))
* **runtime:** watch skills dir for operator drift and test sentinel pattern ([697e339](https://github.com/fworks-tech/agenthood/commit/697e3394fa6cfafe0184333aaf803b0dd056db21))


### Features

* **members:** add builder member ([449a81c](https://github.com/fworks-tech/agenthood/commit/449a81ca344f9c45562e8826ebf2f8c82ef3e049))
* **members:** bring builder to full society standards ([3a67f51](https://github.com/fworks-tech/agenthood/commit/3a67f51422014562d7c2e860e144468defd6672a))
* **runtime:** add builder to member triggers ([fa9b2a9](https://github.com/fworks-tech/agenthood/commit/fa9b2a905149c29e6f70f1f482dd6a86f41d2524))

# [3.12.0](https://github.com/fworks-tech/agenthood/compare/v3.11.1...v3.12.0) (2026-07-09)


### Bug Fixes

* **pr:** address reviewer and warden findings on PR [#371](https://github.com/fworks-tech/agenthood/issues/371) ([3174c4e](https://github.com/fworks-tech/agenthood/commit/3174c4e2060ea09be7969890bb39c0a49bc75262))


### Features

* **llm:** add OpenRouter provider ([27c51f1](https://github.com/fworks-tech/agenthood/commit/27c51f1030e16b8a7283e6dc5882bd7d67d9beee))

## [3.11.1](https://github.com/fworks-tech/agenthood/compare/v3.11.0...v3.11.1) (2026-07-09)


### Bug Fixes

* **ci:** point member structure checks at canonical skills/ source ([65cff2b](https://github.com/fworks-tech/agenthood/commit/65cff2b92edb085d41c3ab0c86649e847859ebfc)), refs #366
* **members:** make skills/ the single source of truth for member SKILL.md ([7946b16](https://github.com/fworks-tech/agenthood/commit/7946b16ec353f6abbe45a2a897e00db24c28d3de)), refs #366
* **members:** make tool tier construction order-independent ([0f033da](https://github.com/fworks-tech/agenthood/commit/0f033da92e7d2fd451d0910409e9d405d7925104))
* **project:** scope supersedes regex to its section ([8e91073](https://github.com/fworks-tech/agenthood/commit/8e91073bb1880ebc45ea275be4032a1330eca2a1))
* **security:** replace execSync postinstall eval and drop esbuild allowScripts ([fa193ad](https://github.com/fworks-tech/agenthood/commit/fa193ad93e987bacafe2a754b8afbace4108d6ca))

# [3.11.0](https://github.com/fworks-tech/agenthood/compare/v3.10.0...v3.11.0) (2026-07-07)


### Bug Fixes

* **cli:** add missing run command to COMMANDS map ([d6caf41](https://github.com/fworks-tech/agenthood/commit/d6caf410dd7ac63c5058aefb08917cf7cf3618ef))
* **cli:** fix flag parsing and status member count ([de9c34c](https://github.com/fworks-tech/agenthood/commit/de9c34c32a717f1992e046875ef89faf1c69c8b0)), refs #367
* **status:** remove readMetrics duplication, restore MetricsCollector with centralized usage ([34c2b17](https://github.com/fworks-tech/agenthood/commit/34c2b17283072d0eac69e0f2c0c282f2afd3361f))


### Features

* **commands:** add adapter for MetricsCollector to isolate infrastructure dependency ([1c07da0](https://github.com/fworks-tech/agenthood/commit/1c07da0b741af8bf9190787316a7a1a6a467daa2))

# [3.10.0](https://github.com/fworks-tech/agenthood/compare/v3.9.1...v3.10.0) (2026-07-07)


### Features

* add The Mailman: 17th Society member for delivery and cross-posting ([c9c0e3f](https://github.com/fworks-tech/agenthood/commit/c9c0e3fc8dcf25c55fc464edb336c716b8557b98))
* **init:** strip junk files from init ([#360](https://github.com/fworks-tech/agenthood/issues/360)) ([7600ecc](https://github.com/fworks-tech/agenthood/commit/7600ecc11ee71bf91a07c5529ba54bb5f78095d6))

## [3.9.1](https://github.com/fworks-tech/agenthood/compare/v3.9.0...v3.9.1) (2026-07-06)


### Bug Fixes

* **security:** sanitize error logging and pin dep versions ([f49c1b5](https://github.com/fworks-tech/agenthood/commit/f49c1b5694b2c5739136b5e69ebbf1c5ecedfcd5))

# [3.9.0](https://github.com/fworks-tech/agenthood/compare/v3.8.2...v3.9.0) (2026-07-04)


### Features

* fix vector store crash, seed during init, add semantic pattern matcher ([a79a0ef](https://github.com/fworks-tech/agenthood/commit/a79a0ef50eaed385c1f6d7db95e4bee361c1aa07)), refs #354, #312

## [3.8.2](https://github.com/fworks-tech/agenthood/compare/v3.8.1...v3.8.2) (2026-07-04)


### Bug Fixes

* add root commitlint.config.ts for repo CI ([0c69c21](https://github.com/fworks-tech/agenthood/commit/0c69c211be63ba6f6c77f5f83e7ab447dafaa720))
* **init:** resolve 11 failing health checks by correcting source paths and workflow ([203099b](https://github.com/fworks-tech/agenthood/commit/203099b84735aa9e3ef3c52de2f52b2d75dacd91)), refs #14
* pin commitlint versions, tighten CI perms, split check, extract stripConfig ([dd773a3](https://github.com/fworks-tech/agenthood/commit/dd773a3eb37bee8b452262cff51da1c52c14132c))
* **struct:** sort workflow entries alphabetically in STRUCTURE.md ([84bb06d](https://github.com/fworks-tech/agenthood/commit/84bb06db7801cf974fe62c5c9a27a0a7d2058910))

## [3.8.1](https://github.com/fworks-tech/agenthood/compare/v3.8.0...v3.8.1) (2026-07-04)


### Bug Fixes

* **groq:** add error mapping, shared stream utils, and OpenAIProvider validation ([25b9a46](https://github.com/fworks-tech/agenthood/commit/25b9a4666fb5741d5c355e5427bbdaaa1a1edde0))
* **groq:** resolve all Auditor, Warden, and Reviewer findings in GroqProvider ([b459223](https://github.com/fworks-tech/agenthood/commit/b4592235f1ebafbcf14bbc8e7d42e5c8f077eb4f)), refs #324
* **providers:** restore custom tool call handling in shared parseToolCall ([e38812b](https://github.com/fworks-tech/agenthood/commit/e38812bafc462e2d465cdc8aa8924445aaa90f55)), refs #350

# [3.8.0](https://github.com/fworks-tech/agenthood/compare/v3.7.0...v3.8.0) (2026-07-03)


### Bug Fixes

* **ci:** track .agenthood/config.json for CI agent analysis ([a94f29d](https://github.com/fworks-tech/agenthood/commit/a94f29df72f1becafbdc9d25ae6d6928e5ec51f0))


### Features

* **skills:** add 16 platform integration skills (CLI-focused) ([8723cc0](https://github.com/fworks-tech/agenthood/commit/8723cc0f7cf8d26d7231a6e61fb97e3f66451f43)), refs #348

# [3.7.0](https://github.com/fworks-tech/agenthood/compare/v3.6.0...v3.7.0) (2026-07-02)


### Bug Fixes

* **ci:** update Sentinel to warn on clear-named skills, remove bridge directories ([e76a7d5](https://github.com/fworks-tech/agenthood/commit/e76a7d575a7a041cbc0e7aac973cd453a3e9fb98))
* **skills:** add bridge docs/members/ dirs for clear-named skills ([ddc45d0](https://github.com/fworks-tech/agenthood/commit/ddc45d0a47bcb2de53b019dbcf13ea4defd29ee5))


### Features

* **skills:** add clear-named skill mirrors and shared reference checklists ([a1da6ad](https://github.com/fworks-tech/agenthood/commit/a1da6adc217f161799480439375b39eaeec31094)), refs #346

# [3.6.0](https://github.com/fworks-tech/agenthood/compare/v3.5.3...v3.6.0) (2026-07-01)


### Bug Fixes

* **core:** address Warden findings: extract memberLore, refactor run.ts, deduplicate constants, add injection guards ([1fda655](https://github.com/fworks-tech/agenthood/commit/1fda6553c7a8769a58ea9c5d967e6d646ba1d6fd))
* **core:** address Warden findings round 3: indentation, dead code, boolean naming, nesting, unused dep ([00b5279](https://github.com/fworks-tech/agenthood/commit/00b52793e25cbdfd8cd71bbd40d609bfe95753d0))
* **core:** address Warden/Auditor/Reviewer findings round 2 ([b5923ed](https://github.com/fworks-tech/agenthood/commit/b5923edee17c538f671a5b51f1b60516696744c7))


### Features

* **core:** rename src/skills to src/tools, add skill discovery infrastructure ([e4eed6b](https://github.com/fworks-tech/agenthood/commit/e4eed6bffb1329adb20ab31c1233a2db1fe41738))

## [3.5.3](https://github.com/fworks-tech/agenthood/compare/v3.5.2...v3.5.3) (2026-07-01)


### Bug Fixes

* **groq:** update default model from decommissioned llama-3.1-70b to llama-3.3-70b-versatile ([483c54a](https://github.com/fworks-tech/agenthood/commit/483c54a0f25d7931ecb1b125286bbe6e67954899))
* **groq:** update test expectation to match default model llama-3.3-70b-versatile ([0593405](https://github.com/fworks-tech/agenthood/commit/0593405dff591d555eaab99e2c9d661f80eb4ea6))

## [3.5.2](https://github.com/fworks-tech/agenthood/compare/v3.5.1...v3.5.2) (2026-06-29)


### Bug Fixes

* **ollama:** read baseUrl from config before falling back to env ([75ecd2b](https://github.com/fworks-tech/agenthood/commit/75ecd2bf24210c5f9fcbd1176070c4a6eca8ec66))

## [3.5.1](https://github.com/fworks-tech/agenthood/compare/v3.5.0...v3.5.1) (2026-06-29)


### Bug Fixes

* align 3 remaining stale doc references ([4213b4c](https://github.com/fworks-tech/agenthood/commit/4213b4c80c334264d8e941ac9fa3fdb476e19e6a))
* update all project-wide references after moving doc dirs to docs/ ([83cc7c5](https://github.com/fworks-tech/agenthood/commit/83cc7c5c9281890748af102bcdcaf6142b8fee06))

# [3.5.0](https://github.com/fworks-tech/agenthood/compare/v3.4.0...v3.5.0) (2026-06-28)


### Bug Fixes

* **ci:** add explicit return 0 in decision function and guard call ([1eeabc6](https://github.com/fworks-tech/agenthood/commit/1eeabc633c38f2e861828a5df251f27c88daba7a))
* **ci:** add explicit return 0 in else branch for consistency ([bb26af5](https://github.com/fworks-tech/agenthood/commit/bb26af582d423204f476035f868d1e16d4e8bfc6))
* **ci:** add explicit return 0 to check_agenthood_decision ([bd3f78a](https://github.com/fworks-tech/agenthood/commit/bd3f78a8deb2d5f831267e2e7453bafb0522a913))
* **ci:** address auditor findings: test-runner flag injection, npm ci, npm audit, temp paths ([67e9f3e](https://github.com/fworks-tech/agenthood/commit/67e9f3ed0c6c6bf921ee743f5a0873ab2fec1601))
* **ci:** address auditor high and medium findings ([b2bb7ac](https://github.com/fworks-tech/agenthood/commit/b2bb7ace7a1f1f6dead99773d56aad569e18b840))
* **ci:** address review findings: setup-node in action, smart tester, extract scripts, pin tools ([be12b18](https://github.com/fworks-tech/agenthood/commit/be12b188497ab3818fe1a559aede78b239efa309))
* **ci:** address reviewer and warden findings ([ac10c87](https://github.com/fworks-tech/agenthood/commit/ac10c8762ee4ad908dc4d4ba31fa58fc097a381f))
* **ci:** address warden stale-comment quoting, temp_dir casing, revert vscode npm ci ([d7ec7b2](https://github.com/fworks-tech/agenthood/commit/d7ec7b2428ee737a1993abf15c6b37d8b9e8fe34))
* **ci:** align blocking detection in reviewer.yml with line-start grep pattern ([307c75e](https://github.com/fworks-tech/agenthood/commit/307c75e7fecc1f82f93c185b5f00e2077837c345))
* **ci:** anchor blocking regex, ignore-scripts, extract helpers ([0969637](https://github.com/fworks-tech/agenthood/commit/09696373c7da1ef846e2c7a47b2eda3a3ffd3700))
* **ci:** anchor blocking=true grep to require closing --> ([aae8c1f](https://github.com/fworks-tech/agenthood/commit/aae8c1f13eed640f43e6ed15796c4ba81f76237e))
* **ci:** change AGENTHOOD_DECISION format to avoid false-positive true|false ([672e1dd](https://github.com/fworks-tech/agenthood/commit/672e1dd9256e14ba1ea53c3d5e66ceb026eb3c89))
* **ci:** export OPENCODE_API_KEY, add setup-node cache, smart test selection ([d03f924](https://github.com/fworks-tech/agenthood/commit/d03f92425c2f86db41a42cf55d29fce1ea867e4b))
* **ci:** fail workflows on blocking findings, restore api-key, fix registry paths, add execute permission ([b60e63e](https://github.com/fworks-tech/agenthood/commit/b60e63eec07a9eb67867bd9110c9abca11b4df14))
* **ci:** install commitlint packages locally for config resolution ([0d3046f](https://github.com/fworks-tech/agenthood/commit/0d3046fd69dbf27a32d630b030c28a49c6dff07b))
* **ci:** match [blocking] in summary table cells not line start for reviewer ([65851d8](https://github.com/fworks-tech/agenthood/commit/65851d85d167263ca1714a6c279501fb1df3af99))
* **ci:** narrow stale-comment matching, remove awk guard ([7152e36](https://github.com/fworks-tech/agenthood/commit/7152e36c6c3133d5187ca4dd8cb9ee5b5d6a0a31))
* **ci:** prevent set -e from killing script on CLI failure ([700f36d](https://github.com/fworks-tech/agenthood/commit/700f36d6076d83fb345e32b1dd2d6b885df1d46d))
* **ci:** resolve commitlint tsx resolution and librarian false-positive ([5a2bd81](https://github.com/fworks-tech/agenthood/commit/5a2bd81b9efe3a33ca2988cd6d4cca86977da276))
* **ci:** resolve TASK unbound variable from subshell scoping and commitlint tsx resolution ([07df150](https://github.com/fworks-tech/agenthood/commit/07df1509a3e0cb325abcfafbae0c7256726bca86))
* **ci:** restrict blocking check to table rows only ([9b562f7](https://github.com/fworks-tech/agenthood/commit/9b562f7982877af08487df582dd31546c9160a39))
* **ci:** revert stale_previous_comment --arg in jq filter, add pipefail guard ([1495f4a](https://github.com/fworks-tech/agenthood/commit/1495f4a5f84d6f40534e3c45849f1268869fb636))
* **ci:** tighten blocking detection to line-start grep, bump header-max-length to 150 ([44d9db0](https://github.com/fworks-tech/agenthood/commit/44d9db00b34cf46c6a988e419928db462363fe2e))
* **ci:** use AGENTHOOD_DECISION for stale comment matching ([563665c](https://github.com/fworks-tech/agenthood/commit/563665cf9f581c8599cd7edc860f3224d94415e9))


### Features

* **ci:** mark previous agent PR comments as outdated instead of deleting ([2c3b6fa](https://github.com/fworks-tech/agenthood/commit/2c3b6faa0b1190bc1dcab2bb6d375b3ce3e0cd0e))
* **ci:** use structured decision block from LLM for blocking detection ([ab32887](https://github.com/fworks-tech/agenthood/commit/ab32887b11308048b34c06b37b56e569439d5df2))

# [3.4.0](https://github.com/fworks-tech/agenthood/compare/v3.3.0...v3.4.0) (2026-06-28)


### Bug Fixes

* **evals:** import ExecutionContext from correct module ([4176542](https://github.com/fworks-tech/agenthood/commit/4176542f9d62a1d8bb2fb1279eda5855dc7c2b16))
* **evals:** import ExecutionContext from correct module in tests ([eeb9333](https://github.com/fworks-tech/agenthood/commit/eeb93336ff43f044778313c0dae1886d6af6ea34))


### Features

* **evals:** implement EpisodeLearner: update LongTermMemory and ResidualMemory from eval scores ([b881c53](https://github.com/fworks-tech/agenthood/commit/b881c5321740922ad453159c69b2bdd992c3a887)), refs #119

# [3.3.0](https://github.com/fworks-tech/agenthood/compare/v3.2.0...v3.3.0) (2026-06-28)


### Bug Fixes

* correct vitest JSON field names (num prefix), remove duplicate detect block in run.ts ([d98c3eb](https://github.com/fworks-tech/agenthood/commit/d98c3ebc6688c403f7528403d46a27601b0efc9d))


### Features

* **core:** implement metrics collector, status --watch/--json/--drift, quality gates drift detection and config ([32cd8ee](https://github.com/fworks-tech/agenthood/commit/32cd8ee40368dd00d893b0b560a5b05ccb639e5d))

# [3.2.0](https://github.com/fworks-tech/agenthood/compare/v3.1.0...v3.2.0) (2026-06-28)


### Bug Fixes

* address all review findings across 7 phase branches ([926b8c8](https://github.com/fworks-tech/agenthood/commit/926b8c82e1e5cc775de60f2714781b1f224444cb))
* remove hardcoded member count from steward readme (maintenance trap) ([4c25127](https://github.com/fworks-tech/agenthood/commit/4c25127dcf3945a52f36d2d022c275e908f16811))
* steward pre-load count should be 15 (16 members - 1 for steward itself) ([a48435d](https://github.com/fworks-tech/agenthood/commit/a48435d558dc862178195def1438ab697989073b))
* sync skills/ directory with members/ for ci compliance ([2e4a655](https://github.com/fworks-tech/agenthood/commit/2e4a655b64abf42dfa82ae00b0a170de450b06e4))
* use 16 not 15 for steward pre-load count (matches registry) ([efa5e9b](https://github.com/fworks-tech/agenthood/commit/efa5e9b19938cb71af4f4d3181a37db1c676626a))


### Features

* **phase:** phase 0 - decision log, postmortem, auto-discover ([950ed85](https://github.com/fworks-tech/agenthood/commit/950ed85abbac27723279815caee73294562210db)), refs #279, #280, #114
* **phase:** phase 1 - protocol interfaces and workflow engine ([5c700e8](https://github.com/fworks-tech/agenthood/commit/5c700e8f67b1dec01a08d64e4e17336b30033112)), refs #116
* **phase:** phase 2 - workflow checkpoint and goal chain ([f3160ba](https://github.com/fworks-tech/agenthood/commit/f3160ba6528db8726fd7b73019b2c02a5bfe786d)), refs #117, #118
* **phase:** phase 3 - oracle, strategist, and operator agents ([a886be1](https://github.com/fworks-tech/agenthood/commit/a886be1c80177d69b24d4cbb7a11e937ff0fa292)), refs #113, #277, #278
* **phase:** phase 4 - verify, rollback, and status commands ([ce1c560](https://github.com/fworks-tech/agenthood/commit/ce1c560be64b80599e476301121d3c3cf4e078cb)), refs #275, #276, #281
* **phase:** phase 5 - diff impact analyzer and quality gates ([26fc8a1](https://github.com/fworks-tech/agenthood/commit/26fc8a12178c1c7fe4ad60c748b073a2ec6c04e2)), refs #115, #282
* **phase:** phase 6 - review-pr workflow end-to-end ([ea0debf](https://github.com/fworks-tech/agenthood/commit/ea0debf5ae053480229e1e9cdbe7d3b00668173e))

# [3.1.0](https://github.com/fworks-tech/agenthood/compare/v3.0.0...v3.1.0) (2026-06-27)


### Bug Fixes

* **docs:** address Reviewer findings on init check count and LanceDBStore API example ([4c215ef](https://github.com/fworks-tech/agenthood/commit/4c215ef688cfff1f67c9bf8c9a331f19f0eec404)), refs #286
* **docs:** correct check count to 21 and fix insert->add API example ([deb2591](https://github.com/fworks-tech/agenthood/commit/deb25910ac6a15c3317d794750df59a6b43e1ffa)), refs #286
* **docs:** fix mentioned shipped version ([60a43e1](https://github.com/fworks-tech/agenthood/commit/60a43e14650628d23f61fefbb3910d1f9cf779bb))
* **init,check:** align init ceremony with health check expectations ([cd0a6bc](https://github.com/fworks-tech/agenthood/commit/cd0a6bc5bf29254e2c1cecafcd0880f9580fec4c)), refs #286
* **skills:** add output format section to reviewer SKILL.md for consistent rendering ([86c7162](https://github.com/fworks-tech/agenthood/commit/86c71629f394cc334ad5becce99bff95d135cf2e)), refs #286
* sync skills/reviewer/SKILL.md with members/ changes ([473707d](https://github.com/fworks-tech/agenthood/commit/473707d01972ac51af1da2e7cab61ba4927ff825)), refs #286
* **reviewer:** address review findings on output format and README ([8aa91f9](https://github.com/fworks-tech/agenthood/commit/8aa91f950d4de39de8ded7760cf66346d43440dc)), refs #286
* **reviewer:** flatten heading hierarchy and add intra-section spacing example ([faa73fc](https://github.com/fworks-tech/agenthood/commit/faa73fc3ce08367d8010d8ac261e9a01bdd15c0f)), refs #286
* **reviewer:** use [SEVERITY] placeholder and move meta-instruction outside template ([e073edb](https://github.com/fworks-tech/agenthood/commit/e073edba897975a88ed2078d1ccb97980a05ec06)), refs #286


### Features

* load .env file automatically via dotenv ([91fac79](https://github.com/fworks-tech/agenthood/commit/91fac793b37d271ad3c04b6c505a127a27bf3bde)), refs #286

# [3.0.0](https://github.com/fworks-tech/agenthood/compare/v2.5.1...v3.0.0) (2026-06-26)


### Bug Fixes

* address PR review feedback and update docs ([86d89bd](https://github.com/fworks-tech/agenthood/commit/86d89bda477b3b0956937f4a554778f495e62615))
* **ci:** add GITHUB_TOKEN to Run Reviewer step ([d778167](https://github.com/fworks-tech/agenthood/commit/d778167c8d50795ff1b1f66b755dd72beb6c7580))
* **ci:** address reviewer feedback on gh pr view error handling ([1c14b40](https://github.com/fworks-tech/agenthood/commit/1c14b40a383826010c4fb04925f6202d7c1ddfdc))
* **ci:** convert skills/ symlinks to regular files ([d983f73](https://github.com/fworks-tech/agenthood/commit/d983f73b682dcc45c27b7d8104734b1555219fe4))
* **ci:** ensure all gh commands have GITHUB_TOKEN auth ([71fd025](https://github.com/fworks-tech/agenthood/commit/71fd025c2a9854a7831239b13abe5030ec7419f3))
* **ci:** fix YAML indentation in sentinel, auditor, warden workflows ([4c5f059](https://github.com/fworks-tech/agenthood/commit/4c5f059169aa6f062bb548ba820a4d9ee4d96e9e))
* **ci:** install gitleaks binary before pre-check step ([3ea8625](https://github.com/fworks-tech/agenthood/commit/3ea8625d7cd4eff3763e409c1eb0453d96b01a83))
* **ci:** remove noisy gitleaks pre-check step ([f191d3c](https://github.com/fworks-tech/agenthood/commit/f191d3c242eee45e06282c11c163efbbc82a67d8))
* **ci:** update sentinel to check file content instead of symlinks ([37c1cd4](https://github.com/fworks-tech/agenthood/commit/37c1cd4ecab3788a4fe9ab4804c43dba2322553b)), refs #285
* **cli:** wire detect flag through CLI parser ([12335ae](https://github.com/fworks-tech/agenthood/commit/12335ae8d0ee3d53902743a2b84d4de1c389953b))
* implement all review findings from architect and reviewer ([88bfbfe](https://github.com/fworks-tech/agenthood/commit/88bfbfe0c0892588aaed451ed065fcbd4bf332da))
* **security:** address all Auditor findings from PR [#285](https://github.com/fworks-tech/agenthood/issues/285) ([f5a0bca](https://github.com/fworks-tech/agenthood/commit/f5a0bcadd5c882d0e05c5a16598d9230c44c909e))


### Documentation

* **governance:** create member RACI map and release policy ([21f8230](https://github.com/fworks-tech/agenthood/commit/21f8230a260035d043bee55dc48eabc4e5b4efa5)), refs #283


### Features

* **ci:** make API usage smart and economic ([067af97](https://github.com/fworks-tech/agenthood/commit/067af97ee7fc1c91fb9c0c6f5ef5cd64b5e3e75f))
* **llm:** add OpenCode Go provider ([8d8d06e](https://github.com/fworks-tech/agenthood/commit/8d8d06e1449cc3ede2938fd21f23cbd04ba004c6))
* **llm:** add OpenCode Zen provider ([f96ffc5](https://github.com/fworks-tech/agenthood/commit/f96ffc551fa264079fb868a7889fcd683698145b))
* **llm:** fix OpenCode provider for DeepSeek tool format compatibility ([c70277e](https://github.com/fworks-tech/agenthood/commit/c70277eb34b19a48078bbb441336a08c8023ec40)), refs #285
* **orchestration:** implement MemberOrchestrator detection ([cebe214](https://github.com/fworks-tech/agenthood/commit/cebe21471c3a3cf8b430295a3089b8753e3cd035)), refs #201
* **rag:** implement AgenticRAG with RetrievalDecisionSkill ([5b8d272](https://github.com/fworks-tech/agenthood/commit/5b8d272ddb585b41fc83bf726459ce6828d8bbe2)), refs #108
* **rag:** implement HierarchicalChunkStrategy with parent-child chunking ([af6b336](https://github.com/fworks-tech/agenthood/commit/af6b336fdd4e03c9b99fb41c63738950dd19faa5)), refs #109


### BREAKING CHANGES

* **governance:** announcements, deprecation policy, compliance

## [2.5.1](https://github.com/fworks-tech/agenthood/compare/v2.5.0...v2.5.1) (2026-06-26)


### Bug Fixes

* **memory:** align ProjectMemoryImpl return types with ProjectMemory interface ([f1325c8](https://github.com/fworks-tech/agenthood/commit/f1325c8244dc98556368ff237612eea5cc6baea9)), refs #269

# [2.5.0](https://github.com/fworks-tech/agenthood/compare/v2.4.0...v2.5.0) (2026-06-26)


### Bug Fixes

* **deps:** pin tree-sitter-go and tree-sitter-python to v0.23.x to resolve peer dependency conflict ([9710d50](https://github.com/fworks-tech/agenthood/commit/9710d501c2799ba78767c9bf78ad9d61c501681c)), refs #269


### Features

* **memory:** implement PersonalisationStore for per-project agent adaptation ([20c3f43](https://github.com/fworks-tech/agenthood/commit/20c3f437788586261979285a3329a8a5bd3dac3d)), refs #112
* **memory:** implement ShortTerm, LongTerm, Episodic, and Project memory tiers ([98d6a56](https://github.com/fworks-tech/agenthood/commit/98d6a560e4209f52d860f5862643f4381af5cda4)), refs #262
* **rag:** implement baseline RAG pipeline: ChunkStrategy, Indexer, Retriever ([9a257cf](https://github.com/fworks-tech/agenthood/commit/9a257cfa035df4e874c70cb73bc831aa52aeadb3)), refs #263
* **rag:** implement SocietyIndexer for members, ADRs, and conventions ([9caccad](https://github.com/fworks-tech/agenthood/commit/9caccade098cfc71fc5fd50e936b5bbc449a5bbb)), refs #107
* **rag:** implement TreeSitterParser for AST-based code structure extraction ([6606bb9](https://github.com/fworks-tech/agenthood/commit/6606bb9ecc7578bb73a75561306d42f586b3c88b)), refs #106

# [2.4.0](https://github.com/fworks-tech/agenthood/compare/v2.3.1...v2.4.0) (2026-06-26)


### Bug Fixes

* address reviewer findings and update Phase 0 docs ([e242951](https://github.com/fworks-tech/agenthood/commit/e242951b9695f9aa3b5f407e83f2850b815f252e)), refs #268
* ignore entire .agenthood/ directory except config.example.json ([5babd6b](https://github.com/fworks-tech/agenthood/commit/5babd6b5853400616519780130e8ce62bdb7c57b)), refs #110
* **llm:** extract and granularize api key validation ([3225b2f](https://github.com/fworks-tech/agenthood/commit/3225b2fa44dc609aa9193462116280e9daf1293f)), refs #203


### Features

* **core:** move schema validator to core and harden error messages ([3f335f5](https://github.com/fworks-tech/agenthood/commit/3f335f56c44f9b57a6e44c91fd359a7a79754042)), refs #205
* **memory:** implement LanceDB vector store with IVectorStore interface ([cfdb868](https://github.com/fworks-tech/agenthood/commit/cfdb868320c824afb074c668f0d561e16a1617e8)), refs #261
* **memory:** implement memory governance with IMemoryStore and InMemoryStore ([faa524c](https://github.com/fworks-tech/agenthood/commit/faa524c0433f9342bacc4866eebe23520b6f135f)), refs #111
* **memory:** implement ResidualMemory: decay-weighted trace signals ([91a34ea](https://github.com/fworks-tech/agenthood/commit/91a34ea6ab3ea5b2d3a3a7e812e0417ae048076b)), refs #110
* **rag:** implement KnowledgeGraphStore for relationship-aware retrieval ([0f0013e](https://github.com/fworks-tech/agenthood/commit/0f0013e45ffa33e3e2c5c84b64f8e293108aede5)), refs #105
* **reasoning:** add infinite loop detection to reactloop ([869fdd7](https://github.com/fworks-tech/agenthood/commit/869fdd73b8daacd543b921e2d541747fcfde6ad9)), refs #206

## [2.3.1](https://github.com/fworks-tech/agenthood/compare/v2.3.0...v2.3.1) (2026-06-25)


### Bug Fixes

* **workflows:** correct yaml indentation in member attribution comments ([#260](https://github.com/fworks-tech/agenthood/issues/260)) ([f3f102b](https://github.com/fworks-tech/agenthood/commit/f3f102b43549a03ff02d9a4d750fda53f6d3d431))

# [2.3.0](https://github.com/fworks-tech/agenthood/compare/v2.2.0...v2.3.0) (2026-06-25)


### Bug Fixes

* **academy:** compute relative link from non-index pages at correct depth ([c75e6da](https://github.com/fworks-tech/agenthood/commit/c75e6da8c20c88e03848fee7be642f25234271ec)), refs #243
* **failover:** add embed model downgrade, 3-attempt backoff, JSDoc, align with spec ([f37cdfa](https://github.com/fworks-tech/agenthood/commit/f37cdfa7bf6cb4acf6fe7c4a70bc0b950b8bee80))
* **failover:** trip permanent errors immediately, add model downgrade to stream() ([d4fb73d](https://github.com/fworks-tech/agenthood/commit/d4fb73d9972350b4aad6df04025d5c113c456d4c))


### Features

* **cli:** add provider selection logging, runtime guide, and failover integration tests ([c4b9244](https://github.com/fworks-tech/agenthood/commit/c4b924480ae7388b76f4c4f274ba9c188ac4c958)), refs #207
* **cli:** wire provider failover config into CLI and LLMRouter ([d2236ec](https://github.com/fworks-tech/agenthood/commit/d2236ec728a051a96f30f1ae403dbde678bfb948))
* **provider:** implement model downgrade and circuit breaker config ([a189f6b](https://github.com/fworks-tech/agenthood/commit/a189f6baf794fe34d9c220260f13d7ed3c150d22)), refs #217

# [2.2.0](https://github.com/fworks-tech/agenthood/compare/v2.1.0...v2.2.0) (2026-06-23)


### Bug Fixes

* **academy:** compute relative links from file dir instead of docs root ([fc0d09b](https://github.com/fworks-tech/agenthood/commit/fc0d09b9f506b74c63c63ce9e0d79ab8b9f5e0da))


### Features

* **academy:** replace MkDocs with Node.js build and deploy to GitHub Pages ([0bf5e3a](https://github.com/fworks-tech/agenthood/commit/0bf5e3a9953239dde26c4988b37368e89c55fb23))

# [2.1.0](https://github.com/fworks-tech/agenthood/compare/v2.0.0...v2.1.0) (2026-06-23)


### Bug Fixes

* **ci:** add npm ci step to gh-pages workflow before building ([86fe39f](https://github.com/fworks-tech/agenthood/commit/86fe39f85b03ceec3fadfd91daf5b2c01b3e3f3b))
* **config:** update stale commitlint.config.cjs references to .ts ([2390aab](https://github.com/fworks-tech/agenthood/commit/2390aab298b052d055bd9e134bd05bbcc708dc69)), refs #237
* **llm:** make provider SDK imports lazy, lower engines.node to 22.14.0 ([dd5a7c1](https://github.com/fworks-tech/agenthood/commit/dd5a7c11d8192ba727bbe055e0ee28d106b38d5a))


### Features

* **academy:** replace MkDocs with Node.js build and deploy to GitHub Pages ([0460fc9](https://github.com/fworks-tech/agenthood/commit/0460fc9edeab1c630e448b1c8b209a7e5ddab224))

# [2.0.0](https://github.com/fworks-tech/agenthood/compare/v1.10.0...v2.0.0) (2026-06-21)


### Bug Fixes

* **agents:** add missing contextCompressor property declaration ([10f0d11](https://github.com/fworks-tech/agenthood/commit/10f0d117029e6e613d88c75a807bf80c4b0cabc0))
* **ci:** add build step before pr-sync in The Manuscript workflow ([fed70f4](https://github.com/fworks-tech/agenthood/commit/fed70f452d200947866d45423a48820672b46b03))
* **ci:** fail gracefully on push events and split workflow triggers ([28ec4aa](https://github.com/fworks-tech/agenthood/commit/28ec4aa4c61bc1a7a534258633374d5164a07c0c))
* **ci:** use node dist/cli.js instead of npx to avoid permission denied ([130c91b](https://github.com/fworks-tech/agenthood/commit/130c91bce2fd5c02caf0b261b6aa4327865c034a))
* **pr-sync:** use PR head SHA and preserve existing PR body ([0a7d99a](https://github.com/fworks-tech/agenthood/commit/0a7d99af7cffaa10fb9ed57b672dd7a8b50a6e88))
* **providers:** handle missing GROQ_API_KEY in GroqProvider constructor ([59952a2](https://github.com/fworks-tech/agenthood/commit/59952a26d075f987ce94fda64d7efee21c249b2d))
* remove dead ContextCompressor import that breaks build ([b1ebd38](https://github.com/fworks-tech/agenthood/commit/b1ebd388fad2b025d94cb85ba914c0467310b29a))
* remove duplicated docs ([91fe01f](https://github.com/fworks-tech/agenthood/commit/91fe01f209abf8d54ed1e201c85705116da60c1c))
* **tests:** correct Artifact interface usage and add JSON.parse error handling ([cd5e98e](https://github.com/fworks-tech/agenthood/commit/cd5e98e2dad0c942eca5623dd3e7c223e4478fa0))
* **test:** update commitlint test to import .ts config directly ([195e22d](https://github.com/fworks-tech/agenthood/commit/195e22d07cc2ed1bef12aa5edcf42ec18648c8f1))
* **vscode-extension:** move test config to src/ for 100% typescript compilation ([717d727](https://github.com/fworks-tech/agenthood/commit/717d727559c458036536afb32e34e68ee161fd77))


### chore

* **release:** mark v2.0.0 breaking changes ([23233d5](https://github.com/fworks-tech/agenthood/commit/23233d551ef3856911457fb26c0a6c84be788166))


### Features

* add GroqProvider tests, schema validation, and runtime documentation ([5a11b4a](https://github.com/fworks-tech/agenthood/commit/5a11b4a606686506a3945b66ce74eec5b39b7cd0))
* **agent:** implement ArchitectAgent, ReviewerAgent, QAAgent runtime classes ([b04072d](https://github.com/fworks-tech/agenthood/commit/b04072da8317465af8b342fec67d1b91c369c1f8))
* **commands:** add pr-sync command, PrSyncSkill, and The Manuscript workflow ([10e5e49](https://github.com/fworks-tech/agenthood/commit/10e5e490c4b0d1f5560f9fe2f87a36c1ab6feb73))
* **core:** add concurrency queue and safety guard ([694e01d](https://github.com/fworks-tech/agenthood/commit/694e01d7376f0eaaa5e63b3c0f345eb79a4785b6))
* **core:** add RiskManager, SkillRegistry discovery, dynamic routing, and README rewrite ([8b284d9](https://github.com/fworks-tech/agenthood/commit/8b284d92225f2fd1e9ea5005cfb251970f554d0c)), refs #103, #162, #102
* **core:** implement ContextCompressor with token-aware memory summarization ([cc5e078](https://github.com/fworks-tech/agenthood/commit/cc5e07801a297e6ce763264ae339e1e8579f7a6f)), refs #104
* **core:** security hardening: Ajv, API key validation, symlink checks ([5a7738f](https://github.com/fworks-tech/agenthood/commit/5a7738fcc252d6f9bacf8c584338a6290d984296))
* **llm:** add Anthropic prompt caching with cache control breakpoint ([75c13bb](https://github.com/fworks-tech/agenthood/commit/75c13bbd66e296d895f01e13f5a2c61c73e9979d))
* **llm:** implement ProviderFailover for resilience ([#161](https://github.com/fworks-tech/agenthood/issues/161)) ([b86a604](https://github.com/fworks-tech/agenthood/commit/b86a604913f997ca731fd34ba798dfe954f77fdc))
* **llm:** provider failover with circuit breaker and per-member preferences ([f68341c](https://github.com/fworks-tech/agenthood/commit/f68341c33f9baea5c8081e91ba976a1872b296f4))
* **members:** wire all 14 society members to agenthood run ([3339aec](https://github.com/fworks-tech/agenthood/commit/3339aec52eab04a4c27904856aab4cb8ac4b17bb))
* **reasoning:** implement ContextCompressor for token management ([#104](https://github.com/fworks-tech/agenthood/issues/104)) ([9558a4a](https://github.com/fworks-tech/agenthood/commit/9558a4aaca61fb4830a99432e0e3bbfb70cc66f1))
* **release:** generate user-friendly release notes via @semantic-release/exec ([d4d47c4](https://github.com/fworks-tech/agenthood/commit/d4d47c49a22067484f6aa30b1f11c14b16920910))
* **runtime:** release v2.0.0: TypeScript runtime with autonomous agent execution ([0720bd5](https://github.com/fworks-tech/agenthood/commit/0720bd5f19f8805f5859f4871bde0a2632c2f8fd)), refs #202
* ship M4 foundation - TypeScript runtime with providers, agents, skills, and CLI ([7de7215](https://github.com/fworks-tech/agenthood/commit/7de721525f9b9c9828b1791979236cce45eec642))
* **skills:** export and register SubagentTaskSkill with delegate_task name ([26bec93](https://github.com/fworks-tech/agenthood/commit/26bec93112273bd97b03bd2eb9864014d3159f45)), refs #3, #8, #9
* **skills:** implement SubagentTaskSkill for agent delegation ([#199](https://github.com/fworks-tech/agenthood/issues/199)) ([58dc11d](https://github.com/fworks-tech/agenthood/commit/58dc11dec642a9e540b92c2f859752146a8da094))
* **skills:** replace stub skills with real LLM and filesystem implementations ([4bd32ba](https://github.com/fworks-tech/agenthood/commit/4bd32bad94e8d83f0651d38cb5a3d1be91ceb0ae))
* **workflow:** replace commit listing with LLM code review by The Reviewer ([ca61f77](https://github.com/fworks-tech/agenthood/commit/ca61f7723e5953d51426c770413db945e399b586))


### BREAKING CHANGES

* **release:** The Manuscript PR body sync is replaced by The Reviewer commit review. The Python runtime and runtime/ directory are removed. The Society now runs exclusively on the TypeScript runtime with Groq as the default provider.

# [1.10.0](https://github.com/fworks-tech/agenthood/compare/v1.9.1...v1.10.0) (2026-06-20)


### Features

* **skills:** add skills/ symlinks for all 14 members and Sentinel validation ([8aef656](https://github.com/fworks-tech/agenthood/commit/8aef6568c909e665b0d3f832e5c1859282a0599f)), refs #234

## [1.9.1](https://github.com/fworks-tech/agenthood/compare/v1.9.0...v1.9.1) (2026-06-20)


### Bug Fixes

* **academy:** remove source CNAME to prevent gh-pages redirect loop ([d9231ee](https://github.com/fworks-tech/agenthood/commit/d9231ee3f08b5729f522724db6aa482331aae9b5))

# [1.9.0](https://github.com/fworks-tech/agenthood/compare/v1.8.4...v1.9.0) (2026-06-20)


### Bug Fixes

* **distribution:** add owner email and align version with repo release v1.8.4 ([d6c97d7](https://github.com/fworks-tech/agenthood/commit/d6c97d79da0335722c6c73c37ee9436ac7887a8a))
* **dot-folders:** audit and repair githooks, devcontainer, gitignore, and stale dirs ([49f43d1](https://github.com/fworks-tech/agenthood/commit/49f43d1378fb3b0117ba8804b0d44dc091fb82e2))


### Features

* **distribution:** add .claude-plugin marketplace.json for Claude Code plugin discovery ([1e5b8e6](https://github.com/fworks-tech/agenthood/commit/1e5b8e6ca2945742e7313f937ae7683333384a20)), refs #224
* **workflows:** add Herald CI summary workflow that posts PR verdict comment ([3d9da0e](https://github.com/fworks-tech/agenthood/commit/3d9da0efbfaa043983a899977c21117688a56573))

## [1.8.4](https://github.com/fworks-tech/agenthood/compare/v1.8.3...v1.8.4) (2026-06-19)


### Bug Fixes

* **academy:** revert GitHub Pages custom domain config ([#194](https://github.com/fworks-tech/agenthood/issues/194)) ([4dd1282](https://github.com/fworks-tech/agenthood/commit/4dd12825775cef36ce169a3dbee3245cbeb8c655))

## [1.8.3](https://github.com/fworks-tech/agenthood/compare/v1.8.2...v1.8.3) (2026-06-18)


### Bug Fixes

* **academy:** move CNAME to docs root for GitHub Pages ([#191](https://github.com/fworks-tech/agenthood/issues/191)) ([b662a75](https://github.com/fworks-tech/agenthood/commit/b662a75e138876677c636496e28d09db267b2b1f)), refs #185

## [1.8.2](https://github.com/fworks-tech/agenthood/compare/v1.8.1...v1.8.2) (2026-06-18)


### Bug Fixes

* **academy:** quote ADR nav title to fix YAML syntax ([#187](https://github.com/fworks-tech/agenthood/issues/187)) ([1652a28](https://github.com/fworks-tech/agenthood/commit/1652a28ed062f796d2165a255671eb35d26d2268))

## [1.8.1](https://github.com/fworks-tech/agenthood/compare/v1.8.0...v1.8.1) (2026-06-18)


### Bug Fixes

* **academy:** resolve ADR rendering and broken cross-links ([#186](https://github.com/fworks-tech/agenthood/issues/186)) ([b0085e0](https://github.com/fworks-tech/agenthood/commit/b0085e06300ab40cc409b4c4b76bceb5705d4053)), refs #185

# [1.8.0](https://github.com/fworks-tech/agenthood/compare/v1.7.2...v1.8.0) (2026-06-17)


### Features

* **registry:** submit Agenthood to SkillsMP and Skills.sh ([#184](https://github.com/fworks-tech/agenthood/issues/184)) ([84b102e](https://github.com/fworks-tech/agenthood/commit/84b102e2a6f0877bfc48a9bf049183ad7e43a537))

## [1.7.2](https://github.com/fworks-tech/agenthood/compare/v1.7.1...v1.7.2) (2026-06-17)


### Bug Fixes

* **skill:** normalize SKILL.md structure for milestone M1 ([#183](https://github.com/fworks-tech/agenthood/issues/183)) ([dd80aa4](https://github.com/fworks-tech/agenthood/commit/dd80aa495bbd3ff37d7eafd623fe20b05045c967)), refs #66

## [1.7.1](https://github.com/fworks-tech/agenthood/compare/v1.7.0...v1.7.1) (2026-06-17)


### Bug Fixes

* **docs:** correct broken ADR-010 references and Academy CTA URLs ([#180](https://github.com/fworks-tech/agenthood/issues/180)) ([670f03d](https://github.com/fworks-tech/agenthood/commit/670f03da24669455abae027e233962502119ac0f))

# [1.7.0](https://github.com/fworks-tech/agenthood/compare/v1.6.7...v1.7.0) (2026-06-17)


### Features

* **npm:** improve package visibility with better keywords and badges ([3db3493](https://github.com/fworks-tech/agenthood/commit/3db349373a901c0e3d4a0052200afde5a3c80137))

## [1.6.7](https://github.com/fworks-tech/agenthood/compare/v1.6.6...v1.6.7) (2026-06-17)


### Bug Fixes

* **ci:** remove registry-url and upgrade to Node 22 for npm OIDC ([553473a](https://github.com/fworks-tech/agenthood/commit/553473a5b1a0910c99c21fdde47b8c09695bfdff))
* **ci:** switch to OIDC trusted publisher for npm publishing ([2e9c9f0](https://github.com/fworks-tech/agenthood/commit/2e9c9f0936bdaeced41b150cc09b56a3dc75503b))

## [1.6.6](https://github.com/fworks-tech/agenthood/compare/v1.6.5...v1.6.6) (2026-06-15)


### Bug Fixes

* **ci:** restore npm auth wiring for semantic-release ([#164](https://github.com/fworks-tech/agenthood/issues/164)) ([c8ddeea](https://github.com/fworks-tech/agenthood/commit/c8ddeeaefe7d3e6f53eeff609cdd8b05c27aec40))
* **release:** enable npm publishing in semantic-release ([#146](https://github.com/fworks-tech/agenthood/issues/146)) ([8c3660e](https://github.com/fworks-tech/agenthood/commit/8c3660e3754ea57b8d6c398f13b3d85a0bbe40bd))

## [1.6.5](https://github.com/fworks-tech/agenthood/compare/v1.6.4...v1.6.5) (2026-06-13)


### Bug Fixes

* **release:** add semantic-release git plugin for changelog commits ([5c7d541](https://github.com/fworks-tech/agenthood/commit/5c7d541c388f63474dbbac740839768e1549a4ad))
* **release:** enable npm publishing in semantic-release configuration ([f54a5c9](https://github.com/fworks-tech/agenthood/commit/f54a5c9a62039dfc9966ca08e0d879492c235823))

## [1.2.3](https://github.com/fworks-tech/agenthood/compare/v1.2.2...v1.2.3) (2026-06-08)


### Bug Fixes

* **docs:** restore missing changelog entries for v1.1.0-v1.2.1 ([#83](https://github.com/fworks-tech/agenthood/issues/83)) ([b510929](https://github.com/fworks-tech/agenthood/commit/b510929bcaaf348b83e0d7ebc21f1f9a44997c6b))

## [1.2.2](https://github.com/fworks-tech/agenthood/compare/v1.2.1...v1.2.2) (2026-06-08)


### Bug Fixes

* **release:** wire up npm publishing pipeline ([#82](https://github.com/fworks-tech/agenthood/issues/82)) ([3ff1947](https://github.com/fworks-tech/agenthood/commit/3ff1947205ade82d786f1d4c38120430252a6226))

## [1.2.1](https://github.com/fworks-tech/agenthood/compare/v1.2.0...v1.2.1) (2026-06-08)


### Features

* add integration test framework and improve TypeScript setup ([#64](https://github.com/fworks-tech/agenthood/issues/64)) ([2893756](https://github.com/fworks-tech/agenthood/commit/2893756b35f7ce9248b72b103d6c7188108d6e4f)), refs #63

# [1.2.0](https://github.com/fworks-tech/agenthood/compare/v1.1.1...v1.2.0) (2026-06-02)


### Features

* **vscode:** implement workspace event bus for passive observation ([#62](https://github.com/fworks-tech/agenthood/issues/62)) ([aa3f7f4](https://github.com/fworks-tech/agenthood/commit/aa3f7f4355397705d2a50f018eb09495616a789b)), refs #56

## [1.1.1](https://github.com/fworks-tech/agenthood/compare/v1.1.0...v1.1.1) (2026-06-02)


### Bug Fixes

* **security:** remove embedded credential examples from docs ([#61](https://github.com/fworks-tech/agenthood/issues/61)) ([b090c27](https://github.com/fworks-tech/agenthood/commit/b090c279b9bcae1e967607eeaec0ec3430bd4b75))

# [1.1.0](https://github.com/fworks-tech/agenthood/compare/v1.0.3...v1.1.0) (2026-06-02)


### Bug Fixes

* **release:** drop @semantic-release/git plugin ([#55](https://github.com/fworks-tech/agenthood/issues/55)) ([d394e96](https://github.com/fworks-tech/agenthood/commit/d394e96d98125be2b0a97853ecaf077e37f4372f))


### Features

* **runtime:** bootstrap Python package and 14-member registry ([#51](https://github.com/fworks-tech/agenthood/issues/51)) ([93e58c4](https://github.com/fworks-tech/agenthood/commit/93e58c43567301627f4d756b1b4dddb2309f6a2f)), refs #45
* **vscode:** modernize with build, tests, and CI ([#54](https://github.com/fworks-tech/agenthood/issues/54)) ([46069cc](https://github.com/fworks-tech/agenthood/commit/46069cc8bf2912c5b95ec8a40ad0cd5a8a419c9e)), refs #52

## [1.0.3](https://github.com/fworks-tech/agenthood/compare/v1.0.2...v1.0.3) (2026-06-02)


### Bug Fixes

* **release:** remove prepublishonly script ([#40](https://github.com/fworks-tech/agenthood/issues/40)) ([3abe6e5](https://github.com/fworks-tech/agenthood/commit/3abe6e5ebec31d0c5bbcae6405d647b4966ca127))

## [1.0.2](https://github.com/fworks-tech/agenthood/compare/v1.0.1...v1.0.2) (2026-06-02)


### Bug Fixes

* **ci:** run npm ci before semantic-release to satisfy prepublishOnly ([#38](https://github.com/fworks-tech/agenthood/issues/38)) ([49c720f](https://github.com/fworks-tech/agenthood/commit/49c720fcd4be261c09f3399b3e66fce3b4fdfc15))
* **ci:** use npm install instead of npm ci (no lockfile) ([#39](https://github.com/fworks-tech/agenthood/issues/39)) ([ada78c7](https://github.com/fworks-tech/agenthood/commit/ada78c7acf6a08f2cc44b6ebc60c4fe3cff82b00))

## [1.0.1](https://github.com/fworks-tech/agenthood/compare/v1.0.0...v1.0.1) (2026-06-02)


### Bug Fixes

* **ci:** pass NPM_TOKEN to semantic-release and install npm plugin ([#37](https://github.com/fworks-tech/agenthood/issues/37)) ([c0879d9](https://github.com/fworks-tech/agenthood/commit/c0879d9d6ed5c4dda4f79eec597370bc4ac9cad0))
* **release:** enable npm publish now that NPM_TOKEN is configured ([#36](https://github.com/fworks-tech/agenthood/issues/36)) ([5504c76](https://github.com/fworks-tech/agenthood/commit/5504c76ca3ce70c5e3c9ef6b054f4ba559678273))

# 1.0.0 (2026-06-02)


### Bug Fixes

* **agents:** update stale member count from 13 to 14 ([6a97b3c](https://github.com/fworks-tech/agenthood/commit/6a97b3c07451b3ea321a8bc3e8ec0f05cf7c2d8a)), refs #7
* **check:** validate all 14 members in health check ([#27](https://github.com/fworks-tech/agenthood/issues/27)) ([6c6a534](https://github.com/fworks-tech/agenthood/commit/6c6a5349d3f702163b6a50a6c3b27a06d53b4649)), refs #25, #26
* **ci:** add ADR presence check to librarian.yml ([#20](https://github.com/fworks-tech/agenthood/issues/20)) ([624299e](https://github.com/fworks-tech/agenthood/commit/624299e1fdfa4aee4f92a4e7d32df850e07c28e8)), refs #11
* **ci:** add AGENTS.md to sentinel.yml trigger paths ([#19](https://github.com/fworks-tech/agenthood/issues/19)) ([d2000f9](https://github.com/fworks-tech/agenthood/commit/d2000f922a5772d2a8fff4749746e43cc14c8ce8)), refs #10
* **ci:** fix sentinel multi-word section checks ([2843b75](https://github.com/fworks-tech/agenthood/commit/2843b75e23bb121860a951a34ed9f18d39050e4a))
* **ci:** use commitlint.config.cjs for esm compat ([e16052f](https://github.com/fworks-tech/agenthood/commit/e16052f955dad8c1809b7b91ac4a30029cc34b6a))
* **conventions:** add vague-subject rule to commitlint config ([baf3b4b](https://github.com/fworks-tech/agenthood/commit/baf3b4b5f6693d17c14ed3787d972e3fb0bbed9c)), refs #8
* **docs:** correct member count to fourteen ([8aa799f](https://github.com/fworks-tech/agenthood/commit/8aa799f871f8ce35ac8512f65813c8a8dbbfd974))
* **gitmessage:** replace project-specific scope examples with generic placeholders ([fe42c99](https://github.com/fworks-tech/agenthood/commit/fe42c99a92de05acdf1d186d00b3702d005e9985)), refs #15
* **portals:** create missing linear.md and jira.md connector docs ([#28](https://github.com/fworks-tech/agenthood/issues/28)) ([0058252](https://github.com/fworks-tech/agenthood/commit/0058252e86ea2b218cd7e28b3b85db573a55cc96)), refs #24
* **release:** disable npm publish until NPM_TOKEN is configured ([#33](https://github.com/fworks-tech/agenthood/issues/33)) ([931beb3](https://github.com/fworks-tech/agenthood/commit/931beb386a7d8dc5cd23b9caeeaa591f412e6489))


### Features

* **adr:** create foundational ADRs for Agenthood's own architecture ([#30](https://github.com/fworks-tech/agenthood/issues/30)) ([86c41a7](https://github.com/fworks-tech/agenthood/commit/86c41a72357bbc5825daff226cdba32374256dca)), refs #12
* **agentic-workflows:** clarify workflow files as manual-prompt templates ([#31](https://github.com/fworks-tech/agenthood/issues/31)) ([3e64981](https://github.com/fworks-tech/agenthood/commit/3e64981311601928c8d1d5d5c7a7f8e5f61cd415)), refs #13
* **bootstrap:** add .agenthood/config.example.json reference template ([94f499e](https://github.com/fworks-tech/agenthood/commit/94f499ecaba94663bd9154a51b4c4ee7f78fd164)), refs #9
* **bootstrap:** implement agenthood setup command and init CLI ([#23](https://github.com/fworks-tech/agenthood/issues/23)) ([1f20736](https://github.com/fworks-tech/agenthood/commit/1f20736a6263b09b39088a18fd4bef1135940f7c)), refs #14
* **doorman:** add pre-push hook blocking direct push to main ([4101438](https://github.com/fworks-tech/agenthood/commit/4101438a36aecb39047ea79fb8d15a8dd57fe59e))
* **hooks:** add commit-msg hook ([a2ce2f6](https://github.com/fworks-tech/agenthood/commit/a2ce2f60cc4857ea3980bb479f2ef3b049e22f55))
* **hooks:** add pre-commit hook ([865a3df](https://github.com/fworks-tech/agenthood/commit/865a3dfb7554a98fc6ab76aead3fff757ba347c9))
* **members:** add branch scope and PR scope validation to architect and doorman ([fbc8757](https://github.com/fworks-tech/agenthood/commit/fbc8757c2e7acfdd442a3f5ad74911710e10a230))
* **members:** add N+1 commit pattern and PR granularity to scribe ([0c36975](https://github.com/fworks-tech/agenthood/commit/0c36975286448de3b3efe3e9e166f5439ea8ab74))
* **members:** add envoy ([09a7e40](https://github.com/fworks-tech/agenthood/commit/09a7e40eeccfe36f30901e8087d60a97d83d3491))
* **members:** add oracle ([fd5be2a](https://github.com/fworks-tech/agenthood/commit/fd5be2ac25038696271c40d22fb9cca19ef6a823))
* **members:** add sentinel ([323a428](https://github.com/fworks-tech/agenthood/commit/323a42886ea1fe1430b3f27b7c043ad76bf76c3c))
* **members:** add steward ([99c7203](https://github.com/fworks-tech/agenthood/commit/99c7203ecd34053f0b4c40f8b3c309d5c9728417))
* **members:** add warden ([029c4d3](https://github.com/fworks-tech/agenthood/commit/029c4d37c90b36e33ffa07a36d5aa8ad0ccb54c6))
* **members:** register oracle and envoy in indexes ([b36358e](https://github.com/fworks-tech/agenthood/commit/b36358ebc339be3d9d1a8f60ddd952a6bdc2e480))
* **members:** register sentinel and warden in indexes ([21f45af](https://github.com/fworks-tech/agenthood/commit/21f45af230ee5465b9532fa13656031a58317b60))
* **platform:** add npm package, VS Code extension, portals rename, and INITIATION ([cd83c19](https://github.com/fworks-tech/agenthood/commit/cd83c19ddabfbd439c540dc5e97600ae35d00af1))
* **setup:** add setup.sh, makefile, devcontainer ([f5165a9](https://github.com/fworks-tech/agenthood/commit/f5165a9266672db9a19039ac05a4a9f598ed16cf))
* **society:** add skill files, rituals, agentic workflows, CI, and intelligence ([94ad925](https://github.com/fworks-tech/agenthood/commit/94ad9252d9c190936f043f29af135f89c79b8af9))

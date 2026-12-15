# ADR-053: No Built-in LLM Provider Preference

**Date:** 2026-12-15
**Status:** Accepted
**Supersedes:** None
**Amends:** ADR-042 (member preferred provider), ADR-009 (default provider)

## Context

ADR-009 made Groq the default free provider. ADR-042 then routed member runs
through a per-member preference, and every shipped member declared
`opencode-go`, with the example config listing OpenCode Go first. Agenthood is
an open-source product that runs on any of seven providers through
`ILLMProvider`; a vendor preference baked into the Society reads as lock-in,
and the documentation was ambiguous about whether OpenCode Go or Groq was "the
default". The provider is an operator choice, not a product opinion.

## Decision

**1. Members carry no provider preference.** `MemberSpec.preferredProvider` is
optional and unset for every shipped member. It remains available as an
explicit host pin for embedded deployments (`CustomMemberDefinition`).

**2. Provider resolution is operator-first.** A member run resolves the
provider from: `config.provider`, then an explicit host pin, then the
`providers[]` order (priority), then the environment.

**3. Environment fallback is neutral.** With no provider configured, exactly
one provider API key in the environment selects that provider. Zero keys,
several keys, or one key shared by several providers fails with a message
explaining how to choose (`.agenthood/config.json` or `--provider`) instead of
silently picking one.

**4. Validation uses the same rule.** `validateApiKeys` resolves the primary
provider through the same neutral path and defers when nothing is selected, so
a non-Groq setup is never rejected as a missing `GROQ_API_KEY`.

**5. The example configuration lists no provider.** `.agenthood/config.example.json`
ships `providers: []`; the operator adds the providers they have keys for.

## Consequences

- Setup must name a provider, either in config or through a sole environment
  key; `agenthood doctor` and the error messages say how.
- Existing installations with a `providers` list keep working unchanged; their
  order now fully decides.
- Failover order in the notes is the operator's, not a member's.
- The runtime stays provider-agnostic, which is the product claim it makes.

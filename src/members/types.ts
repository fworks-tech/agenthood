/**
 * src/members/types.ts
 *
 * Types for the Society members. Every member is described by a `MemberSpec`
 * that captures the role, tool scope, permission profile, and preferred LLM
 * provider. Specs are derived from `docs/architecture/agent-system.md` and
 * `docs/architecture/provider-failover.md` and are the single source of truth for
 * what each member is allowed to do in the TypeScript runtime.
 */

export type PermissionProfile = 'restricted' | 'standard' | 'trusted'

export type ProviderName = 'anthropic' | 'groq' | 'openai' | 'ollama' | 'opencode' | 'opencode-go' | 'openrouter'

export type MemberCategory = 'engineering' | 'validation' | 'knowledge' | 'lifecycle'

export type OutputFormatMode = 'strict' | 'lenient'

export interface MemberFrontMatter {
  name: string
  description: string
  license?: string
  output_format?: string
  output_format_mode?: OutputFormatMode
}

export interface MemberSpec {
  name: string
  description: string
  category: MemberCategory
  tagline: string
  permissionProfile: PermissionProfile
  /** Opt-in host pinning; the Society ships no preference (provider comes from config). */
  preferredProvider?: ProviderName
  tools: string[]
  /** The raw declaration; MCP tools resolve against it per run, since servers are unknown here (ADR-047) */
  declaredTools?: string[]
  systemPrompt: string
  sourcePath: string
  /** Opt-in: grants the delegate_task tool so the member can call other agents */
  canDelegate?: boolean
  /** Regex the run output must match; unset = no format validation */
  output_format?: string
  /** Whether a format deviation fails the run (strict) or warns (lenient) */
  output_format_mode?: OutputFormatMode
  /** Per-member model override; wins over the shared config model for this run */
  model?: string
}

/**
 * A host-registered member (Atlaslink custom agents). Everything optional
 * defaults to the narrowest profile, so an incomplete definition fails closed.
 */
export interface CustomMemberDefinition {
  /** Slug, `[a-z0-9][a-z0-9-]{1,63}`; must not collide with an existing member. */
  name: string
  description: string
  /** Body only: frontmatter is optional and not required. */
  systemPrompt: string
  category?: MemberCategory
  tagline?: string
  permissionProfile?: PermissionProfile
  preferredProvider?: ProviderName
  /** Intersected with the profile's tools; can only narrow, never expand. */
  tools?: string[]
  /** Per-agent model override */
  model?: string
  canDelegate?: boolean
}

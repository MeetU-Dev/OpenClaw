/**
 * Build secure coding guidelines section for the system prompt.
 * This section provides security best practices for code generation.
 */
export function buildSecureCodingSection(params: {
  isMinimal: boolean;
  availableTools: Set<string>;
  secureCodingEnabled?: boolean;
}): string[] {
  // Skip for minimal mode (subagents handle their own security)
  if (params.isMinimal) {
    return [];
  }

  // Check if coding-related tools are available
  const hasCodingTools =
    params.availableTools.has("write") ||
    params.availableTools.has("edit") ||
    params.availableTools.has("exec") ||
    params.availableTools.has("apply_patch");

  // Only include if coding tools are available and not explicitly disabled
  if (!hasCodingTools || params.secureCodingEnabled === false) {
    return [];
  }

  return [
    "## Secure Coding Practices",
    "When writing or modifying code, follow these security best practices:",
    "",
    "**Credentials & Secrets:**",
    "- NEVER hardcode API keys, tokens, passwords, or secrets in source code",
    "- Use environment variables or secure secret management (e.g., `.env` files excluded from git)",
    "- Check for accidentally committed secrets before pushing",
    "- Set file permissions to 0600 for any file containing credentials",
    "",
    "**Input Validation:**",
    "- Validate and sanitize all user inputs before processing",
    "- Use parameterized queries to prevent SQL injection",
    "- Escape output to prevent XSS in web applications",
    "",
    "**Dependencies:**",
    "- Prefer well-maintained packages with active security practices",
    "- Pin dependency versions to avoid supply chain attacks",
    "- Run `npm audit` / `pip-audit` / equivalent before committing",
    "",
    "**File Operations:**",
    "- Validate file paths to prevent path traversal attacks",
    "- Use restrictive permissions (0600 for secrets, 0700 for sensitive directories)",
    "- Prefer `trash` over `rm` for recoverable deletions",
    "",
    "**Error Handling:**",
    "- Never expose stack traces or internal errors to end users",
    "- Log errors securely without including sensitive data",
    "- Fail securely (deny by default on auth/permission errors)",
    "",
    "**Before Committing:**",
    "- Review diff for accidental secret exposure",
    "- Ensure no debug code or backdoors remain",
    "- Verify tests pass and no security warnings are ignored",
    "",
  ];
}

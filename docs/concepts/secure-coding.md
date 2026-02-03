---
summary: "Secure coding guidelines for AI-generated code"
read_when:
  - Configuring security settings
  - Understanding code generation safeguards
title: "Secure Coding Guidelines"
---

# Secure Coding Guidelines

OpenClaw includes built-in security guidelines for AI-generated code. When the agent writes or modifies code, these guidelines are automatically included in the system prompt.

## What's Covered

The secure coding guidelines include:

### Credentials & Secrets
- Never hardcode API keys, tokens, or passwords
- Use environment variables or secret management
- Check for accidentally committed secrets
- Set proper file permissions (0600) for credential files

### Input Validation
- Validate and sanitize all user inputs
- Use parameterized queries for SQL
- Escape output to prevent XSS

### Dependencies
- Prefer well-maintained packages
- Pin dependency versions
- Run security audits before committing

### File Operations
- Validate file paths to prevent traversal attacks
- Use restrictive permissions
- Prefer recoverable deletions (`trash` > `rm`)

### Error Handling
- Never expose stack traces to end users
- Log errors without sensitive data
- Fail securely (deny by default)

### Pre-Commit Checks
- Review diffs for secret exposure
- Remove debug code and backdoors
- Verify tests pass

## Configuration

Secure coding guidelines are **enabled by default** when coding tools (write, edit, exec, apply_patch) are available.

To explicitly disable:

```json5
{
  agents: {
    defaults: {
      secureCodingGuidelines: false
    }
  }
}
```

## When It Applies

The guidelines are included in the system prompt when:
1. Coding tools are available (write, edit, exec, or apply_patch)
2. The agent is in "full" prompt mode (not minimal/subagent mode)
3. `secureCodingGuidelines` is not explicitly set to `false`

## Best Practices

Even with guidelines enabled, consider:

1. **Code Review**: Review AI-generated code before deployment
2. **Security Scanning**: Use automated tools like `npm audit`, `trivy`, or `detect-secrets`
3. **Least Privilege**: Limit agent permissions where possible
4. **Sandboxing**: Run untrusted code in sandboxed environments

## See Also

- [Security Audit](/gateway/security-audit) — Run security audits
- [Sandbox](/gateway/sandboxing) — Sandboxed code execution
- [Tool Policies](/gateway/tools) — Restrict tool access

# Security Policy

## Scope

This document defines the security practices, policies, and procedures governing the xConnect Load Testing Framework. It covers the handling of credentials, test data, environment configuration, and vulnerability management.

---

## Supported Versions

| Version | Supported |
|---------|-----------|
| 2.x | Yes |
| 1.x | Limited (critical fixes only) |
| < 1.0 | No |

---

## Credential Management

### Principles
1. **No hardcoded credentials** — credentials must never appear in source code
2. **Environment variables only** — all secrets passed via environment variables or `.env` files
3. **`.env` files excluded from version control** — `.env` is in `.gitignore`
4. **`.env.example` contains placeholder values only** — never real credentials
5. **Session tokens treated as secrets** — `SESSION_ID`, `AUTH_TOKEN` etc. have same protection as passwords

### Configuration
```bash
# .env.example (safe to commit - placeholder values only)
USER_ID=0
FREELANCER_ID=0
SESSION_ID=your-session-id-here
```

```bash
# .env (NEVER commit - contains real credentials)
USER_ID=1778
FREELANCER_ID=6514
SESSION_ID=abc123def456...
```

### Credential Rotation
- Session IDs should be rotated regularly
- Compromised credentials must be invalidated immediately
- Notify the QA team when rotating shared test credentials

---

## Test Data Security

### Data Classification
| Category | Examples | Handling |
|----------|----------|----------|
| Public | Search terms, job IDs | No restrictions |
| Internal | Test user IDs, freelancer IDs | Store in config, not in code |
| Sensitive | Real user data, PII | Never include in test data files |
| Restricted | Production credentials, API keys | Environment variables only |

### Prohibited Practices
- Including real user personal data in test CSV files
- Using production credentials in test scripts
- Logging or printing authentication tokens, passwords, or session IDs
- Committing `.env` files or any file containing real credentials

### Upload File Security
Sample upload files in `tests/data/uploads/` must:
- Be generic test files (not actual user documents)
- Not contain metadata with personal information
- Be cleared of any sensitive embedded data

---

## Vulnerability Reporting

### Reporting Process
If you discover a security vulnerability in this framework:

1. **Do not** create a public GitHub issue
2. Send details to the Innodata QA team directly
3. Include:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if available)

### What to Report
- Exposure of credentials or sensitive data in test artifacts
- Insecure handling of authentication tokens
- Test scripts that could be used maliciously against production systems
- Configuration that could expose internal systems or data

### Response Timeline
| Severity | Initial Response | Fix Timeline |
|----------|-----------------|--------------|
| Critical | 24 hours | 7 days |
| High | 48 hours | 14 days |
| Medium | 5 days | 30 days |
| Low | 14 days | 90 days |

---

## Secure Development Practices

### Code Review Security Checklist
- [ ] No hardcoded credentials, tokens, or secrets
- [ ] No logging of sensitive data (passwords, tokens, PII)
- [ ] Environment variables used for all configurable values
- [ ] `.env.example` only contains placeholder values
- [ ] No production API keys or endpoints exposed
- [ ] Test data files don't contain real user information
- [ ] Output reports don't expose sensitive response data

### Script Security
- Automation scripts must not accept credentials as command-line arguments (use environment variables)
- Scripts should not store credentials in log files or intermediate files
- Shell scripts should use `set -o nounset` to error on undefined variables
- Batch scripts should validate environment variables before execution

### Container Security
- Docker containers use the official `grafana/k6:latest` base image (minimal attack surface)
- No credentials embedded in Dockerfiles
- Docker Compose files use external environment files (`.env`) for secrets
- Container ports should not be exposed to untrusted networks
- InfluxDB and Grafana services (monitoring stack) should be network-isolated

---

## Access Control

### Repository Access
- Write access granted only to Innodata QA team members
- Pull requests require at least one reviewer
- Branch protection enforced on `main` branch

### Environment Access
| Environment | Access Level | Authentication |
|-------------|-------------|---------------|
| Test/dev | Test engineers | Session-based |
| Staging | QA team | VPN + credentials |
| Production | Read-only monitoring only | Restricted tokens |

### Monitoring Stack Security
- Grafana (port 3000) should not be exposed to the public internet
- InfluxDB (port 8086) should only accept connections from trusted sources
- Default Grafana admin credentials must be changed
- Use Grafana authentication (OAuth/LDAP) in production setups

---

## Incident Response

### Security Incident Classification
| Class | Definition | Example |
|-------|-----------|---------|
| P1 | Credential exposure | Session ID committed to public repo |
| P2 | Data exposure | Test data files containing PII |
| P3 | Configuration exposure | Internal endpoint URLs exposed |
| P4 | Minor | Verbose error messages in reports |

### Response Procedure (P1/P2)
1. **Immediately** revoke exposed credentials
2. **Contact** repository admin to remove exposed data from git history
3. **Rotate** all affected credentials
4. **Investigate** how the exposure occurred
5. **Document** incident and preventive measures
6. **Notify** affected stakeholders within 24 hours

---

## Related Documents

- [Configuration Guide](CONFIGURATION.md) - Secure configuration practices
- [Contributing Guide](CONTRIBUTING.md) - Development security checklist
- [Code of Conduct](CODE_OF_CONDUCT.md) - Expected behavior

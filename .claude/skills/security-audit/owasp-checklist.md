# OWASP Top 10 Checklist

## A01: Broken Access Control
- [ ] Auth check on every protected endpoint
- [ ] IDOR checks — validate resource ownership
- [ ] No privilege escalation vectors

## A02: Cryptographic Failures
- [ ] No hardcoded secrets
- [ ] Sensitive data encrypted at rest
- [ ] TLS everywhere

## A03: Injection
- [ ] Parameterized queries only
- [ ] Input sanitized before rendering
- [ ] No eval() or dynamic code execution

## A04: Insecure Design
- [ ] Rate limiting on sensitive ops
- [ ] Defense in depth

## A05: Security Misconfiguration
- [ ] No default creds
- [ ] Debug mode off in prod
- [ ] Security headers set

## A06: Vulnerable Components
- [ ] npm audit clean
- [ ] No known CVEs in deps

## A07: Auth Failures
- [ ] Brute force protection
- [ ] Session management correct
- [ ] MFA on admin accounts

## A08: Software Integrity
- [ ] Subresource integrity on CDN assets
- [ ] Signed container images

## A09: Logging Failures
- [ ] Security events logged
- [ ] Logs don't contain PII
- [ ] Alerts on suspicious patterns

## A10: SSRF
- [ ] URL inputs validated against allowlist
- [ ] Internal metadata URLs blocked

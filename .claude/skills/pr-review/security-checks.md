# Security Review Checklist

- [ ] No secrets or credentials in code
- [ ] All inputs validated with Zod
- [ ] SQL uses parameterized queries
- [ ] No path traversal vulnerabilities
- [ ] Auth checks on all new endpoints
- [ ] Rate limiting on sensitive operations
- [ ] No SSRF vectors in URL inputs
- [ ] File uploads validated MIME + size

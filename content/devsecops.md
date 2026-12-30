# DevSecOps

Security scanning, identity, secrets and shift-left controls.

## Pipeline security

### What is shift-left security?

Introduce security checks early in development, such as secret scanning, dependency checks and infrastructure policy validation, rather than relying only on production controls.

### How do you scan Terraform or container images?

Use approved scanners such as Trivy to identify configuration issues or known vulnerabilities. Define a policy for severity thresholds and exceptions.

```bash
trivy config --exit-code 1 --severity HIGH,CRITICAL .
trivy image --exit-code 1 --severity HIGH,CRITICAL myapp:1.0
```

### How do you manage application secrets?

Use Azure Key Vault or another approved secret store. Prefer managed identities, restrict access, rotate credentials and prevent secrets from appearing in logs, Git, image layers or pipeline artifacts.

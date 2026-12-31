# DevSecOps

Security scanning, identity, secrets and shift-left controls.

## Introduction

### DevSecOps workflow

Integrate security review and automation throughout design, coding, build, deployment and operation.

## Architecture

### CI/CD security gates

Use layered checks before deployment and protected approvals for high-risk environments. Document exception ownership.

## Scanning Tools

### Static analysis and secret scanning

Static analyzers inspect source code; secret scanners detect accidental credential exposure. Review findings and rotate exposed credentials.

### Software composition analysis

Identify vulnerable dependencies and track remediation. Record accepted exceptions with expiration dates.

### IaC configuration scanning

Tools such as Trivy and Checkov can analyze infrastructure configuration for known patterns. Review findings in context.

### Container image scanning

Scan built images for known vulnerabilities and establish thresholds and remediation ownership.

## Identity & Access

### Least privilege and workload federation

Use narrowly scoped identities and short-lived federated credentials instead of stored long-lived secrets when supported.

## Secrets Management

### Key Vault and pipeline secrets

Store sensitive values in approved vaults, grant only required access and prevent logging of secret values.

## Supply Chain

### Artifacts and provenance

Version artifacts, restrict registry writes, verify expected sources and retain build metadata.

## Best Practices

### Threat modeling and risk exceptions

Identify assets, threats and mitigations. Document any temporary security exception and review it regularly.

## Practical Examples

### Infrastructure and image scans

Run approved scanner checks as CI steps and fail based on the project's agreed policy.

#### Example

```bash
trivy config --exit-code 1 --severity HIGH,CRITICAL .
trivy image --exit-code 1 --severity HIGH,CRITICAL myapp:1.0
```

## Production Scenarios

### Responding to a critical finding

Verify affected assets, prioritize exposure, fix or mitigate, test and deploy through a controlled change, then monitor.

## Interview Questions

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

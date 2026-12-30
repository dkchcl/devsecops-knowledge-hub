# Real Projects

Practical implementation patterns for infrastructure automation and migration.

## Enterprise Azure automation

### How would you design a multi-environment infrastructure pipeline?

Use reusable Terraform modules with DEV, QA and PROD configurations; separate state and service connections; validate on PRs; plan after scanning; require approval before applying; schedule independent drift detection.

### How would you migrate a monolithic application to Azure?

Assess dependencies, traffic and recovery objectives. Provision network, compute and data services; migrate and test; plan DNS cutover; monitor the service and maintain a tested rollback plan.

### How would you implement centralized monitoring?

Define valuable signals and retention, route diagnostics to approved workspaces, configure alert rules and action groups, and build dashboards for health and operational ownership.

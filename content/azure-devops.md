# Azure DevOps

CI/CD pipelines, repositories, approvals, service connections and release troubleshooting.

## Pipeline fundamentals

### What is Azure DevOps?

Azure DevOps is a development collaboration suite with Boards, Repos, Pipelines, Test Plans and Artifacts. Pipelines automate build, test and deployment workflows.

### What are stages, jobs and steps?

A stage is a major workflow phase. A job groups steps that run on an agent or server. A step is an individual task or script.

### How do you enforce stage dependencies?

Use dependsOn and the succeeded() condition. A dependent stage should run only after its required stages complete successfully.

```yaml
stages:
- stage: Scan
  jobs:
  - job: Validate
    steps:
    - script: echo Validate
- stage: Plan
  dependsOn: Scan
  condition: succeeded()
  jobs:
  - job: TerraformPlan
    steps:
    - script: echo Plan
```

## Security, approval & troubleshooting

### How do you use Workload Identity Federation?

Create an Azure Resource Manager service connection configured for workload identity federation. Establish the federated credential, scope Azure RBAC to the required resources, and authorize only required pipelines.

### How do you restrict deployment to main?

Use branch policies with required PR validation and review, run scans and plan against feature branches, and require the main-branch condition and protected environment approvals for apply.

### How do you troubleshoot a deployment failure?

Review the failed job logs, validate the artifact and environment configuration, check permissions and network connectivity, inspect target service logs, and use a tested rollback procedure if needed.

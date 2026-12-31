# Azure DevOps

CI/CD pipelines, repositories, approvals, service connections and release troubleshooting.

## Introduction

### Azure DevOps services

Boards supports planning; Repos supports source control; Pipelines automates delivery; Test Plans supports testing; Artifacts hosts packages.

## Architecture

### Organization, project and agent

Projects organize repositories, pipelines and teams. Agents execute pipeline jobs using assigned pools and permissions.

## Azure Boards

### Work items and sprints

Use work items to capture requirements, tasks and defects. Link work to implementation and track delivery through sprints or boards.

## Azure Repos

### Repositories and Git branches

Organize code in repositories. Use short-lived feature branches, pull requests and required validation before merging to main.

### Branch policies and pull requests

Require appropriate reviewers and build validation. Restrict bypass permissions and protect release branches.

## Azure Pipelines - CI/CD

### Continuous Integration

CI frequently integrates changes and runs automated build, tests and scanning to detect issues early.

### Continuous Delivery and Deployment

Continuous delivery keeps changes releasable; deployment automates rollout to a target. Use checks and approvals according to risk.

## Azure Pipelines - Components

### Triggers

Triggers determine when a pipeline starts. For Azure Repos Git PR validation, configure the build validation branch policy.

### Stages

Stages divide work into major phases such as Scan, Plan and Apply. Declare dependencies and conditions.

### Jobs and Steps

Jobs execute on agents or supported server jobs. Steps perform scripts or tasks within a job.

### Tasks

Tasks are reusable pipeline operations. Script steps execute commands using the agent environment.

### Variables and Variable Groups

Use variables for configuration values and variable groups for shared settings. Protect secret variables and restrict pipeline access.

### Runtime Parameters

Parameters are typed inputs evaluated during template expansion. Use them for controlled environment selection or workflow options.

### Templates

Templates reuse pipeline YAML and enforce shared patterns. Maintain versioned templates and review changes.

### Agent Pools

Agents execute jobs. Use approved hosted or self-hosted pools, isolate production agents and restrict access.

### Pipeline Artifacts

Publish build outputs or reviewed Terraform plans for use in later jobs. Limit artifact access and retention if content is sensitive.

### Environments and deployment jobs

Associate deployment jobs with protected environments to track deployment history and enforce checks.

### Service Connections

Service connections authenticate pipelines to Azure or other services. Prefer Workload Identity Federation for supported Azure Resource Manager connections.

### Approvals and checks

Configure protected resource checks, including approval where required, outside untrusted pipeline YAML.

## Azure Test Plans

### Test cases and suites

Define reusable test cases, organize them into suites and record execution results for release decisions.

## Azure Artifacts

### Feeds and packages

Use controlled feeds to distribute packages. Establish permissions, versioning and retention policies.

## Security

### DevSecOps pipeline gates

Run infrastructure validation, secret scanning, dependency and configuration checks. Protect service connections and production approvals.

## Best Practices

### Multi-environment Terraform workflow

Use separate identities and state for DEV, QA and PROD. Scan and plan before approval; apply only from trusted main runs.

## Practical Examples

### Stage dependency YAML

The Plan stage depends on Scan. The succeeded() condition blocks Plan if its dependency fails.

#### Example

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
  - job: Plan
    steps:
    - script: echo Plan
```

## Production Scenarios

### Deployment failure and rollback

Inspect logs, artifacts, identity, target health and configuration. Redeploy a known-good application release where appropriate; Terraform recovery requires a fresh reviewed plan.

## Interview Questions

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


### How do you use Workload Identity Federation?

Create an Azure Resource Manager service connection configured for workload identity federation. Establish the federated credential, scope Azure RBAC to the required resources, and authorize only required pipelines.

### How do you restrict deployment to main?

Use branch policies with required PR validation and review, run scans and plan against feature branches, and require the main-branch condition and protected environment approvals for apply.

### How do you troubleshoot a deployment failure?

Review the failed job logs, validate the artifact and environment configuration, check permissions and network connectivity, inspect target service logs, and use a tested rollback procedure if needed.

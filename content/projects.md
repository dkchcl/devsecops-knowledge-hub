# Real Projects

Practical implementation patterns for infrastructure automation and migration.

## Introduction

### Project documentation format

Record objectives, constraints, architecture, implementation, validation, cost, operations and recovery.

## Architecture

### Multi-environment Azure platform

Separate environments with scoped identities, state, network design and governance. Reuse common Terraform modules.

## Infrastructure Automation

### Terraform delivery pipeline

Validate and scan code, plan using the target identity, review and approve changes, apply and schedule drift checks.

### Drift monitoring

Schedule read-oriented detection, classify plan exit codes and notify the operations team without exposing sensitive plan data.

## Migration

### Monolith to Azure

Assess dependencies, network and data; migrate in phases with validation and controlled DNS cutover. Prepare recovery procedures.

### VM and VMSS platform

Choose compute capacity and availability patterns, configure load balancing and monitor application health.

## Container Platform

### AKS microservices

Package services, configure workloads and routing, isolate data access, enforce readiness and monitor the platform.

## CI/CD

### Application deployment

Build immutable versioned artifacts, run checks, deploy through protected environments and validate service readiness.

## Security

### Governance and recovery

Configure least privilege, approved secret stores, network controls, backups and meaningful recovery tests.

## Practical Examples

### Release checklist

Record artifact version, configuration, approval, planned rollout method, readiness checks, monitoring and rollback criteria.

## Production Scenarios

### Incident and change management

Capture incident evidence, identify the root cause, mitigate, verify recovery and create tracked preventive actions.

## Interview Questions

### How would you design a multi-environment infrastructure pipeline?

Use reusable Terraform modules with DEV, QA and PROD configurations; separate state and service connections; validate on PRs; plan after scanning; require approval before applying; schedule independent drift detection.

### How would you migrate a monolithic application to Azure?

Assess dependencies, traffic and recovery objectives. Provision network, compute and data services; migrate and test; plan DNS cutover; monitor the service and maintain a tested rollback plan.

### How would you implement centralized monitoring?

Define valuable signals and retention, route diagnostics to approved workspaces, configure alert rules and action groups, and build dashboards for health and operational ownership.

# Azure Cloud

Core Azure services, identity, networking, compute and resilient infrastructure.

## Introduction

### Azure resource hierarchy

Azure resources are organized into resource groups and subscriptions. Management groups can organize subscriptions for governance.

## Architecture

### Landing zones

A landing zone establishes identity, networking, security, governance and operational foundations for workloads.

## Identity & Access

### Microsoft Entra ID and RBAC

Entra identities authenticate; Azure RBAC controls permitted management or data actions at assigned scope. Prefer narrowly scoped roles.

### Managed identity

System-assigned identities follow the resource lifecycle. User-assigned identities are independent and can be shared by authorized resources.

## Networking

### Virtual networks and subnets

A virtual network provides private address space. Subnets divide it for workload placement and security policies.

### NSG and Azure Firewall

NSGs filter traffic at subnet or interface scope. Azure Firewall provides centralized network security controls; design routing and rule ownership deliberately.

### Private endpoints and DNS

A private endpoint assigns a private IP for access to a supported service. Configure DNS so clients resolve the service correctly.

## Compute

### Virtual machines and VM Scale Sets

VMs provide configurable compute. Scale sets manage groups of instances and can support scaling and availability designs.

### App Service and AKS

App Service provides managed web hosting. AKS provides managed Kubernetes orchestration. Choose according to workload operational requirements.

## Load Balancing

### Application Gateway and Load Balancer

Application Gateway handles HTTP(S) routing at Layer 7. Azure Load Balancer handles TCP/UDP flows at Layer 4.

## Storage & Databases

### Blob, Files and managed databases

Select object storage, file shares or managed databases according to access patterns, durability, retention and performance needs.

## Security

### Key Vault and network isolation

Use identity-based access to secrets and keys, restrict public connectivity as appropriate and configure monitoring and rotation.

## Monitoring & Recovery

### Azure Monitor and Azure Backup

Collect workload telemetry and establish recoverable backups. Test restores against documented recovery objectives.

## Governance

### Azure Policy and tags

Policy can audit or enforce resource rules. Standardize tags for ownership, cost reporting and operational responsibility.

## Practical Examples

### Azure CLI discovery

List the current subscription, resource groups and resources before performing changes. Confirm the intended scope.

#### Example

```powershell
az account show
az group list --output table
az resource list --output table
```

## Production Scenarios

### Hub-spoke application platform

Use a shared hub for connectivity and security, spokes for workloads, private access to data services, resilient routing and monitored ingress.

## Interview Questions

### What is a managed identity?

A managed identity is a Microsoft Entra identity associated with an Azure resource. Supported workloads can request tokens without storing credentials. System-assigned identities follow the resource lifecycle; user-assigned identities are separate resources.

### App registration vs service principal?

An app registration defines an application identity and configuration. A service principal represents that application in a tenant and is the identity to which Azure RBAC roles are generally assigned.


### What is an Azure private endpoint?

A private endpoint provides a private IP address in your virtual network for a supported service. Configure private DNS resolution and restrict public access where appropriate.

### Application Gateway vs Load Balancer?

Azure Application Gateway is a Layer 7 HTTP(S) reverse proxy with application routing features. Azure Load Balancer operates at Layer 4 for TCP/UDP traffic.

### How do you design a scalable VM application?

Use a VM Scale Set, health probes, load balancing, autoscale rules and image or extension-based deployment. Design across availability zones where supported, monitor health and test recovery.

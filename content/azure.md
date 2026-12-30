# Azure Cloud

Core Azure services, identity, networking, compute and resilient infrastructure.

## Identity & access

### What is a managed identity?

A managed identity is a Microsoft Entra identity associated with an Azure resource. Supported workloads can request tokens without storing credentials. System-assigned identities follow the resource lifecycle; user-assigned identities are separate resources.

### App registration vs service principal?

An app registration defines an application identity and configuration. A service principal represents that application in a tenant and is the identity to which Azure RBAC roles are generally assigned.

## Networking & compute

### What is an Azure private endpoint?

A private endpoint provides a private IP address in your virtual network for a supported service. Configure private DNS resolution and restrict public access where appropriate.

### Application Gateway vs Load Balancer?

Azure Application Gateway is a Layer 7 HTTP(S) reverse proxy with application routing features. Azure Load Balancer operates at Layer 4 for TCP/UDP traffic.

### How do you design a scalable VM application?

Use a VM Scale Set, health probes, load balancing, autoscale rules and image or extension-based deployment. Design across availability zones where supported, monitor health and test recovery.

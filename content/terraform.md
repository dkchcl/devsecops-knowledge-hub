# Terraform

Infrastructure as Code, state management, reusable modules and secure Azure deployments.

## Introduction

### Infrastructure as Code

IaC describes infrastructure in source-controlled configuration. Terraform compares the desired configuration with state and provider API data to propose changes.

## Architecture

### Terraform Core

Terraform Core evaluates configuration, constructs a dependency graph, compares state with remote resources, and coordinates provider operations.

### Providers and dependency graph

Providers implement resource and data source operations. References establish implicit dependencies; use explicit dependencies only when Terraform cannot infer the relationship.

## Installation

### Local setup

Install Terraform from HashiCorp, add it to PATH, and confirm with the commands below. Authenticate the Azure provider using an approved identity. Use separate environments for testing.

#### Example

```powershell
terraform version
```

## Blocks

### Terraform Block

The terraform block defines required versions, required providers and backend settings.

#### Example

```hcl
terraform {
  required_providers {
    azurerm = {
      source = "hashicorp/azurerm"
    }
  }
}
```

### Provider Block

Configures the provider instance, including authentication and provider-specific features. Prefer identity-based authentication over credentials stored in files.

#### Example

```hcl
provider "azurerm" {
  features {}
}
```

### Resource Block

Declares infrastructure Terraform manages. A resource has a type, local name, arguments and exported attributes.

#### Example

```hcl
resource "azurerm_resource_group" "example" {
  name     = "dev-rg"
  location = "Central India"
}
```

### Data Block

Reads information from an existing object without declaring that Terraform should create it.

#### Example

```hcl
data "azurerm_resource_group" "existing" {
  name = "existing-rg"
}
```

### Variable Block

Declares an input with a name, type, optional default and validation rules.

#### Example

```hcl
variable "environment" {
  type    = string
  default = "dev"
}
```

### Output Block

Exposes values to callers or to Terraform output. Sensitive outputs must still be protected in state.

#### Example

```hcl
output "resource_group_id" {
  value = azurerm_resource_group.example.id
}
```

### Locals Block

Names expressions used repeatedly within the module.

#### Example

```hcl
locals {
  name = "platform-${var.environment}"
}
```

### Module Block

Calls another Terraform module and passes its inputs.

#### Example

```hcl
module "network" {
  source      = "./modules/network"
  environment = var.environment
}
```

## Arguments

### Required and optional arguments

Arguments configure provider objects. Required arguments must be supplied; optional arguments may have defaults. Supported arguments differ by resource type.

### Meta-arguments

count creates indexed instances; for_each uses stable keys; depends_on declares explicit dependencies; lifecycle changes resource lifecycle behavior. Review the plan when changing instance addresses.

## Variables

### Input variables and types

Use string, number, bool, list, set, map, tuple or object constraints as appropriate. Validation can reject unacceptable values before provisioning.

### Local values and environment variables

Local values reduce repetition. Inputs can be supplied with tfvars files, command-line options or TF_VAR_ variables. Keep secrets out of committed files.

## Modules

### Root and child modules

The root module is the directory Terraform runs in. Child modules supply reusable resource configurations through declared inputs and outputs.

### Reusable Azure modules

Build modules for resource groups, networking, compute and security with clear contracts. Pin remote module versions and test changes before upgrading consumers.

## Functions

### Collection and string functions

Use functions such as lookup, merge, flatten, join and format to transform values. Prefer readable expressions and handle missing keys intentionally.

#### Example

```hcl
locals {
  tags = merge(var.common_tags, { Environment = var.environment })
}
```

## State Management

### State file and remote backend

State maps addresses to actual resources. Store Azure remote state in protected Blob Storage with restricted access, encryption and separate environment keys.

### State locking and drift

State locking prevents competing writes. Scheduled plans can detect drift from out-of-band changes. Investigate before applying.

## Commands

### Terraform workflow commands

Initialize providers and backend, format and validate HCL, create a saved plan, review it and apply that same plan.

#### Example

```powershell
terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
# Review the saved plan before applying.
terraform show tfplan
```

### Import and state inspection

Import associates an existing resource with a Terraform address. Inspect with terraform state list and terraform state show. Review configuration and plan before applying.

## Security

### Secrets and identity

Use federated workload identities, least-privilege access and a protected state backend. Never commit secrets or plan artifacts containing sensitive values.

## Best Practices

### Environment organization

Maintain DEV, QA and PROD environment roots, separate state, reusable modules and protected deployment identities. Review plans through CI/CD.

## Practical Examples

### Azure resource group

Declare an Azure resource group as a small starting resource. Initialize and review a plan in a sandbox subscription first.

#### Example

```hcl
resource "azurerm_resource_group" "example" {
  name     = "dev-platform-rg"
  location = "Central India"
}
```

## Production Scenarios

### Multi-subscription deployment

Run security scanning and validation, produce a plan using the selected subscription identity, require approval, apply the reviewed plan and monitor drift. Keep production permissions isolated.

### Recovery after failed apply

Inspect logs and state, identify partially applied changes, correct the issue, generate a fresh plan, review and retry. Avoid blindly restoring state.

## Interview Questions

### What is Terraform?

Terraform is an Infrastructure as Code tool. It describes desired infrastructure in HCL and uses provider APIs to create, update or delete resources.

```hcl
resource "azurerm_resource_group" "example" {
  name     = "dev-platform-rg"
  location = "Central India"
}
```

### What is the Terraform workflow?

The common workflow is **init → validate → plan → apply**. Review the plan before making changes.

```powershell
terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform apply tfplan
```

### What is the difference between a provider and a module?

A provider connects Terraform to a platform API, such as Azure. A module is a reusable collection of Terraform configurations. A module can call resources through providers and expose variables and outputs.


### What is a Terraform state file?

State maps Terraform resource addresses to real infrastructure objects and stores attributes needed to calculate changes. State may contain sensitive information. Store remote state securely, restrict access and avoid committing it to Git.

### How do you configure an Azure remote backend?

Create a dedicated storage account and private blob container first. Use a distinct key for each environment and authenticate through an appropriate identity. Azure Blob Storage supports state locking through blob leases.

```hcl
terraform {
  backend "azurerm" {
    resource_group_name  = "tfstate-rg"
    storage_account_name = "YOUR_UNIQUE_STORAGE_ACCOUNT"
    container_name       = "tfstate"
    key                  = "dev.tfstate"
    use_azuread_auth     = true
  }
}
```

### How do you detect infrastructure drift?

Run a scheduled plan with **-detailed-exitcode**. Exit code 0 means no changes, 1 means an error, and 2 means changes are present. Investigate differences before deciding whether to update code or remediate infrastructure.

```powershell
terraform plan -detailed-exitcode
$code = $LASTEXITCODE
if ($code -eq 2) { Write-Host 'Changes detected' }
elseif ($code -eq 1) { exit 1 }
```


### What is count versus for_each?

Use count for indexed instances and for_each for instances keyed by stable names. Removing an item from an indexed list can shift addresses; stable map keys reduce this risk.

### How do you manage DEV, QA and PROD subscriptions?

Use separate environment directories, remote-state keys and workload identities. Share reusable modules, apply least-privilege RBAC and require production approvals. Do not use production credentials in untrusted feature-branch runs.

### How do you recover a Terraform deployment failure?

Inspect the failing API response and current state. Correct the root cause, generate a fresh plan, validate and apply. Terraform is declarative, not transactional; avoid blindly restoring an old state because it can diverge from real resources.

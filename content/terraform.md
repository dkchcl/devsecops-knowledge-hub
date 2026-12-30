# Terraform

Infrastructure as Code, state management, reusable modules and secure Azure deployments.

## Fundamentals & core concepts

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

## State management & backend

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

## Modules & production scenarios

### What is count versus for_each?

Use count for indexed instances and for_each for instances keyed by stable names. Removing an item from an indexed list can shift addresses; stable map keys reduce this risk.

### How do you manage DEV, QA and PROD subscriptions?

Use separate environment directories, remote-state keys and workload identities. Share reusable modules, apply least-privilege RBAC and require production approvals. Do not use production credentials in untrusted feature-branch runs.

### How do you recover a Terraform deployment failure?

Inspect the failing API response and current state. Correct the root cause, generate a fresh plan, validate and apply. Terraform is declarative, not transactional; avoid blindly restoring an old state because it can diverge from real resources.

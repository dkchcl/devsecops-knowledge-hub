# Python

Python scripting fundamentals for DevOps automation.

## Introduction

### Python for DevOps

Python is useful for scripting, automation, data processing and integrations. Keep operational scripts readable and testable.

## Installation

### Virtual environments

Create a virtual environment for project dependencies and use a reproducible dependency list.

## Core Syntax

### Variables and data types

Python supports numbers, strings, booleans, lists, dictionaries, tuples and sets. Use descriptive names.

### Conditions and loops

Use if/elif/else for decisions; for iterates over collections; while repeats while its condition holds.

## Functions & Modules

### Functions and imports

Functions encapsulate reusable logic. Modules organize code and expose functions through imports.

## Files & Data

### JSON and file handling

Use context managers to safely close files. Parse JSON with the standard library and validate expected fields.

## Automation

### Subprocess and environment variables

Use subprocess.run with an argument list and check exit status. Receive configuration from the environment and protect secrets.

## Error Handling

### Exceptions and logging

Catch expected exceptions selectively, log useful context and return meaningful exit codes.

## Security

### Secrets and input validation

Do not embed credentials in source. Validate external inputs, avoid unnecessary shell execution and keep dependencies reviewed.

## Practical Examples

### Terraform validation script

Run Terraform validation with subprocess and surface a useful exit code for CI.

#### Example

```python
import subprocess
result = subprocess.run(["terraform", "validate"], check=False)
raise SystemExit(result.returncode)
```

## Production Scenarios

### Drift notification workflow

Run a scheduled plan, distinguish no changes, drift and errors, sanitize output and send approved notifications to operational channels.

## Interview Questions

### How do you read environment variables securely?

Use environment variables supplied by your pipeline or secret store; do not hard-code secrets or print them.

```python
import os
subscription = os.environ['AZURE_SUBSCRIPTION_ID']
```

### How do you execute a command from Python?

Use subprocess.run with an argument list, avoid unnecessary shell execution and check exit status.

```python
import subprocess
result = subprocess.run(['terraform', 'validate'],
                        capture_output=True, text=True, check=True)
print(result.stdout)
```

### What is a while loop?

A while loop repeats while its condition is true. Update the condition or break explicitly to avoid infinite loops.

```python
retries = 3
while retries > 0:
    print(retries)
    retries -= 1
```

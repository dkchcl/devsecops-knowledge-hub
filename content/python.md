# Python

Python scripting fundamentals for DevOps automation.

## Automation basics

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

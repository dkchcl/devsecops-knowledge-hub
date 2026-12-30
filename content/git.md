# Git & GitHub

Version control, branching, pull requests and collaborative workflows.

## Daily Git workflow

### What is the difference between git fetch and git pull?

Fetch downloads remote commits and updates remote-tracking references. Pull fetches and integrates into the current branch, generally by merge or rebase depending on configuration.

### How do you create a feature branch?

Start from an updated main, create a branch, commit changes and push it for review.

```bash
git switch main
git pull --ff-only
git switch -c feature/new-module
git add .
git commit -m 'Add new module'
git push -u origin feature/new-module
```

### How do you revert a merged commit?

Use git revert to create a new commit that reverses changes; it preserves shared history. For a merge commit, identify the correct mainline parent before reverting and review the resulting diff.

## Repository governance

### How do you protect the main branch?

Require pull requests, approvals and successful checks. Limit bypass permissions, prevent force pushes where possible and keep credentials and generated artifacts outside version control.

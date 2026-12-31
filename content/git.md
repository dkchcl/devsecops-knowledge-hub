# Git & GitHub

Version control, branching, pull requests and collaborative workflows.

## Introduction

### Version control

Git records commits and allows teams to work on independent branches while preserving history.

## Architecture

### Working tree, index and repository

The working tree holds editable files. The index stages the next commit. The repository stores objects, commits and references.

## Installation

### Git identity and setup

Install Git and configure your author identity. Authenticate to the remote through an approved credential mechanism.

## Core Commands

### Status, add and commit

Inspect changes, stage selected files and create a meaningful commit.

### Fetch, pull and push

Fetch updates remote references; pull integrates remote changes; push publishes local commits to a remote branch.

## Branching

### Feature branches and main

Create a feature branch from updated main, commit work, push it and open a pull request.

### Merge and rebase

Merge combines histories; rebase recreates commits on a new base. Coordinate any history rewriting on shared branches.

## GitHub

### Pull requests and reviews

Use review comments, required checks and approvals to collaborate and protect main.

## Security

### Secrets and access

Keep credentials out of Git and review access by repository role. If a secret is exposed, revoke or rotate it.

## Best Practices

### Commit hygiene and ignore rules

Commit focused changes with clear messages. Ignore generated assets, local settings and secrets.

## Practical Examples

### Feature branch workflow

Update main, create a branch, commit changes, push and open a reviewed pull request.

#### Example

```bash
git switch main
git pull --ff-only
git switch -c feature/docs
git add content/
git commit -m "Update documentation"
git push -u origin feature/docs
```

## Production Scenarios

### Revert a faulty change

Use git revert to reverse a commit while maintaining shared history. Review the resulting diff and checks.

## Interview Questions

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


### How do you protect the main branch?

Require pull requests, approvals and successful checks. Limit bypass permissions, prevent force pushes where possible and keep credentials and generated artifacts outside version control.

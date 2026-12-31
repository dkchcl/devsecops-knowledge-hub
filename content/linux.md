# Linux

Essential Linux commands, permissions and service troubleshooting.

## Introduction

### Linux fundamentals

Linux is a kernel used by distributions that package operating system utilities and services. Administrators work with processes, files, networking and permissions.

## Architecture

### Kernel, shell and userspace

The kernel handles hardware, memory and scheduling. Shells run user commands; system services operate in userspace.

## Installation

### Package managers

Use the distribution's supported package manager and trusted repositories to install and update software.

## Filesystem

### Files, directories and mounts

Linux organizes files under a root directory. Mounts attach filesystems at directory paths.

## Permissions

### Users, groups and modes

Read, write and execute permissions apply to owner, group and others. Use least privilege and verify ownership.

## Commands

### File and disk inspection

Use ls, find, df and du to inspect file names, utilization and directory sizes.

#### Example

```bash
ls -lah
df -h
du -sh /var/log/*
```

## Processes & Services

### Process management

Use ps and top to inspect processes. Identify impact before sending termination signals.

### systemd and journalctl

Use systemctl to inspect and manage systemd units and journalctl to inspect service logs.

## Networking

### Sockets, routing and DNS

Use ip, ss and DNS lookup utilities to inspect addresses, routes, listeners and name resolution.

## Security

### SSH and privilege

Use managed keys, restricted access, patches and least privilege. Avoid sharing credentials.

## Practical Examples

### Service health check

Inspect a service status and recent logs before taking corrective actions.

#### Example

```bash
systemctl status nginx
journalctl -u nginx --since "1 hour ago"
```

## Production Scenarios

### High disk utilization

Identify the full filesystem, large files and log rotation behavior. Confirm safe retention or cleanup actions before removing data.

## Interview Questions

### How do you inspect disk usage?

Use df for filesystem capacity and du for directory consumption. Investigate before deleting files.

```bash
df -h
du -sh /var/log/*
```

### How do you check a systemd service?

Use systemctl to inspect the service and journalctl to investigate logs.

```bash
systemctl status nginx
journalctl -u nginx --since '1 hour ago'
```

### What does chmod 640 mean?

The owner can read and write, the group can read, and others have no permissions. It is often useful for restricted configuration files.


### How do you troubleshoot connectivity?

Check addressing, DNS, route selection, listening sockets and firewall rules.

```bash
ip addr
ip route
ss -lntp
getent hosts example.com
curl -I https://example.com
```

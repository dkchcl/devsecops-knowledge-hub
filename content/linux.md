# Linux

Essential Linux commands, permissions and service troubleshooting.

## Commands & troubleshooting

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

## Networking

### How do you troubleshoot connectivity?

Check addressing, DNS, route selection, listening sockets and firewall rules.

```bash
ip addr
ip route
ss -lntp
getent hosts example.com
curl -I https://example.com
```

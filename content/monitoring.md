# Azure Monitor

Logs, metrics, alerts and incident response for cloud services.

## Observability

### What is Azure Monitor?

Azure Monitor collects and analyzes metrics, logs and other telemetry. It supports alerting, workbooks and integrations with Azure resources.

### Metrics versus logs?

Metrics are numeric time series for measurements such as CPU. Logs are structured or unstructured event records used for investigations. Both can support alerting.

### What is KQL?

Kusto Query Language is used to analyze data in Log Analytics and other Kusto-based services.

```kusto
Heartbeat
| summarize LastHeartbeat = max(TimeGenerated) by Computer
| order by LastHeartbeat desc
```

## Incident management

### How do you configure actionable alerts?

Select useful signals, define evaluation windows and thresholds, target appropriate action groups, include runbook links and periodically tune noisy alerts.

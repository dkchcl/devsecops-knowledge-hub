# Azure Monitor

Logs, metrics, alerts and incident response for cloud services.

## Introduction

### Observability

Use metrics, logs and traces to understand system behavior and diagnose incidents.

## Architecture

### Azure Monitor and Log Analytics

Azure Monitor collects supported telemetry. Log Analytics workspaces store and query configured log data.

## Data Collection

### Metrics and logs

Metrics represent measured numeric time series; logs record events and contextual details. Select useful signals for each service.

### Diagnostic settings

Route supported resource logs and metrics to approved destinations. Set retention and access according to operational needs.

## KQL

### Query basics

Filter and aggregate records with Kusto Query Language. Confirm the table and columns exist in your workspace.

## Alerts

### Alert rules and action groups

Define signals, evaluation logic and notification actions. Test the alert path and route messages to the correct owner.

## Dashboards

### Workbooks and dashboards

Build views around availability, latency, errors and resource saturation. Link charts to diagnostic queries.

## Security

### Access and retention

Restrict access to sensitive logs and configure ingestion filtering and retention according to policy.

## Best Practices

### Noise reduction and SLOs

Choose actionable thresholds and alert owners. Track service objectives and review recurring noise.

## Practical Examples

### Heartbeat query

Query latest heartbeat per machine, assuming Heartbeat data is collected in the workspace.

#### Example

```kusto
Heartbeat
| summarize LastHeartbeat = max(TimeGenerated) by Computer
| order by LastHeartbeat desc
```

## Production Scenarios

### Incident investigation

Start with the user impact, correlate timestamps across telemetry, identify the failing dependency, mitigate and record follow-up work.

## Interview Questions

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


### How do you configure actionable alerts?

Select useful signals, define evaluation windows and thresholds, target appropriate action groups, include runbook links and periodically tune noisy alerts.

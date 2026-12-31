# Kubernetes

Pods, deployments, services, ingress, scaling and AKS operations.

## Introduction

### Containers and orchestration

Kubernetes reconciles desired workload state across a cluster and provides scheduling, discovery and rollout primitives.

## Architecture

### Control plane components

The API server exposes the Kubernetes API; etcd stores cluster state; the scheduler assigns Pods; controllers reconcile desired state.

### Worker node components

Kubelet manages containers on each node through a runtime. Network plugins and service forwarding implement cluster networking.

## Installation

### Cluster access and context

Configure kubectl credentials through an approved process. Confirm the current context and namespace before making changes.

#### Example

```bash
kubectl config current-context
kubectl get namespaces
```

## Workload Resources

### Pod and ReplicaSet

A Pod groups containers sharing a network namespace. A ReplicaSet maintains a desired number of matching Pods.

### Deployment and StatefulSet

Deployments manage replaceable replicas. StatefulSets manage stable identities and, when configured, persistent volume associations.

### DaemonSet, Job and CronJob

DaemonSets run node-level workloads; Jobs run finite tasks; CronJobs schedule Jobs.

## Services & Networking

### ClusterIP, NodePort and LoadBalancer

ClusterIP offers internal access, NodePort exposes a node port, and LoadBalancer integrates with a supported provider.

### Ingress and Gateway API

Ingress routes supported HTTP(S) traffic through an installed controller. Gateway API defines additional routing resources when implemented by the platform.

## Configuration & Secrets

### ConfigMap and Secret

ConfigMaps provide non-sensitive configuration. Secrets need restrictive RBAC, encryption and suitable secret management.

## Storage

### PV, PVC and StorageClass

PersistentVolumes represent storage, claims request storage, and StorageClasses describe provisioning behavior.

## Scaling & Availability

### HPA and resource requests

Horizontal Pod Autoscaler adjusts replica counts using supported metrics. Configure resource requests when utilization targets depend on them.

### Probes and disruption budgets

Readiness controls traffic eligibility; liveness can restart unhealthy containers; startup probes delay other probes. Disruption budgets constrain voluntary disruptions.

## Security

### RBAC, service accounts and network policy

Use service identities and narrowly scoped roles. Enforce network segmentation with a compatible network plugin and restrict workload privileges.

## Commands

### Inspect workloads and events

Use kubectl get, describe, logs and events to investigate desired versus observed state.

#### Example

```bash
kubectl get pods,svc -n dev
kubectl describe pod my-pod -n dev
kubectl logs my-pod -n dev
kubectl get events -n dev
```

## Practical Examples

### Deployment and Service

Declare a Deployment with matching selectors and Pod labels. Expose it through a Service that selects those labels.

#### Example

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 2
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
      - name: web
        image: nginx:1.27
        ports:
        - containerPort: 80
---
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
  - port: 80
    targetPort: 80
```

## Production Scenarios

### AKS ingress 502

Inspect application readiness, Service targetPort, EndpointSlices, ingress controller and backend probe health before changing routing.

### HPA metrics unavailable

Verify the metrics API, HPA conditions, resource requests, workload utilization and autoscaler configuration.

## Interview Questions

### What is a Pod?

A Pod is Kubernetes' smallest deployable unit. Its containers share the network namespace and can share volumes.

### What is the difference between Deployment and StatefulSet?

A Deployment manages interchangeable replicas, typically for stateless applications. A StatefulSet provides stable identities, ordered operations and persistent storage association when configured.

### What is kube-proxy?

Kube-proxy implements Service network forwarding rules on nodes in many Kubernetes clusters. Some CNI implementations replace this function.

### What are ClusterIP and NodePort Services?

ClusterIP exposes a service inside the cluster. NodePort exposes it via a port on node IPs, subject to network access and firewall rules. LoadBalancer integrates with a supported load balancer provider.


### How do you troubleshoot a 502 from Application Gateway Ingress?

Check application readiness, service targetPort, EndpointSlices, ingress configuration and Application Gateway backend health. Ensure the health probe path and status response are compatible.

```bash
kubectl get pods,svc,ingress -n axion-apps
kubectl get endpointslices -n axion-apps
kubectl describe ingress axion-ingress -n axion-apps
kubectl logs deployment/ingestion-deploy -n axion-apps
```

### Why is HPA not scaling?

Verify that a working metrics API provides resource metrics, that containers specify CPU/memory requests when required for utilization targets, and that the workload has reached the configured target.

```bash
kubectl top pods
kubectl describe hpa
```

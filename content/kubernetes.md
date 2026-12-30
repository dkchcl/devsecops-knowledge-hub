# Kubernetes

Pods, deployments, services, ingress, scaling and AKS operations.

## Core concepts

### What is a Pod?

A Pod is Kubernetes' smallest deployable unit. Its containers share the network namespace and can share volumes.

### What is the difference between Deployment and StatefulSet?

A Deployment manages interchangeable replicas, typically for stateless applications. A StatefulSet provides stable identities, ordered operations and persistent storage association when configured.

### What is kube-proxy?

Kube-proxy implements Service network forwarding rules on nodes in many Kubernetes clusters. Some CNI implementations replace this function.

### What are ClusterIP and NodePort Services?

ClusterIP exposes a service inside the cluster. NodePort exposes it via a port on node IPs, subject to network access and firewall rules. LoadBalancer integrates with a supported load balancer provider.

## AKS production troubleshooting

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

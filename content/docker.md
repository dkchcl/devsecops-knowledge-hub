# Docker

Container images, Dockerfiles, registries and container troubleshooting.

## Introduction

### Containers and images

An image packages filesystem layers and application configuration. A container is a running instance with an isolated process environment.

## Architecture

### Docker Engine and registry

Docker Engine builds and runs containers. Registries store image manifests and layers; restrict access and use trusted images.

## Installation

### Docker CLI verification

Install a supported Docker environment and verify client and server access. On Windows, follow organizational permissions and virtualization requirements.

#### Example

```bash
docker version
docker info
```

## Dockerfile Instructions

### FROM and WORKDIR

FROM sets the base image for a stage; WORKDIR establishes the working directory for later instructions.

### COPY, ADD and RUN

COPY adds build context files; ADD also supports certain additional source types; RUN executes build-time commands.

### CMD and ENTRYPOINT

ENTRYPOINT defines the executable; CMD provides default commands or arguments. Prefer exec form.

### ARG, ENV and EXPOSE

ARG supplies build-time values; ENV sets environment variables; EXPOSE documents intended container ports. Do not pass secrets via build arguments.

## Images & Containers

### Build and run

Build an image with a unique version tag, then run it with the intended port mappings and runtime configuration.

#### Example

```bash
docker build -t myapp:1.0 .
docker run --name myapp -p 8080:8000 myapp:1.0
```

## Networking & Storage

### Networks and ports

Containers can communicate on configured networks. Publish only needed ports and use service names on user-defined networks.

### Volumes and bind mounts

Volumes persist data independently of containers. Bind mounts map host paths and require careful permission and path management.

## Commands

### Inspect containers and logs

Use docker ps, logs, inspect and exec to investigate failures. Avoid printing secrets from configuration.

#### Example

```bash
docker ps -a
docker logs myapp
docker inspect myapp
```

## Security

### Image scanning and runtime hardening

Use trusted small images, scan them, run as non-root where feasible and limit privileges and filesystem access.

## Best Practices

### Multi-stage builds

Separate build dependencies from runtime dependencies. Use .dockerignore and pin images when reproducibility is important.

## Practical Examples

### FastAPI container

Use a Python base image, install pinned dependencies, copy the app and run Uvicorn on 0.0.0.0.

#### Example

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## Production Scenarios

### Failed container startup

Check the exit code, logs, entrypoint, environment variables, application dependencies and port bindings.

## Interview Questions

### What is Docker?

Docker packages an application and its dependencies into images that can be run as isolated containers. Containers share the host kernel rather than running independent guest operating systems.

### What is the difference between CMD and ENTRYPOINT?

ENTRYPOINT defines the executable; CMD supplies defaults that can be overridden. In exec form, CMD arguments are appended to ENTRYPOINT.

### How do you containerize a Python FastAPI application?

Use a small base image, install dependencies, copy application code and launch Uvicorn. Pin application dependencies in requirements.txt.

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```


### How do you inspect a failing container?

Check its status, logs and configuration before troubleshooting the process.

```bash
docker ps -a
docker logs my-container
docker inspect my-container
```

### How do you reduce Docker image size?

Use a minimal base, a .dockerignore file, multi-stage builds and only runtime dependencies. Scan the resulting image, run as non-root where possible and avoid copying secrets into layers.

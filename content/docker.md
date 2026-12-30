# Docker

Container images, Dockerfiles, registries and container troubleshooting.

## Images & containers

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

## Operations & security

### How do you inspect a failing container?

Check its status, logs and configuration before troubleshooting the process.

```bash
docker ps -a
docker logs my-container
docker inspect my-container
```

### How do you reduce Docker image size?

Use a minimal base, a .dockerignore file, multi-stage builds and only runtime dependencies. Scan the resulting image, run as non-root where possible and avoid copying secrets into layers.

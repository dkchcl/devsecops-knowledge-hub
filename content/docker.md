# Docker

Container images, Dockerfiles, registries and container troubleshooting.

## Introduction

### What is Docker?

**Docker** is an open-source **containerization platform** that **package an application with all its dependencies** (like code, libraries and system tools) into a lightweight **container**, So it can runs **exactly the same** on **any machine** — whether it's your laptop, test server, or cloud.  

It uses a layered filesystem for efficient builds and shares the **host OS kernel.** Containers are very powerful for **microservices** and **modern DevOps** workflows. 

**Example:** 

Imagine you built a Node.js app. 

**Without Docker:** 

·        Works perfectly on your development machine 

·        Fails in QA → _“Node version not found”_ 

·        Breaks in production → _Missing dependencies_ 

Same code. Different environments. Constant issues. 

**With Docker:** 

·        You package your app along with its runtime, libraries, and dependencies into a container 

·        That container runs **exactly the same everywhere** — Dev, QA, Production 

  

**Key Docker Concepts** 

| Term | Meaning |
| --- | --- |
| Image | Blueprint of a container (like an app template) |
| Container | Running instance of an image (your app, running in isolation) |
| Dockerfile | Script that defines how to build the image |
| Docker Hub | Public repository of Docker images |
| Docker Engine | Runtime that runs Docker containers |

  

**Docker Workflow Example** 

a.      You write a Dockerfile: 

\# Start with a base image   
FROM node:18  

\# Set working directory   
WORKDIR /app  

\# Copy app files   
COPY . .  

\# Install dependencies   
RUN npm install  

\# Start the app   
CMD \["node", "index.js"\]  

b.      Build the image: 

docker build -t my-node-app .  

c.      Run the container: 

docker run -p 3000:3000 my-node-app  

Boom — your app is now running in a container. 

  

**Docker vs VM (Virtual Machine)** 

| Feature | Docker Container | Virtual Machine |
| --- | --- | --- |
| Startup Time | Seconds | Minutes |
| Resource Usage | Lightweight | Heavy (includes OS) |
| Portability | High | Lower |
| Performance | Near-native | Slower |
| Isolation | Process-level | OS-level |

Docker uses the host OS’s kernel, so it’s **faster and more lightweight** than a VM. 

  

**Why Devs & DevOps uses Docker** 

| Benefit | Why it matters |
| --- | --- |
| Fast Setup | No more “missing dependencies” |
| Test Easily | Run different app versions in isolation |
| Portable | Run your container anywhere |
| Consistent | Same behavior across dev, test, prod |
| Easy Rollbacks | Revert to previous image instantly |
| Cloud Friendly | Works with Kubernetes, AWS ECS, GCP, Azure |

  

**Real-World Use Cases** 

o   Microservices (1 service = 1 container) 

o   Dev/test environments 

o   CI/CD pipelines 

o   ML model packaging 

o   API sandboxing 

o   Legacy app modernization
 

### Challenges with VMs
**What were the challenges with Virtual Machines that led to Docker?** 

Challenges with Virtual Machines (VMs): 

1.  Heavy Resource Consumption 
    
    *   Each VM requires its own Guest Operating System, which consumes significant CPU, memory, and storage. 
        
    
2.  Slow Startup Time 
    
    *   Booting a VM can take several minutes because an entire operating system needs to start. 
        
    
3.  Low Density 
    
    *   Fewer VMs can run on a server due to higher resource requirements. 
        
    
4.  Resource Wastage 
    
    *   Running multiple guest operating systems leads to inefficient utilization of hardware resources. 
        
    
5.  Large Image Size 
    
    *   VM images are usually several GBs in size, making them difficult to store and transfer. 
        
    
6.  Environment Inconsistency 
    
    *   Applications may behave differently across development, testing, and production environments. 
        
    
7.  Scaling Challenges 
    
    *   Creating and provisioning new VMs for increased demand is slow and operationally expensive. 
        
    
8.  Deployment Complexity 
    
    *   Packaging and moving applications between environments is cumbersome. 
        
    
9.  Maintenance Overhead 
    
    *   Every VM requires separate OS patching, updates, security management, and monitoring. 
        

Why Docker? 

Docker introduced containers, which: 

*   Share the host OS kernel. 
    
*   Start in seconds. 
    
*   Are lightweight and portable. 
    
*   Allow higher application density on the same hardware. 
    
*   Provide consistent environments across development, testing, and production. 
    
*   Simplify application deployment and scaling. 
    

One-Line Interview Answer: 

"Virtual Machines were heavy, slow to provision, consumed more resources, and had high operational overhead. Docker solved these problems by introducing lightweight, portable containers that share the host OS kernel and start in seconds." 

Flow for interviews: 

Bare Metal → Virtual Machines → Docker Containers → Kubernetes 

*   VMs solved: Hardware utilization problems. 
    
*   Docker solved: VM overhead and portability problems. 
    
*   Kubernetes solved: Container orchestration and large-scale management problems.

## Docker Architecture

###  Docker Architecture

**Docker Architecture – Detailed Explanation**

Docker is a containerization platform that allows developers to package applications and their dependencies into lightweight, portable, and isolated environments called containers.

Docker uses a client-server architecture. Its components communicate with each other through REST APIs, typically over a UNIX socket or TCP connection.

The main components of Docker architecture are:

1.  Docker Client
2.  Docker Host
3.  Docker Daemon
4.  Docker Images
5.  Docker Containers
6.  Docker Registry
7.  Docker Networking
8.  Docker Volumes
9.  Container Runtime

**1\. Docker Architecture Diagram**

[linkedin.com](https://www.linkedin.com/pulse/docker-architecture-what-actually-happens-internally-safaetul-ahasan-bf30c?utm_source=chatgpt.com)

The high-level architecture looks like this:

text

                  DOCKER CLIENT

              (User Interface / CLI)

                       |

                       |

                 Docker Commands

              docker build / pull

              docker run / push

                       |

                       v

              REST API Communication

                       |

                       v

+------------------------------------------------+

|                  DOCKER HOST                   |

|                                                |

|             Docker Daemon (dockerd)            |

|                       |                        |

|          +------------+------------+           |

|          |            |            |           |

|          v            v            v           |

|       Images      Containers    Networks       |

|          |            |                        |

|          |            v                        |

|          |       Running App                   |

|          |                                     |

|          +---------- Volumes                   |

|                                                |

|           containerd                           |

|                |                               |

|               runc                             |

|                |                               |

|          Linux Containers                      |

+------------------------------------------------+

                       |

                       |

                       v

              DOCKER REGISTRY

             (Docker Hub / ECR)

Let's understand each component in detail.

**2\. Docker Client**

[fcm08.medium.com](https://fcm08.medium.com/how-to-set-up-docker-in-manjaro-arch-linux-dcb7841c8d51?utm_source=chatgpt.com)

Docker Client is the interface through which users interact with Docker.

It accepts commands from developers and sends requests to the Docker Daemon using the Docker REST API.

Common Docker commands:

bash

\# Check Docker version

docker --version

\# Download an image

docker pull nginx

\# List Docker images

docker images

\# Create and start a container

docker run -d -p 8080:80 nginx

\# List running containers

docker ps

\# Stop a container

docker stop <container\_id>

\# Remove a container

docker rm <container\_id>

How it works:

1.  Developer executes a Docker command.
2.  Docker CLI converts the command into an API request.
3.  The request is sent to Docker Daemon.
4.  Docker Daemon performs the requested operation.
5.  The result is returned to Docker Client.

For example:

bash

docker run nginx

The Docker Client asks the Docker Daemon to create and start an Nginx container.

**3\. Docker Host**

Docker Host is the machine where Docker workloads are managed and executed.

It can be:

*   Linux server
*   Windows machine
*   Mac machine
*   Cloud virtual machine
*   Virtual machine running inside Docker Desktop

The Docker Host contains:

*   Docker Daemon
*   Container runtime
*   Docker images
*   Running containers
*   Networks
*   Volumes

Example:

Suppose you install Docker on an Ubuntu server.

text

Ubuntu Server

    |

    |-- Docker Engine

    |      |

    |      |-- Docker Daemon

    |      |-- Containerd

    |      |-- runc

    |

    |-- Docker Images

    |

    |-- Containers

    |

    |-- Docker Networks

    |

    |-- Docker Volumes

This Ubuntu server acts as your Docker Host.

**4\. Docker Daemon (dockerd)**

[atulsharma.dev](https://www.atulsharma.dev/posts/2021-12-19-The-Docker-Technology/?utm_source=chatgpt.com)

Docker Daemon is the background service responsible for managing Docker objects.

Its process name is:

bash

dockerd

It is one of the most important components of Docker architecture.

Responsibilities of Docker Daemon:

1.  Build Docker images.
2.  Create containers.
3.  Start and stop containers.
4.  Manage Docker networks.
5.  Manage Docker volumes.
6.  Pull images from registries.
7.  Push images to registries.
8.  Manage container lifecycle.

Check Docker Daemon status:

bash

sudo systemctl status docker

Start Docker Daemon:

bash

sudo systemctl start docker

Restart Docker Daemon:

bash

sudo systemctl restart docker

Example:

When you execute:

bash

docker run -d -p 8080:80 nginx

Docker Daemon performs several operations:

1.  Checks whether the Nginx image exists locally.
2.  If the image is unavailable, requests it from a registry.
3.  Creates a container from the image.
4.  Configures the container's network.
5.  Sets up its writable filesystem layer.
6.  Requests the runtime to start the container.

**5\. Docker Images**

[jackstins-question-list.readthedocs.io](https://jackstins-question-list.readthedocs.io/en/latest/Q202205.html?utm_source=chatgpt.com)

A Docker Image is a read-only template used to create Docker containers.

It contains everything required to run an application.

For example:

*   Application code
*   Runtime environment
*   Dependencies
*   Libraries
*   Configuration files
*   Startup instructions

Example:

Suppose you want to run a Python application.

Your Docker image might contain:

text

Python Docker Image

       |

       |-- Ubuntu / Debian base filesystem

       |

       |-- Python Runtime

       |

       |-- Required Libraries

       |

       |-- Application Code

       |

       |-- requirements.txt

       |

       |-- Startup Command

Dockerfile example:

dockerfile

FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install -r requirements.txt

COPY . .

EXPOSE 5000

CMD \["python", "app.py"\]

Build the image:

bash

docker build -t my-python-app .

Check images:

bash

docker images

Run a container:

bash

docker run -d -p 5000:5000 my-python-app

**Docker image layers**

Docker images use a layered filesystem.

For example:

text

+---------------------------+

| Application Code          |

+---------------------------+

| Python Dependencies       |

+---------------------------+

| Python Runtime            |

+---------------------------+

| Base Image                |

+---------------------------+

Each instruction in a Dockerfile can create an image layer.

Advantages:

*   Reusability
*   Faster image building through caching
*   Reduced storage consumption through shared layers
*   Easier image distribution

Images are read-only. When a container starts, Docker adds a writable container layer on top.

**6\. Docker Containers**

[wasilzafar.com](https://www.wasilzafar.com/pages/series/computer-architecture/comp-arch-virtualization.html?utm_source=chatgpt.com)

A Docker Container is a running or stopped instance of a Docker Image.

Think of it this way:

*   Docker Image = Blueprint
*   Docker Container = Actual running application created from that blueprint

For example:

text

             Nginx Image

                  |

          +-------+-------+

          |               |

          v               v

      Container 1     Container 2

          |               |

       Nginx App       Nginx App

You can create multiple containers from the same image.

Container commands:

bash

\# Create and run a container

docker run -d --name web nginx

\# List running containers

docker ps

\# List all containers

docker ps -a

\# Stop container

docker stop web

\# Start container

docker start web

\# Remove container

docker rm web

\# View container logs

docker logs web

\# Enter inside container

docker exec -it web bash

**How containers achieve isolation**

Docker containers primarily use Linux kernel features:

1\. Namespaces

Namespaces provide isolation between containers.

Examples:

*   PID namespace – isolates process IDs.
*   Network namespace – isolates network interfaces and routing.
*   Mount namespace – isolates filesystem mount points.
*   UTS namespace – isolates hostname and domain name.
*   IPC namespace – isolates inter-process communication.
*   User namespace – isolates user and group IDs.

2\. Control Groups (cgroups)

Control groups manage and limit resource consumption.

Examples:

*   CPU usage
*   Memory usage
*   Disk I/O
*   Process limits

3\. Linux capabilities and security mechanisms

Docker can restrict privileges using Linux capabilities, seccomp, and AppArmor or SELinux where configured.

Unlike traditional virtual machines, containers share the host operating system kernel.

**7\. Docker Registry**

[wiz.io](https://www.wiz.io/academy/container-security/container-registries?utm_source=chatgpt.com)

Docker Registry is a storage and distribution system for Docker images.

It stores images so developers and servers can download or upload them.

Popular registries:

*   Docker Hub
*   Amazon Elastic Container Registry (ECR)
*   Google Artifact Registry
*   Azure Container Registry
*   Private Docker Registry

**How Docker Registry works**

Suppose you want to download the Nginx image.

bash

docker pull nginx

The process:

1.  Docker Client sends the pull request.
2.  Docker Daemon checks local images.
3.  If the image is unavailable, Docker contacts the registry.
4.  Registry provides image metadata and layers.
5.  Docker downloads the required layers.
6.  The image is stored locally.

To upload your own image:

bash

\# Login

docker login

\# Tag image

docker tag my-python-app username/my-python-app:v1

\# Push image

docker push username/my-python-app:v1

**8\. Docker Networking**

[wiz.io](https://www.wiz.io/academy/container-security/containers-vs-vms?utm_source=chatgpt.com)

Docker Networking allows containers to communicate with:

*   Other containers
*   The Docker Host
*   External networks
*   The Internet

Docker provides different network drivers.

| Network type | Description |
| --- | --- |
| Bridge | Default network for standalone containers |
| Host | Container shares host network namespace |
| None | No normal external network connectivity |
| Overlay | Connects containers across multiple Docker hosts |
| Macvlan | Gives containers distinct MAC addresses on a network |

**Example: Bridge network**

Create a network:

bash

docker network create my-network

Run two containers:

bash

docker run -d \\

  --name app \\

  --network my-network \\

  nginx

docker run -it \\

  --name client \\

  --network my-network \\

  alpine sh

Inside the Alpine container:

bash

ping app

Containers attached to the same user-defined bridge network can communicate using container names through Docker's embedded DNS.

**9\. Docker Volumes**

[d-libro.com](https://d-libro.com/topic/persistent-storage-with-docker-volumes/?utm_source=chatgpt.com)

Docker Volumes provide persistent storage for containers.

Normally, when a container is removed, its writable layer is removed too.

If application data is stored only inside the container's writable layer, that data is lost when the container is removed.

Volumes solve this problem.

Example:

bash

\# Create volume

docker volume create my-volume

\# Run container with volume

docker run -d \\

  --name mysql-db \\

  -v my-volume:/var/lib/mysql \\

  mysql:8

Here:

text

Docker Host

    |

    |-- Docker Volume: my-volume

             |

             |

       Container

             |

             |-- /var/lib/mysql

The database data is stored in the Docker-managed volume and persists independently of the container lifecycle.

Volume commands:

bash

docker volume ls

docker volume inspect my-volume

docker volume rm my-volume

**10\. Container Runtime**

Container Runtime is responsible for actually creating and running containers.

Modern Docker Engine commonly uses two important runtime components:

**A. Containerd**

[devopstales.github.io](https://devopstales.github.io/kubernetes/container-runtimes/?utm_source=chatgpt.com)

Containerd is a high-level container runtime.

Its responsibilities include:

*   Managing container lifecycle.
*   Managing container images.
*   Managing snapshots.
*   Coordinating container execution.
*   Managing runtime tasks.

**B. runc**

runc is a low-level container runtime that implements the OCI runtime specification.

It is responsible for creating and starting the container process using Linux kernel features.

It works with:

*   Namespaces
*   cgroups
*   Mounts
*   Process configuration

Simplified relationship:

text

Docker CLI

    |

    v

Docker Daemon (dockerd)

    |

    v

containerd

    |

    v

runc

    |

    v

Container Process

Note: This is a simplified execution path. Actual Docker Engine implementations can involve additional components and runtime shims.

**11\. Complete Docker Workflow – Step by Step**

Let's understand the complete architecture using a practical example.

Suppose you want to deploy an Nginx web server using Docker.

[auxle.substack.com](https://auxle.substack.com/p/containers-docker-and-kubernetes?utm_source=chatgpt.com)

**Step 1: Developer executes command**

bash

docker run -d -p 8080:80 nginx

The Docker Client receives the command.

**Step 2: Client communicates with Daemon**

Docker Client sends an API request to Docker Daemon.

text

Docker CLI

    |

    | REST API

    v

Docker Daemon

**Step 3: Daemon checks the image**

Docker Daemon checks whether the Nginx image is already available locally.

bash

docker images

If it is unavailable, Docker pulls it from the registry.

**Step 4: Docker downloads image**

text

Docker Hub

    |

    | Download Nginx Image

    v

Docker Host

    |

    | Store Image Layers

    v

Local Image Repository

**Step 5: Docker creates a container**

Docker creates a new container using the Nginx image.

It configures:

*   Container filesystem
*   Container network
*   Container process
*   Resource restrictions
*   Container writable layer

**Step 6: Container Runtime starts the container**

text

dockerd

   |

   v

containerd

   |

   v

runc

   |

   v

Nginx Process Starts

**Step 7: Application becomes accessible**

Docker publishes port 8080 on the host and forwards traffic to port 80 in the container.

text

User Browser

     |

     | http://localhost:8080

     v

Docker Host

     |

     | Port Mapping 8080:80

     v

Nginx Container

     |

     v

Nginx Web Server

You can access:

text

http://localhost:8080

**12\. Docker Architecture vs Virtual Machine Architecture**

This is one of the most important Docker interview questions.

Docker Containers

*   Share host kernel.
*   Lightweight.
*   Faster startup.
*   Less overhead.

Virtual Machines

*   Each VM has its own guest OS.
*   More resource overhead.
*   Generally slower startup.
*   Stronger OS-level separation.

| Feature | Docker Container | Virtual Machine |
| --- | --- | --- |
| Architecture | Container engine | Hypervisor |
| Operating system | Shares host kernel | Own guest OS |
| Size | Usually smaller | Usually larger |
| Startup | Usually seconds or less | Usually longer |
| Resource usage | Lower overhead | Higher overhead |
| Isolation | OS-level | Virtual hardware-level |
| Portability | High | High, with VM compatibility considerations |

Important: Docker containers are not complete virtual machines. They share the host kernel, which is why they are generally more lightweight.

**13\. Docker Architecture in a Real DevOps Environment**

Consider a real-world application with three components:

*   Frontend – React
*   Backend – Java Spring Boot
*   Database – MySQL

The architecture could look like this:

[seniorproject.sit.kmutt.ac.th](https://seniorproject.sit.kmutt.ac.th/showproject/IT64-BU39?utm_source=chatgpt.com)

text

                 Users

                   |

                   v

             Load Balancer

                   |

                   v

          +------------------+

          | Frontend         |

          | React Container  |

          +------------------+

                   |

                   v

          +------------------+

          | Backend          |

          | Java Container   |

          +------------------+

                   |

                   v

          +------------------+

          | Database         |

          | MySQL Container  |

          +------------------+

                   |

                   v

              Docker Volume

Each component runs inside its own container.

Benefits:

1.  Frontend and backend can be deployed independently.
2.  Each service can use different dependencies.
3.  Containers can communicate over Docker networks.
4.  Database data can persist using volumes.
5.  Each service can be scaled independently.

You can manage this architecture using Docker Compose.

Example docker-compose.yml:

yaml

services:

  frontend:

    image: nginx:latest

    ports:

      - "3000:80"

    depends\_on:

      - backend

  backend:

    image: my-springboot-app:v1

    ports:

      - "8080:8080"

    depends\_on:

      - database

  database:

    image: mysql:8

    environment:

      MYSQL\_ROOT\_PASSWORD: example

      MYSQL\_DATABASE: mydb

    volumes:

      - mysql-data:/var/lib/mysql

volumes:

  mysql-data:

Run all services:

bash

docker compose up -d

Check containers:

bash

docker compose ps

Stop services:

bash

docker compose down

Note: For production, use securely managed database credentials, health checks, appropriate image versions, and private networking.

**14\. Important Docker Components – Quick Revision**

| Component | Main responsibility |
| --- | --- |
| Docker Client | Accepts Docker commands |
| Docker Daemon | Manages Docker objects |
| Docker Host | Machine running Docker Engine |
| Docker Image | Read-only application template |
| Docker Container | Isolated application process |
| Docker Registry | Stores and distributes images |
| Docker Network | Enables container communication |
| Docker Volume | Provides persistent storage |
| Containerd | Manages container lifecycle |
| runc | Creates and starts container processes |
| Docker Compose | Manages multi-container applications |

**15\. Frequently Asked Docker Architecture Interview Questions**

Q1. What is Docker architecture?

Docker follows a client-server architecture where Docker Client communicates with Docker Daemon through REST APIs to build images, create containers, and manage Docker resources.

Q2. What is the difference between Docker Image and Container?

*   Image is a read-only template.
*   Container is an instance of an image with a writable layer and isolated runtime environment.

Q3. What is Docker Daemon?

Docker Daemon (dockerd) is a background service that manages images, containers, networks, and volumes.

Q4. What happens when you execute docker run?

Docker checks for the image, pulls it if necessary, creates the container, configures its resources and networking, and starts it through the container runtime.

Q5. What is containerd?

Containerd is a high-level container runtime responsible for managing container lifecycle and coordinating container execution.

Q6. What is runc?

runc is a low-level OCI runtime that creates and starts container processes.

Q7. Why are Docker containers lightweight?

Because containers share the host operating system kernel rather than running separate guest operating systems.

Q8. What is the difference between Docker volumes and container writable layers?

Volumes provide persistent storage independent of container lifecycle, whereas writable layers belong to individual containers.

**16\. Most Important Concept to Remember**

**Docker execution architecture**

Docker Client

Developer executes Docker commands

REST API

Docker Daemon (dockerd)

Manages images, containers, networks and volumes

containerd

Manages container lifecycle

runc

Creates and starts the container process

Running Container

Your application executes inside an isolated environment

Interview tip: Remember this sequence:

Docker Client → Docker Daemon → containerd → runc → Container

## Installation

### Docker CLI verification

Install a supported Docker environment and verify client and server access. On Windows, follow organizational permissions and virtualization requirements.
Go Through the below link-- 

[https://docs.docker.com/desktop/setup/install/windows-install/]

#### Example

```bash
docker version
docker info
```

## Containers  

### Container 

**What is a Container?** 

A **container** is a runtime instance of a container image. (A **container** is the live, executing version of the container image.) 

**container** is a **lightweight, isolated execution environment** that runs applications using: 

*   Linux **Namespaces** (isolation) 
*   **cgroups** (resource control) 
*   Union file system (layered filesystem) 
*   **Container runtime (containerd, runc)**  

Most commonly used platform:  Docker 

**Container Runtime Architecture** 

High-level architecture: 

Docker CLI   
    ↓   
Docker Engine   
    ↓   
containerd   
    ↓   
runc   
    ↓   
Linux Kernel  

In Kubernetes, container runtime could be: 

*   containerd 
*   CRI-O 

Orchestration platform: 

Kubernetes 
  
**Container Lifecycle** 

| State | Meaning |
| --- | --- |
| Created | Ready but not started |
| Running | Main process active |
| Paused | CPU frozen |
| Stopped | Process exited |
| Restarting | Restart policy active |
| Dead | Failed removal |
| Removed | Deleted |

**Container Internals (How It Actually Works)** 

Docker uses **Linux namespaces** internally for container isolation. Docker containers are isolated because Docker combines **Namespaces** and **Cgroups**. 

Namespaces isolate processes, networking, filesystems, hostnames, IPC, and users, making each container appear as if it has its own operating system environment. 

**Namespaces (Isolation Layer)** 

Namespaces isolate: 

| Namespace | Purpose |
| --- | --- |
| pid | Isolates process IDs. Each container has its own process tree. |
| net | Provides separate network interfaces, IP addresses, routing tables, etc. |
| mnt | Isolates filesystem mount points. |
| uts | Allows each container to have its own hostname and domain name. |
| ipc | Isolates inter-process communication resources like shared memory and semaphores. |
| user | Isolates user and group IDs, allowing UID mapping between container and host. |
| cgroup | Isolates the view of cgroups (on supported systems). |

 Each container thinks: 

*   It has its own processes 
*   Its own network 
*   Its own filesystem 

But actually it shares host kernel. 

**cgroups (Resource Limiting)** 

**cgroups (Control Groups)** is a Linux kernel feature that:  Limits, controls, and monitors resource usage of processes. 

Control Groups manage: 

*   CPU limits 
*   Memory limits 
*   Disk I/O 
*   Network bandwidth 

Example: 

docker run -m 512m --cpus=1 nginx  

Now container cannot exceed: 

*   512MB RAM 
*   1 CPU core 

**Union File System (Layered Filesystem)** 

Container image consists of layers: 

Base Image (Ubuntu)   
     ↓   
App Dependencies   
     ↓   
Application Code   
     ↓   
Writable Container Layer  

Images are: 

*   Read-only 
*   Immutable 

Containers: 

*   Add writable top layer 

When container is removed → writable layer deleted. 

**Container vs VM Lifecycle-** 

| Stage | Container | VM |
| --- | --- | --- |
| Boot time | Seconds | Minutes |
| OS boot | No | Yes |
| Kernel | Shared | Dedicated |
| Restart | Very fast | Slower |
| Resource overhead | Low | High |

### cgroup, containerd, runc

**What is cgroups?** 

**cgroups (Control Groups)** is a Linux kernel feature that:  Limits, controls, and monitors resource usage of processes. 

Containers are just processes. cgroups control how much system resources those processes can use. 

**Why cgroups are needed?** 

Without cgroups: 

*   One container could consume 100% CPU 
*   Could use all memory 
*   Could crash the host 

With cgroups: 

You can limit: 

*   CPU 
*   Memory 
*   Disk I/O 
*   Network bandwidth 
*   Number of processes 
  

**Example** 

docker run -m 512m --cpus=1 nginx  

What happens internally: 

*   cgroup created 
*   Memory limit set to 512MB 
*   CPU quota set to 1 core 

If container tries to exceed: 

*   Memory → OOM kill 
*   CPU → throttled   

**Important Technical Detail** 

cgroups work by: 

*   Grouping processes 
*   Applying resource limits 
*   Enforcing via kernel scheduler 

They operate at **kernel level**, not Docker level. 

Docker just configures them.   

**What is runc?** 

**runc** is a low-level container runtime. runc is the engine that converts a container specification into a running process. 

It is responsible for: 

Actually creating and running containers using Linux kernel features. 

It follows: 

*   OCI (Open Container Initiative) standard 

  

**What runc Does Internally** 

When you run a container: 

runc: 

1.  Creates namespaces 
2.  Applies cgroups 
3.  Sets up filesystem 
4.  Starts the main process (PID 1) 

After that: 

runc exits. 

Container keeps running independently. 

Important: 

runc does NOT manage containers continuously. 

It just starts them. 

  

**What is containerd?** 

containerd is a **high-level container runtime**. 

It manages: 

*   Image pulling 
*   Container lifecycle 
*   Storage 
*   Networking 
*   Snapshot management 
*   Talking to runc 

It runs as a background daemon. 

  

**Why containerd Exists?** 

Originally, Docker did everything. 

Then architecture was split: 

Docker → containerd → runc 

containerd handles management. 

runc handles execution. 

  

**In Kubernetes** 

     Kubernetes does NOT talk to Docker directly anymore. 

It talks to: 

*   containerd 
*   CRI-O 

Because Kubernetes uses CRI (Container Runtime Interface). 

  

**Full Execution Flow (Very Important)** 

When you run: 

docker run nginx  

Here is what happens internally: 

Docker CLI   
   ↓   
Docker Engine   
   ↓   
containerd   
   ↓   
runc   
   ↓   
Linux Kernel (namespaces + cgroups)   
   ↓   
Container Process Starts  

Breakdown: 

1.  Docker CLI sends request 
2.  containerd manages image + container metadata 
3.  containerd calls runc 
4.  runc: 

*   Creates namespaces 
*   Applies cgroups 
*   Sets up root filesystem 
*   Starts process 

6.  runc exits 
7.  containerd monitors container 

  

**Relationship Between All Three** 

| Component | Role |
| --- | --- |
| cgroups | Resource control |
| runc | Low-level container executor |
| containerd | Container lifecycle manager |

Think like this: 

*   cgroups → Resource police 
*   runc → Container starter 
*   containerd → Container manager 

  

**Deep Production Insight** 

If container crashes: 

*   containerd detects exit 
*   Restart policy applied 
*   runc called again 
*   New container process started 

In Kubernetes: 

*   kubelet talks to containerd 
*   containerd calls runc 
*   cgroups enforce limits 

cgroups are Linux kernel mechanisms that limit and control resource usage of container processes.  

runc is a low-level OCI-compliant runtime that creates containers using namespaces and cgroups.  

containerd is a higher-level daemon that manages container lifecycle, images, and execution by invoking runc underneath.

## Docker Commands

### All Docker Commands

**Docker Container Interaction —**  

| Command | Purpose / Description | Example |
| --- | --- | --- |
| docker start <container> | Starts a stopped container | docker start my_container |
| docker stop <container> | Stops a running container | docker stop my_container |
| docker pause <container> | Pauses all processes in a container | docker pause my_container |
| docker unpause <container> | Resumes a paused container | docker unpause my_container |
| docker restart <container> | Restarts a container | docker restart my_container |
| docker wait <container> | Blocks until container exits, then returns its exit code | docker wait my_container |
| docker export <container> | Exports container’s filesystem as a .tar archive | docker export my_container > my_container.tar |
| docker attach <container> | Attaches your terminal to a running container | docker attach my_container |
| docker commit -m "msg" -a "author" <container> <image> | Saves container state as a new image with metadata | docker commit -m "Updated config" -a "Alice" my_container alice/custom_image:v1 |
| docker logs -ft <container> | Shows logs with timestamps; follows log output | docker logs -ft my_container |
| docker exec -it <container> <command> | Executes a command inside the container interactively | docker exec -it my_container bash docker exec -it my_container ./script.sh |
| docker commit <container> <image> | Creates a new image from container (without metadata) | docker commit my_container my_new_image |
| docker create <image> | Creates a container from an image (does not start it) | docker create ubuntu |
| docker rename <old_name> <new_name> | Renames a container | docker rename web_temp web_prod |

   
 

**Notes:** 

*   **docker start** is for previously stopped containers (it doesn’t create one). 
*   **docker create** prepares a container but **doesn’t run it**. 
*   **docker run** = create + start in one step. 
*   **docker commit** is useful for snapshotting changes made inside a container. 

**Docker Container Inspection —**  

| Command | Description | Example |
| --- | --- | --- |
| docker ps | Lists running containers only | docker ps |
| docker ps -a | Lists all containers (running + stopped) | docker ps -a |
| docker diff <container> | Shows changes in container’s filesystem since creation | docker diff my_container |
| docker top <container> | Lists running processes inside a container | docker top my_container |
| docker inspect <container> | Shows low-level JSON details of container (env, IP, mounts, etc.) | docker inspect my_container |
| docker logs <container> | Displays logs from container’s stdout/stderr | docker logs my_container |
| docker stats <container> | Real-time CPU, memory, and network usage of container | docker stats my_container |

  

**Pro Tip:** 

To inspect only a **specific field**, use \--format. For example: 

docker inspect --format='{{.NetworkSettings.IPAddress}}' my\_container  

 _Gets just the container's IP address._ 

**Docker Registry/Image Commands —**  

| Command | Description | Example |
| --- | --- | --- |
| docker image ls | Lists all images on your system | docker image ls |
| docker image rm <image> | Removes a Docker image | docker image rm mysql |
| docker tag <image> <tag> | Adds a new tag to an image | docker tag ubuntu:latest myubuntu:v1 |
| docker history <image> | Shows image layer history | docker history ubuntu |
| docker inspect <image> | Shows detailed info about an image in JSON format | docker inspect ubuntu |

**Clean Up Commands:** 

| Command | Description | Example |
| --- | --- | --- |
| docker image prune | Clears unused images, Deletes all dangling (unused) images | docker image prune |
| docker image prune -a | Clears all images not used by any containers | docker image prune -a |
| docker system prune | Removes all stopped containers, unused networks, dangling images, and build cache | docker system prune |
| docker image rm image | Removes a specific image | docker image rm myimage |
| docker rm container docker rm container --force | Removes a running container Removes container forcefully | docker rm mycontainer docker rm mycontainer --force |
| docker swarm leave | Leaves the current swarm | docker swarm leave |
| docker stack rm stackname | Removes a swarm stack | docker stack rm mystack |
| docker volume rm $(docker volume ls -f dangling=true -q) | Removes all dangling volumes | docker volume rm $(docker volume ls -f dangling=true -q) |
| docker rm $(docker ps -a ) | Removes all stopped containers | docker rm $(docker ps -a -q) |
| docker kill $(docker ps -q) | Stops all running containers | docker kill $(docker ps -q) |

 docker rmi -f $(docker images -aq)                       Remove All docker Images                                

| docker system df | Shows disk usage by images, containers, volumes, and build cache |
| --- | --- |
| docker system prune | Removes all unused containers, networks, images (dangling), and build cache |
| docker container prune | Removes all stopped containers |
| docker volume prune | Removes all unused Docker volumes |

**Manage Images Commands:** 

| Command | Description | Example |
| --- | --- | --- |
| docker image ls | Lists all Docker images | docker image ls |
| docker image rm mysql | Removes an image (example: mysql) | docker image rm mysql |
| docker tag image tag | Tags an image | docker tag ubuntu:latest myubuntu:v1 |
| docker history image | Displays the history of an image | docker history nginx |
| docker inspect image | Shows low-level information about an image | docker inspect ubuntu |
|  |  |  |

**Service Commands with Examples:** 

| Command | Description | Example |
| --- | --- | --- |
| docker service ls | Lists all services running in a swarm | docker service ls |
| docker stack services stackname | Lists all running services in a stack | docker stack services mystack |
| docker service ps servicename | Lists the tasks of a specific service | docker service ps myservice |
| docker service update servicename | Updates a service | docker service update myservice |
| docker service create image | Creates a new service | docker service create nginx |
| docker service scale servicename=10 | Scales one or more replicated services | docker service scale myservice=10 |
| docker service logs stackname servicename | Lists all logs for a service | docker service logs mystack myservice |

**Docker Monitoring, Export, and Cleanup Commands-** 

**Monitoring & Events** 

| Command | Description |
| --- | --- |
| docker stats | Displays real-time container resource usage (CPU, memory, network) |
| docker top <container> | Shows running processes inside a specific container |
| docker events | Streams real-time Docker events (start, stop, kill, etc.) |

**Image & Container Export/Import** 

| Command | Description |
| --- | --- |
| docker history <image> | Shows image layer history (with commands used) |
| docker save -o <file.tar> <image> | Exports a Docker image to a .tar archive |
| docker load -i <file.tar> | Imports an image from a saved .tar archive |
| docker export <container_id> | Exports the container's file system as a .tar archive (no image history) |
| docker import <file.tar> | Imports a .tar archive as a new image (used with export) |

**Save Command** 

*   **Description:**   
    Saves a Docker image to a **.tar** archive file. Useful for transferring or backing up images without using a registry. 

*   **Usage:**   
    docker save -o <output-file.tar> <image>:<tag> 

*   **Example:**   
         docker save -o myapp.tar myapp:1.0   
    This saves the image myapp:1.0 into a file named myapp.tar.

### Docker Pull
**Docker Pull Command** 

The docker pull command is used to **download Docker images** from a container registry like **Docker Hub**. 

  

**Syntax:** 

docker pull <image-name>:<tag>  

*   image-name = Name of the image (e.g. ubuntu, nginx) 
*   tag = Version or label of the image (e.g. latest, 1.22) 

  

**Example:** 

docker pull ubuntu:latest  

This pulls the latest version of the **Ubuntu** image from Docker Hub. 

  

**More Examples:** 

docker pull nginx:1.25     # Pulls NGINX version 1.25   
docker pull redis          # Pulls the latest Redis image   
docker pull python:3.11    # Pulls Python 3.11 image

### Docker Run
**Docker run Command —**  

To **create and start a container** from a specified Docker image with optional commands, arguments, and configurations. 

**Basic Syntax** 

**docker run \[OPTIONS\] IMAGE \[COMMAND\] \[ARGUMENTS...\]** 

| Element | Description |
| --- | --- |
| docker run | Constant CLI to start a container |
| IMAGE | Name of Docker image (e.g. nginx, ubuntu) |
| COMMAND (optional) | Command to run in the container |
| ARGUMENTS (optional) | Arguments passed to that command |

_Only IMAGE is required, rest are optional._ 

  

**Common Flags for docker run** 

| Flag | Description | Example |
| --- | --- | --- |
| -d, --detach | Runs container in background | docker run -d nginx |
| -it | Interactive terminal session | docker run -it ubuntu bash |
| --name | Assigns name to container | docker run --name mynginx nginx |
| -p, --publish | Port mapping (host:container) | docker run -p 8080:80 nginx |
| -e, --env | Set env vars inside container | docker run -e MY_VAR=123 ubuntu |
| --env-file | Load env vars from file | docker run --env-file .env myapp |
| -v, --volume | Mount host directory | docker run -v /host/data:/data ubuntu |
|  |  |  |

  

**Usage Examples** 

**Simple Run** 

docker run ubuntu  

**Interactive Shell** 

docker run -it ubuntu bash  

**Port Mapping** 

docker run -d -p 8080:80 nginx   
\# Access at [http://localhost:8080](http://localhost:8080/)  

**Named Container** 

docker run --name webserver nginx  

**Environment Variable** 

docker run -e APP\_ENV=prod myapp  

**From Env File** 

docker run --env-file .env myapp  

**Mount Volume** 

docker run -v /host/data:/data ubuntu  

**Docker Run Example —**  

docker run -d \\ 

  -it \\ 

  -p 8080:80 \\ 

  --name mynginx \\ 

  -e ENV=production \\ 

  --env-file ./config.env \\ 

  -v /home/user/html:/usr/share/nginx/html \\ 

  --hostname webhost \\ 

  --label project=frontend \\ 

  --network my-network \\ 

  --read-only \\ 

  --workdir /usr/share/nginx/html \\ 

  nginx 

  

**Example explanation Line-by-Line:** 

| Flag | Meaning |
| --- | --- |
| -d | Run container in background (detached mode) |
| -p 8080:80 | Map host port 8080 → container port 80 |
| --name mynginx | Give container a custom name |
| -e ENV=production | Set environment variable ENV |
| --env-file ./config.env | Load more env vars from file |
| -v /home/user/html:/usr/share/nginx/html | Mount host directory into container |
| --hostname webhost | Assign a custom hostname |
| --label project=frontend | Add metadata label |
| --network my-network | Connect to user-defined Docker network |
| --read-only | Run container with read-only file system |
| --workdir /usr/share/nginx/html | Set default working directory |
| nginx | Image name used to run the container |

### Docker Commit
**What is Docker Commit?** 

docker commit creates a **new Docker image** from the current state of a container (running or stopped). 

It captures: 

*   File changes 
*   Installed packages 
*   Configuration updates 
*   Modified files 

In simple words: 

It converts a container’s current filesystem into a reusable image. 

  

**How Docker Commit Works Internally** 

Docker uses a **layered filesystem (Union File System)**. 

When you run a container: 

*   Base image → Read-only layers 
*   Container layer → Writable layer on top 

When you run: 

docker commit <container> <new-image>  

Docker: 

1.  Takes the container’s writable layer 
2.  Converts it into a new image layer 
3.  Combines it with the original base layers 

**Visual Flow:** 

Base Image (Ubuntu)   
        ↓   
Writable Container Layer (apt install nginx)   
        ↓   
docker commit   
        ↓   
New Image (Ubuntu + nginx)  

  

**Syntax** 

docker commit \[OPTIONS\] CONTAINER \[REPOSITORY\[:TAG\]\]  

**Parameters:** 

*   **CONTAINER** → Container ID or name 
*   **REPOSITORY** → New image name 
*   **TAG** → Optional version tag 

  

**Practical Example-** 

**Step 1: Run container** 

docker run -it ubuntu bash  

**Step 2: Install software inside container** 

apt update   
apt install nginx  

**Step 3: Exit container** 

exit  

**Step 4: Commit the container** 

docker commit my\_ubuntu custom\_ubuntu:nginx\_v1  

Now a new image is created: 

custom\_ubuntu:nginx\_v1  

  

**Important Options-** 

**\-a, --author** 

Adds author metadata to the image. 

docker commit -a "Amit Verma" my\_container myimage:v1  

  

**\-m, --message** 

Adds a commit message (for documentation). 

docker commit -m "Installed nginx and curl" my\_container myimage:v2  

  

**\-c, --change** 

Applies Dockerfile instructions during commit. 

Example: 

docker commit -c 'CMD \["nginx", "-g", "daemon off;"\]' my\_container myimage:v3  

Supported instructions: 

*   CMD 
*   ENTRYPOINT 
*   ENV 
*   EXPOSE 
*   LABEL 
*   USER 
*   WORKDIR 

  

**\--pause (Default: true)** 

Pauses the container during commit to maintain filesystem consistency. 

docker commit --pause=false my\_container myimage:v4  

  

**\--platform** 

Specifies platform (used mainly in multi-architecture environments like amd64, arm64). 

  

**What Docker Commit Does NOT Capture** 

Very important: 

Docker commit does NOT save: 

*   Running processes 
*   Mounted volumes data 
*   Network configurations 
*   External storage 
*   Environment outside container filesystem 

It only captures the container’s writable filesystem layer. 

  

**Docker Commit vs Dockerfile-** 

| Docker Commit | Dockerfile |
| --- | --- |
| Manual process | Automated build |
| Not reproducible | Fully reproducible |
| No version control | Version-controlled |
| Not ideal for production | Best practice for production |
| Good for debugging | Good for CI/CD |

  

**Industry Best Practice** 

In production environments: 

*   docker commit is rarely used 
*   Dockerfile is the recommended approach 
*   CI/CD pipelines build images automatically

### Docker Build
**What is docker build?** 

The docker build command is used to create a **custom Docker image** from a **Dockerfile**. 

It: 

*   Reads instructions from a Dockerfile 
*   Executes them step by step 
*   Creates a layered image 
*   Stores the final image locally 

  

**What is a Build Context?** 

When you run: 

docker build -t myimage .  

The . (dot) represents the **build context**. 

Build context = All files in the specified directory that Docker can access during the build. 

Important: 

*   Docker sends the entire context directory to the Docker daemon. 
*   That’s why we use a .dockerignore file to exclude unnecessary files. 

  

**Basic Syntax** 

docker build -t <image\_name> <path>  

**Example (Current Directory)** 

docker build -t myapp .  

This: 

*   Reads the Dockerfile from the current directory 
*   Builds an image 
*   Tags it as myapp 

  

**Common Usage Examples-** 

**1\. Build from Current Directory** 

docker build .  

Builds an image from the Dockerfile in the current directory. 

(No tag is assigned unless \-t is used.) 

  

**2\. Build and Tag an Image** 

docker build -t imagename:tag .  

Example: 

docker build -t myapp:1.0 .  

This makes it easier to track versions. 

  

**3\. Build from a Remote Git Repository** 

docker build [https://github.com/docker/rootfs.git#container:docker](https://github.com/docker/rootfs.git#container:docker)  

This: 

*   Clones the Git repository 
*   Uses the specified branch or folder 
*   Builds the image from its Dockerfile 

Format: 

[https://repo.git#branch:subdirectory](https://repo.git/#branch:subdirectory)  

  

**4\. Build from a Remote Tar Archive** 

docker build [https://yourserver/file.tar.gz](https://yourserver/file.tar.gz)  

Docker: 

*   Downloads the tar file 
*   Extracts it 
*   Uses it as the build context 

  

**5\. Build Using Dockerfile via STDIN** 

docker build -t image:1.0 -<<EOF   
FROM busybox   
RUN echo "hello world"   
EOF  

This: 

*   Passes the Dockerfile directly via command line 
*   No physical Dockerfile needed 

Useful for: 

*   Quick testing 
*   CI/CD scripts 
*   Dynamic builds 

  

**Important Build Flags-** 

  

**\-t** **→ Tag Image** 

docker build -t myimage:1.0 .  

Adds name and version tag. 

  

**\-f → Specify Custom Dockerfile** 

docker build -f Dockerfile.dev -t myapp .  

Used when Dockerfile name is different. 

  

**\--no-cache** 

docker build --no-cache -t myapp .  

Forces Docker to rebuild everything without using cache. 

Useful when: 

*   You want fresh package installation 
*   Debugging build issues 

  

**\--build-arg** 

Pass variables at build time. 

Dockerfile: 

ARG ENVIRONMENT   
RUN echo $ENVIRONMENT  

Build command: 

docker build --build-arg ENVIRONMENT=production -t myapp .  

  

**\--target** 

Used in multi-stage builds. 

docker build --target builder -t myapp .  

Builds only a specific stage. 

  

**How Docker Build Works Internal**ly 

Docker executes Dockerfile instructions step-by-step: 

Example Dockerfile: 

FROM ubuntu   
RUN apt update   
RUN apt install nginx   
COPY . /app  

Each instruction: 

*   Creates a new image layer 
*   Is cached for future builds 

Layered Structure: 

Layer 1 → FROM ubuntu   
Layer 2 → RUN apt update   
Layer 3 → RUN apt install nginx   
Layer 4 → COPY . /app  

If nothing changes, Docker reuses cached layers. 

  

**Docker Build Cache (Very Important for Interview**s) 

Docker caches each instruction. 

If you modify: 

*   A file used in COPY 
*   Or a RUN command 

Then: 

*   That layer and all subsequent layers rebuild. 

Best Practice: 

*   Put frequently changing instructions at the bottom. 
*   Put stable instructions at the top. 

  

**Best Practices-** 

✅ Use .dockerignore 

✅ Use specific image tags (avoid latest in production) 

✅ Minimize number of layers 

✅ Use multi-stage builds 

✅ Avoid large build context

### Docker tag
**Tag Command** 

*   **Description:**   
    Tags an existing Docker image with a new name or version (helps with version control or naming for repositories). 

*   **Usage:**     

docker tag <source\_image>:<tag> <target\_image>:<tag> 

**Example:**   
      docker tag myapp:1.0 myapp:v2   
This command creates a new tag v2 for the existing image myapp:1.0. 

**Needed when You built image without Docker Hub format** 

Example: 

docker build \-t nginx-app:v1 . 

Tag Image using- 

docker tag <local-image> <dockerhub-username>/<image-name>:<tag> 

docker tag nginx-app:v1 amitdevops/nginx-app:v1

### Docker Push
**Docker Push Command** 

The docker push command is used to upload a locally built Docker image to a Docker registry such as Docker Hub. 

**Syntax** 

docker push <dockerhub-username>/<image-name>:<tag>  

**Example** 

docker push amitdevops/nginx-app:v1  

This command uploads the image nginx-app:v1 from your local machine to your Docker Hub repository amitdevops/nginx-app. 

**Prerequisites** 

1.  Login to Docker Hub: 

docker login  

2.  Verify that the image exists locally: 

docker images  

3.  Ensure the image is tagged correctly: 

docker tag nginx-app:v1 amitdevops/nginx-app:v1  

4.  Push the image: 

docker push amitdevops/nginx-app:v1  

**Verify the Upload** 

List your images on Docker Hub: 

[https://hub.docker.com/repositories](https://hub.docker.com/repositories)  

Or pull the image from another machine: 

docker pull amitdevops/nginx-app:v1  

**Flow** 

Local Docker Image   
        ↓   
docker login   
        ↓   
docker tag   
        ↓   
docker push   
        ↓   
Docker Hub Repository  

**One-line interview answer:** 

docker push uploads a locally built Docker image to a remote container registry such as Docker Hub so that it can be shared and deployed on other systems.

### Push image to DockerHub
**Prerequisites -** 

1.  Install Docker 
2.  Create account on Docker Hub 
3.  Have a project with a valid Dockerfile 

  

**Step-by-Step: Build & Push Image** 

**1\. Create Dockerfile (Example: Nginx app)** 

FROM nginx:latest   
COPY . /usr/share/nginx/html   
EXPOSE 80  

  

**2\. Login to Docker Hub** 

docker login  

Enter: 

*   Username 
*   Password / Access Token 

  

**3\. Build Docker Image** 

docker build -t <dockerhub-username>/<image-name>:<tag> .  

**Example:** 

docker build -t amitdevops/nginx-app:v1 .  

✔ \-t → tagging 

✔ . → current directory (Dockerfile location) 

  

**4\. Verify Image Locally** 

docker images  

Check your image exists: 

amitdevops/nginx-app   v1  

  

**5\. Tag Image (Optional)**  

**Needed when You built image without Docker Hub format** 

Example: 

docker build \-t nginx-app . 

Tag Image using- 

docker tag <local-image> <dockerhub-username>/<image-name>:<tag> 

docker tag nginx-app amitdevops/nginx-app:v1 

  

**6\. Push Image to Docker Hub** 

docker push <dockerhub-username>/<image-name>:<tag>  

**Example:** 

docker push amitdevops/nginx-app:v1  

  This uploads your image to Docker Hub registry 

  

**7\. Verify on Docker Hub** 

Go to: 

[https://hub.docker.com/](https://hub.docker.com/) 

Check: 

*   Repository created 
*   Image tag visible (v1) 

  

**Real DevOps Best Practices** 

**Use proper tagging strategy** 

*   v1, v2 
*   latest 
*   commit-based tags (git-sha) 

  

**Use Access Token (not password)** 

More secure for CI/CD pipelines 

  

**Automate via CI/CD** 

In Azure DevOps or GitHub Actions: 

*   Build 
*   Tag 
*   Push automatically 

  

**Use** **.dockerignore** 

Avoid sending unnecessary files: 

node\_modules   
.git   
.env  

  

  

**Common Mistakes** 

*   ❌ Wrong image name (must include Docker Hub username) 
*   ❌ Forgot login → push fails 
*   ❌ Large image size (no optimization) 
*   ❌ No tag → defaults to latest

### Push image To ACR
**Prerequisites** 

1.  **Docker** installed and running. 
2.  **Azure CLI** installed and logged in (az login). 
3.  You have an existing **ACR registry**. 
4.  Your Docker image is built locally. 

az login 

az acr login --name myregistry 

Docker build -t myapp:latest . 

docker tag myapp:latest myregistry.azurecr.io/myapp:latest 

docker push myregistry.azurecr.io/myapp:latest

### Copy Data
**Copy Data from Host to Docker Container** 

You can use the docker cp command to copy files or directories from your local machine (host) to a running Docker container. 

**Syntax:** 

docker cp <source\_path> <container\_name>:<destination\_path>  

*   <source\_path>: The path on your host machine. 
*   <container\_name>: Name or ID of the Docker container. 
*   <destination\_path>: Path inside the container where you want to copy files. 

  

**Example:** 

docker cp . akkc:/home/  

Copies the **current directory (.)** from your host machine to the /home/ directory inside the container named akkc. 

docker cp website/ nginx-container:/usr/share/nginx/html/ 

This copies the entire website directory into the container. 

**Notes:** 

*   Make sure the container is **running**. 
*   You can copy **files or entire folders** using this command. 

**Copy Data from Docker Container to Host** 

You can use the docker cp command to copy files or directories **from a running Docker container** to your local machine (host). 

  

**Syntax:** 

docker cp <container\_name>:<source\_path> <destination\_path>  

*   <container\_name>: Name or ID of the Docker container. 
*   <source\_path>: Path inside the container you want to copy. 
*   <destination\_path>: Path on your host machine where files will be copied. 

  

**Example:** 

docker cp akkc:/home/ .  

Copies the /home/ directory from the container named akkc to the current directory (.) on your host machine. 

docker cp nginx-container:/var/log/nginx/access.log . 

This copies access.log from the container to the current directory on the host.

## Docker Hub

### DockerHub 
**What is Docker Hub?** 

**Docker Hub** is a **cloud-based registry service** provided by Docker. 

It allows you to: 

*   **Store** Docker container images 
*   **Share** them with others 
*   **Manage** versions and updates of those images 

It's like **GitHub** but for Docker images! 

  

**docker push – Push Image to Docker Hub** 

The docker push command is used to **upload a Docker image to a registry**, such as: 

*   Docker Hub (default) 
*   Private registry (e.g., Harbor, AWS ECR, etc.) 

**Before you can push**, you must be **logged in** to the Docker registry. 

  

**Step 1: Login to Docker Hub** 

**docker login** 

You'll be prompted to enter your **Docker ID** and **password**. 

  

**Step 2: Tag the Image** 

Before pushing, tag your local image correctly so Docker knows **where to send it**. 

**🔸 Example 1: Private Registry** 

docker tag <source\_image>:<tag> <target\_registry>/<namespace>/<image>:<tag> 

**docker tag myimage:latest registry-host:5000/myname/myimage:latest** 

*   registry-host:5000 ➜ Your private registry address 
*   myname/myimage ➜ Repository path 

**🔸 Example 2: Docker Hub** 

docker tag <source\_image> <target\_repository>:<tag> 

**docker tag akkc amitkkc01/ubuntu:v1** 

*   amitkkc01 ➜ Your Docker Hub username 
*   ubuntu:v1 ➜ Image name and tag 

**Step 3: Push the Image** 

**🔸 Push to Private Registry** 

docker push registry-host:5000/myname/myimage:latest  

**🔸 Push to Docker Hub** 

docker push amitkkc01/ubuntu:v1  

Once successful, your image will be visible on hub.docker.com. 

  

**Summary** 

| Step | Command Example | Purpose |
| --- | --- | --- |
| Login | docker login | Authenticate to Docker registry |
| Tag image | docker tag image user/repo:tag | Prepare image for upload |
| Push image | docker push user/repo:tag | Upload to Docker Hub or registry |


## Docker Images

### Docker Image

**What is a Docker Image?** 

A **Docker image** is a **read-only, immutable template** used to create containers. It contains everything required to run an application: 

*   Application code 
*   Runtime (Node.js, Java, etc.) 
*   System libraries 
*   Dependencies 
*   Configuration (default ENV, files) 

**In simple terms:** 

A Docker image is a **blueprint**, and a container is the **running instance** of that blueprint. 

**How Docker Image Works** 

When you run: 

docker run nginx  

*   Docker pulls the image (if not present) 
*   Creates a container from that image 
*   Starts the application   

**Structure of a Docker Image** 

A Docker image is built using **layers**: 

Base OS (Ubuntu / Alpine)   
        ↓   
Runtime (Node / Python / Nginx)   
        ↓   
Dependencies   
        ↓   
Application code  

 Each instruction in a Dockerfile creates a new layer   

**Example Dockerfile** 

FROM nginx:latest   
COPY . /usr/share/nginx/html   
EXPOSE 80  

This creates an image that: 

*   Uses Nginx base image 
*   Adds your app files 
*   Runs on port 80 

**Key Characteristics** 

**Immutable** 

*   Cannot be changed after creation 
*   Any change → new image version 

**Portable** 

*   Runs same everywhere (dev, test, prod) 

**Layered** 

*   Efficient storage and caching 

**Versioned** 

nginx-app:v1   
nginx-app:v2  

**Image vs Container** 

| Feature | Image | Container |
| --- | --- | --- |
| Nature | Static | Running |
| State | Read-only | Writable |
| Purpose | Blueprint | Execution |

  

**Where Images Are Stored** 

Images are stored in registries like: 

*   Docker Hub 
*   Azure Container Registry (ACR) 
*   Amazon ECR 
*   GCR 

  

**Common Commands** 

docker build -t myapp:v1 .   
docker images   
docker pull nginx   
docker push myapp:v1  
  

**Interview Answer** 

A Docker image is a lightweight, immutable, and portable template that contains application code, runtime, dependencies, and configuration required to run a container.”
### Docker Image Layers

**Docker Image Layers -** 

A **Docker image** is built as a **stack of layers**. Each instruction in your Dockerfile creates a new layer, and Docker caches these layers to speed up builds and reduce image size. 

  

**How Image Layers Work** 

**Layer creation instructions** 

FROM node:18   
WORKDIR /app   
COPY package.json .   
RUN npm install   
COPY . .   
CMD \["node", "app.js"\]  

**What happens:** 

*   FROM → base layer (OS + Node runtime) 
*   WORKDIR → metadata layer 
*   COPY package.json → new layer 
*   RUN npm install → dependency layer 
*   COPY . . → app code layer 
*   CMD → metadata layer 

Layer 6: CMD   
Layer 5: App code   
Layer 4: Dependencies (npm install)   
Layer 3: package.json   
Layer 2: WORKDIR   
Layer 1: Base image  

Layers are **immutable** and **reused via cache**. 

**Why Layers Matter** 

*   **Faster builds** (cache reuse) 
*   **Smaller downloads** (shared layers) 
*   **Efficient CI/CD pipelines** 

  

**Layer Caching (Critical Concept)** 

Docker reuses layers if nothing changed **above that layer**. 

**Bad order (breaks cache often)** 

COPY . .   
RUN npm install  

Any code change invalidates cache → dependencies reinstall every time 

  

**Good order (cache optimized)** 

COPY package.json .   
RUN npm install   
COPY . .  

 Dependencies cached unless package.json changes 

  

**Layer Sharing (Optimization Insight)** 

If two images use same base: 

Image A → node:18 + app1   
Image B → node:18 + app2  

Base layer reused → faster pulls 

  

**Inspect Layers** 

docker history <image-name>  

 Shows: 

*   Layer size 
*   Commands used 

  

**Common Mistakes** 

*   ❌ Copying entire project early 
*   ❌ Large base images (Ubuntu full) 
*   ❌ Too many RUN layers 
*   ❌ Secrets in image 
*   ❌ No cleanup → huge image size 

  

**Interview Answer** 

Docker images are built in layers where each instruction creates a new immutable layer. Efficient layer management involves optimizing instruction order to leverage caching, minimizing layers, using lightweight base images, and applying multi-stage builds to reduce final image size. 

**Final Insight** 

*   Layers = **performance + optimization core** 
*   Order of Dockerfile = **build speed** 
*   Multi-stage = **production standard**

## Docker Image Vulnerabilities

### Docker Image Vulnerability 

A **Docker image vulnerability** is a **security weakness** present in: 

·        Base image 

·        OS packages 

·        Application dependencies 

·        Image configuration 

These vulnerabilities can be exploited when the container is running. 

  

**Types of Docker Image Vulnerabilities** 

**Outdated Base Image Vulnerability** 

·        Old base images contain **known CVEs** 

·        Example: old Ubuntu, Node, Java images 

Bad: 

FROM ubuntu:18.04  

Good: 

FROM ubuntu:22.04  

  

**OS-Level Package Vulnerabilities** 

·        Packages like: 

o   openssl 

o   libc 

o   bash 

o   curl 

 Unpatched packages = **High / Critical vulnerabilities** 

  

**Application Dependency Vulnerabilities** 

·        Node.js → npm packages 

·        Python → pip packages 

·        Java → Maven / Gradle libs 

Example: 

·        log4j 

·        lodash 

·        express 

  

**Running Container as Root (Privilege Issue)** 

·        By default, containers run as **root** 

·        If compromised → attacker gets full access inside container 

Risk: 

o   Privilege escalation 

o   Container breakout 

Fix: 

RUN adduser -D appuser USER appuser  

  

**Secrets Stored Inside Image** 

·        Passwords 

·        API keys 

·        Tokens 

Bad: 

ENV DB\_PASSWORD=admin123  

Best Practice: 

o   Azure Key Vault 

o   Kubernetes Secrets 

o   Runtime environment variables 


**Unnecessary Tools Installed** 

·        Tools like: 

o   vim 

o   wget 

o   curl 

o   netcat 

o   ssh 

Attackers use them for: 

·        Lateral movement 

·        Data exfiltration 

  

**Exposed Unnecessary Ports** 

·        Extra ports increase attack surface 

Bad: 

EXPOSE 22  

  

**Misconfigured File & Directory Permissions** 

·        Writable system files 

·        Docker socket exposed 

Example: 

·        /var/run/docker.sock 

·        /etc/passwd 

  

**Large Image Size Vulnerability** 

·        More layers = more attack surface 

·        Harder to scan & patch 

  

**Docker Image Vulnerability Scanning Tools** 

**🔸** **Trivy (Most Used)** 

trivy image nginx:latest 

**🔸** **Docker Scout** 

**🔸** **Snyk** 

**🔸** **Grype** 

**🔸** **Anchore** 

  

**Summary (Short Notes)** 

·        Docker image ≠ safe by default 

·        Vulnerabilities exist at **multiple layers** 

·        Image scanning is mandatory 

·        Security should be part of **CI/CD**

### What is a CVE? 

**What is a CVE?** 

A **Common Vulnerabilities and Exposures (CVE)** is a standardized identifier for a **publicly known security vulnerability**. 

Each issue gets a unique ID like:  CVE-2024-12345 

This makes it easy to track, discuss, and remediate vulnerabilities across systems. 

In Docker, CVEs are typically found in **container images**. 

When you pull an image like: 

node:18  

It includes: 

*   Base OS (Ubuntu, Alpine, etc.) 
*   System packages (openssl, libc, etc.) 
*   Runtime (Node.js) 

If any of these components have known vulnerabilities, they will be assigned CVEs. 

  

**Why it matters** 

Even if your application code is secure: 

*   An outdated base image 
*   Or vulnerable system libraries 

can expose your container to attacks. 

  

**How to scan Docker images for CVEs** 

**1\. Docker built-in scanning** 

docker scan <image>  

**2\. Common industry tools** 

*   **Trivy** (very popular, fast) 
*   **Clair** 
*   **Anchore** 

Example: 

trivy image node:18  

  

**What the scan output shows** 

*   CVE ID 
*   Severity (LOW / MEDIUM / HIGH / CRITICAL) 
*   Affected package 
*   Fix availability 

  

**How to fix CVEs in Docker images** 

**Best practices:** 

1.  **Use updated base images** node:18 → node:18-alpine  
2.  **Update packages inside Dockerfile** apt-get update && apt-get upgrade -y  
3.  **Use minimal images** 

*   Alpine 
*   Distroless 

5.  **Integrate scanning in CI/CD pipelines** 

*   Block builds if HIGH/CRITICAL vulnerabilities are found 

  

**DevOps Interview** 

We integrate Trivy into our CI/CD pipeline to scan Docker images for CVEs and fail the build if critical vulnerabilities are detected. 

  

**Summary** 

*   CVE = publicly known security vulnerability 
*   In Docker → mostly inside base images and dependencies 
*   Detect using scanners 
*   Fix by updating, patching, and minimizing images

### Docker Scout

**Docker Scout** 

Docker Scout is a **container image security and supply chain analysis tool** provided by Docker. It continuously scans container images for: 

*   Known vulnerabilities (CVEs) 
*   Outdated base images 
*   Security policy violations 
*   Supply chain risks 
*   Dependency issues 

It provides **actionable remediation recommendations**, such as upgrading to a newer base image version with fewer vulnerabilities. 

**How Docker Scout Works** 

Build Image → Scan Image → Analyze Vulnerabilities →   
Evaluate Policies → Generate Recommendations 

Docker Scout uses vulnerability databases and Software Bill of Materials (SBOM) to identify security issues in your images. 

**Prerequisites** 

*   Docker Desktop (latest version recommended) 
*   Docker CLI installed 
*   Docker Hub account (optional but recommended) 
*   Access to a CI/CD platform (GitHub Actions, Azure DevOps, Jenkins, etc.) 

**Step 1: Enable Docker Scout** 

Verify Docker Scout is installed: 

docker scout version  

Login to Docker: 

docker login  

**Step 2: Build an Image** 

docker build -t myapp:v1 .  

**Step 3: Scan the Image** 

Quick vulnerability scan: 

docker scout quickview myapp:v1  

Detailed vulnerability report: 

docker scout cves myapp:v1  

Recommendations for base image updates: 

docker scout recommendations myapp:v1 

**Step 4: Compare Images** 

Compare vulnerabilities between two images: 

docker scout compare myapp:v1 myapp:v2  

**Step 5: Evaluate Policies** 

Check image against Docker Scout policies: 

docker scout policy evaluate myapp:v1  

Example policies: 

*   No Critical vulnerabilities 
*   No High vulnerabilities 
*   Approved base images only 
*   Maximum image age 

**Step 6: Generate SBOM** 

docker scout sbom myapp:v1  

This generates a Software Bill of Materials containing all packages and dependencies inside the image. 

  

**CI/CD Integration Example** 

**GitHub Actions** 

\- name: Build Image   
  run: docker build -t myapp:${{ github.sha }} .  

\- name: Docker Scout Scan   
  uses: docker/scout-action@v1   
  with:   
    image: myapp:${{ github.sha }}   
    command: cves  

You can fail the pipeline if Critical vulnerabilities are detected. 

  

**Benefits of Docker Scout** 

✅ Continuous vulnerability scanning 

✅ Supply chain visibility 

✅ SBOM generation 

✅ Policy enforcement 

✅ Base image recommendations 

✅ CI/CD integration 

✅ Faster remediation of security issues 

**What is Docker Scout?** 

Docker Scout is Docker's security and supply chain analysis service that scans container images for vulnerabilities, generates SBOMs, enforces security policies, and provides remediation recommendations to secure containerized applications before they reach production. 

**Common Docker Scout commands** 

docker scout quickview nginx:latest   
docker scout cves nginx:latest   
docker scout recommendations nginx:latest   
docker scout policy evaluate nginx:latest   
docker scout compare image1 image2   
docker scout sbom nginx:latest  

This is usually enough for both interviews and implementing Docker image security in a DevSecOps pipeline.

## Docker Compose

### Docker Compose

**Docker Compose** 

Docker Compose is a **tool** used to **define and run multi-container Docker applications** using a single YAML file called docker-compose.yml. 

This is **especially useful** when your application has multiple services (e.g., a web server, database, cache, etc.) that need to work together.  

It allows you to: 

*   Define all services, volumes, and networks in one file 
*   Spin up entire environments with one command 
*   Easily scale, rebuild, and manage services   
     

**What is** **docker-compose.yml?** 

It’s a YAML configuration file where you define: 

*   **Services** (like app, db, cache) 
*   **Networks** between containers 
*   **Volumes** for persistent data 
*   **Build and run configuration** 

  

**Basic Compose Commands Explained in Detail:** 

**docker-compose up** 

**Starts the entire application (all services)** as defined in the docker-compose.yml. 

**What it does:** 

*   Builds images (if needed) 
*   Creates containers 
*   Starts services 
*   Creates networks and volumes 

**Syntax:** 

docker-compose up  

**With rebuild:** 

docker-compose up --build  

**Detached mode (in background):** 

docker-compose up -d 

**docker-compose down** 

**Stops and removes everything** created by up. 

**What it does:** 

*   Stops all running containers 
*   Removes networks 
*   Deletes volumes (if specified) 

**Syntax:** 

docker-compose down  

**Remove volumes and images too:** 

docker-compose down --volumes --rmi all  

**docker-compose build** 

**Builds or rebuilds** the Docker images specified in the Compose file. 

**Syntax:** 

docker-compose build  

**Force rebuild:** 

docker-compose build --no-cache  

**docker-compose logs** 

**Shows logs** for all services (just like docker logs for individual containers). 

**Syntax:** 

docker-compose logs  

**Follow live logs (like tail -f):** 

docker-compose logs -f  

**docker-compose restart** 

**Restarts services** defined in the compose file. 

**Syntax:** 

docker-compose restart  

Restart a specific service: 

docker-compose restart db  

  

**docker-compose ps** 

**Lists containers** managed by the current Compose setup. 

**Syntax:** 

docker-compose ps  

**Common Compose Commands** 

| Command | Description |
| --- | --- |
| docker-compose up | Starts all services |
| docker-compose up -d | Starts in detached (background) mode |
| docker-compose down | Stops and removes all containers, networks, volumes |
| docker-compose build | Builds images defined in the compose file |
| docker-compose logs | Shows logs |
| docker-compose ps | Lists containers |
| docker-compose exec <service> <command> | Executes a command in a running service |
| docker-compose stop/start/restart | Manage services lifecycle |

 Use docker compose (without the dash) with recent versions of Docker (v2+). It’s now built-in. 

**Example-** 

**docker-compose.yml** 

version: "3.8" 

services: 

  web: 

    image: nginx 

    ports: 

      - "8080:80" 

    volumes: 

      - ./web:/usr/share/nginx/html 

    networks: 

      - frontend 

  app: 

    build: ./app 

    ports: 

      - "3000:3000" 

    networks: 

      - frontend 

      - backend 

  db: 

    image: postgres:16-alpine 

    environment: 

      POSTGRES\_USER: user 

      POSTGRES\_PASSWORD: pass 

      POSTGRES\_DB: mydb 

    volumes: 

      - db-data:/var/lib/postgresql/data 

    networks: 

      - backend 

volumes: 

  db-data: 

networks: 

  frontend: 

  backend: 

 **Run It:** 

**docker-compose up --build** 

**Components in Docker Compose** 

**Services** 

Containers you want to run (e.g., web, db, api). 

services:   
  web:   
    image: nginx  

  

**Volumes** 

Persistent data storage (e.g., for databases). 

volumes:   
  db-data:  

services:   
  db:   
    image: postgres   
    volumes:   
      - db-data:/var/lib/postgresql/data  

  

**Networks** 

Isolate or share networking between services. 

networks:   
  backend:   
    driver: bridge  

services:   
  app:   
    networks:   
      - backend  

  

**Real-World Example: Web + App + DB** 

Directory structure: 

project/ ├── docker-compose.yml   
├── web/   
│   └── Dockerfile   
├── app/   
│   └── Dockerfile   
 

  

**Tips & Best Practices** 

| Tip | Description |
| --- | --- |
| Use .env | Store environment variables securely |
| Use named volumes | For persistent data (db-data) |
| Separate environments | Use docker-compose.override.yml for dev overrides |
| Use depends_on carefully | Only controls startup order, not health checks |
| Keep it modular | Split large files using extends or multiple Compose files |

  

**Scaling Services** 

**docker-compose up --scale app=3** 

Only works with services that don’t conflict on ports and are stateless or load-balanced. 

  

**.env File Example** 

.env (placed in the same directory as the Compose file): 

POSTGRES\_USER=myuser   
POSTGRES\_PASSWORD=mypassword  

Then in docker-compose.yml: 

environment:   
  POSTGRES\_USER: ${POSTGRES\_USER}   
  POSTGRES\_PASSWORD: ${POSTGRES\_PASSWORD} 

  

**Example Commands Flow:** 

docker-compose up -d         # Start all services in background   
docker-compose ps            # See running services   
docker-compose logs -f app   # Follow logs for the app service   
docker-compose down          # Stop and clean up everything  

**Why Use Docker Compose?** 

✅ Easily manage multiple containers 

✅ One command to run the entire application 

✅ Simplifies networking between services 

✅ Keeps configuration in version control (.yml file)





## Dockerfile 

### Dockerfile kya hoti hai?

Dockerfile ek text file hoti hai, jisme Docker Image build karne ke liye step-by-step instructions likhi jaati hain.

Dockerfile instructions mainly do phases mein kaam karti hain:

| Build Time                | Runtime                                  |
| ------------------------- | ---------------------------------------- |
| Image create karte samay  | Container start/run karte samay          |
| `docker build`            | `docker run`                             |
| FROM, RUN, COPY, ADD, ARG | CMD, ENTRYPOINT, HEALTHCHECK, STOPSIGNAL |

Kuch instructions jaise `ENV`, `USER` aur `WORKDIR` dono phases ko affect karti hain.

## Dockerfile Instructions

### 01. FROM

**Purpose:** Base image select karne ke liye use hoti hai.

Jab tum Docker image banate ho, tab tumhe ek base environment chahiye hota hai. FROM instruction wahi environment provide karti hai.

**Syntax:**

```dockerfile
FROM <image>:<tag>
```

**Examples:**

```dockerfile
FROM ubuntu:24.04
```

```dockerfile
FROM python:3.12-slim
```

```dockerfile
FROM nginx:alpine
```

```dockerfile
FROM eclipse-temurin:21-jre
```

| Application | Base image             |
| ----------- | ---------------------- |
| Python      | python:3.12-slim       |
| Node.js     | node:22-alpine         |
| Java        | eclipse-temurin:21-jre |
| Nginx       | nginx:alpine           |
| Linux       | ubuntu:24.04           |
| Empty image | scratch                |

**Multiple FROM instructions:**

```dockerfile
FROM node:22-alpine AS builder

WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
```

Isko **Multi-Stage Docker Build** kehte hain. Isse build dependencies final image mein nahi jaati hain aur image size kam hota hai.

**Production best practice:** `latest` tag avoid karo. Specific version ya image digest use karo.

### 02. RUN

**Purpose:** Image build karte samay commands execute karne ke liye.

Iska use software installation, dependency installation, directory creation aur application compilation ke liye hota hai.

**Syntax:**

```dockerfile
RUN <command>
```

**Example:**

```dockerfile
FROM ubuntu:24.04

RUN apt-get update
RUN apt-get install -y nginx
RUN mkdir -p /app
```

Python dependencies installation:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt
```

RUN ke do forms hote hain.

**Shell form:**

```dockerfile
RUN echo "Hello Docker"
```

**Exec form:**

```dockerfile
RUN ["mkdir", "-p", "/app"]
```

**Production best practice:**

Instead of:

```dockerfile
RUN apt-get update
RUN apt-get install -y curl
RUN apt-get install -y nginx
```

Use:

```dockerfile
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    curl \
    nginx && \
    rm -rf /var/lib/apt/lists/*
```

Isse unnecessary image layers aur package cache kam hota hai.

**Important:** RUN container start hone par execute nahi hoti. Ye image build ke samay execute hoti hai, jab build cache se reuse nahi ki ja rahi ho.

### 03. COPY

**Purpose:** Local build context se files aur directories Docker image ke andar copy karne ke liye.

**Syntax:**

```dockerfile
COPY <source> <destination>
```

**Example directory structure:**

```plaintext
my-project/
├── Dockerfile
├── main.py
├── requirements.txt
└── config/
    └── app.conf
```

Dockerfile:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY main.py /app/main.py

COPY requirements.txt /app/

COPY config/ /app/config/
```

Complete project copy karne ke liye:

```dockerfile
COPY . .
```

First dot source build context ko represent karta hai aur second dot current working directory ko.

**COPY with ownership:**

```dockerfile
COPY --chown=10001:10001 . /app/
```

**COPY with permission:**

```dockerfile
COPY --chmod=755 entrypoint.sh /app/
```

**COPY from another build stage:**

```dockerfile
COPY --from=builder /app/dist /usr/share/nginx/html
```

**Production best practice:** `.dockerignore` file use karo, jisse unnecessary files aur secrets image mein copy na hon.

```plaintext
.git
.env
.venv
__pycache__
node_modules
*.log
terraform.tfstate*
```

### 04. ADD

**Purpose:** Files aur directories copy karna, remote files download karna aur supported local tar archives automatically extract karna.

**Syntax:**

```dockerfile
ADD <source> <destination>
```

**Local file:**

```dockerfile
ADD main.py /app/
```

**Remote file:**

```dockerfile
ADD https://example.com/config.json /app/config.json
```

**Automatic tar extraction:**

```dockerfile
ADD application.tar.gz /app/
```

Local tar archive automatically extract ho sakta hai. Remote URL se download kiya gaya archive default mein automatically extract nahi hota.

#### **Difference between COPY and ADD**

| Feature                                    | COPY | ADD |
| ------------------------------------------ | ---- | --- |
| Local files copy                           | Yes  | Yes |
| Direct remote URL                          | No   | Yes |
| Automatic local tar extraction             | No   | Yes |
| Multi-stage file copy                      | Yes  | No  |
| Normal application files ke liye preferred | Yes  | No  |

**Production best practice:** Normal files ke liye COPY use karo. ADD tabhi use karo jab uski additional functionality required ho.

### 05. WORKDIR

**Purpose:** Docker image/container ke andar current working directory set karne ke liye.

Ye Linux ke `cd` command jaisa hai, lekin subsequent Dockerfile instructions ke liye bhi directory set karta hai.

**Syntax:**

```dockerfile
WORKDIR /path
```

**Example:**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . .

RUN pip install -r requirements.txt

CMD ["python", "main.py"]
```

Yahan COPY, RUN aur CMD `/app` directory ke context mein kaam karenge.

**Multiple WORKDIR:**

```dockerfile
WORKDIR /app
WORKDIR backend
WORKDIR src
```

Final working directory:

```plaintext
/app/backend/src
```

Agar directory exist nahi karti hai to Docker use create kar deta hai.

**Production best practice:** Absolute path use karo.

```dockerfile
WORKDIR /app
```

### 06. ARG

**Purpose:** Build-time variables define karne ke liye.

ARG ka use tab hota hai jab image build karte samay dynamically version ya configuration pass karni ho.

**Syntax:**

```dockerfile
ARG VARIABLE_NAME=default_value
```

**Example:**

```dockerfile
ARG PYTHON_VERSION=3.12

FROM python:${PYTHON_VERSION}-slim

ARG APP_VERSION=1.0

RUN echo "Building application version ${APP_VERSION}"
```

Default values ke saath build:

```bash
docker build -t myapp:v1 .
```

Custom values ke saath build:

```bash
docker build \
  --build-arg PYTHON_VERSION=3.13 \
  --build-arg APP_VERSION=2.0 \
  -t myapp:v2 .
```

**Real production use cases:** Application version, base image version, build configuration aur dependency version.

FROM se pehle declared ARG ko build stage ke andar use karne ke liye zarurat padne par dobara declare karna hota hai.

**Important:** ARG automatically runtime environment variable nahi banta. Password, API token aur secrets ke liye ARG use mat karo, kyunki build metadata/history mein sensitive information expose ho sakti hai.

### 07. ENV

**Purpose:** Environment variables set karne ke liye.

ENV subsequent build instructions aur running container dono mein available ho sakti hai.

**Syntax:**

```dockerfile
ENV VARIABLE_NAME=value
```

**Example:**

```dockerfile
FROM python:3.12-slim

ENV APP_ENV=production
ENV APP_PORT=8000
ENV PYTHONUNBUFFERED=1
ENV PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

COPY . .

CMD ["python", "main.py"]
```

Container start karte samay ENV override kar sakte ho:

```bash
docker run -e APP_ENV=development myapp:v1
```

Multiple environment variables:

```dockerfile
ENV APP_ENV=production \
    APP_PORT=8000 \
    PYTHONUNBUFFERED=1
```

#### **Difference between ARG and ENV**

| Feature                        | ARG                | ENV                                     |
| ------------------------------ | ------------------ | --------------------------------------- |
| Build time                     | Yes                | Yes                                     |
| Runtime                        | Automatically nahi | Yes                                     |
| Override during build          | --build-arg        | ARG ke through configure kar sakte hain |
| Override during runtime        | No                 | -e                                      |
| Image environment mein persist | No                 | Yes                                     |
| Secrets ke liye suitable       | No                 | No                                      |

ARG se ENV set karna:

```dockerfile
ARG APP_VERSION=1.0

ENV APPLICATION_VERSION=${APP_VERSION}
```

Ab APPLICATION_VERSION running container mein bhi available hogi.

Production mein secrets ke liye Azure Key Vault, Kubernetes Secrets ya suitable secret management system use karo.

### 08. EXPOSE

**Purpose:** Document karna ki application container ke andar kis network port par listen karti hai.

**Syntax:**

```dockerfile
EXPOSE <port>/<protocol>
```

**Examples:**

```dockerfile
EXPOSE 80
```

```dockerfile
EXPOSE 8000/tcp
```

```dockerfile
EXPOSE 53/udp
```

```dockerfile
EXPOSE 80 443
```

Python FastAPI application:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . .

RUN pip install --no-cache-dir -r requirements.txt

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Container run:

```bash
docker run -d -p 8080:8000 myapp:v1
```

Application access:

```plaintext
http://localhost:8080
```

**Important:** EXPOSE port ko publish nahi karti hai, firewall rule create nahi karti hai aur application ko port par listen bhi nahi karwati hai. Port publish karne ke liye `-p` ya `-P` use hota hai.

### 09. CMD

**Purpose:** Container start hone par default command execute karne ke liye.

**Syntax:**

```dockerfile
CMD ["executable", "parameter1", "parameter2"]
```

**Python example:**

```dockerfile
CMD ["python", "main.py"]
```

**Node.js example:**

```dockerfile
CMD ["node", "server.js"]
```

**Java example:**

```dockerfile
CMD ["java", "-jar", "app.jar"]
```

**Nginx example:**

```dockerfile
CMD ["nginx", "-g", "daemon off;"]
```

Nginx mein `daemon off;` isliye use hota hai taaki Nginx foreground mein run kare aur container running rahe.

CMD ko runtime par override kar sakte hain.

Dockerfile:

```dockerfile
FROM ubuntu:24.04

CMD ["echo", "Hello Docker"]
```

Normal run:

```bash
docker run myimage
```

Output:

```plaintext
Hello Docker
```

Override:

```bash
docker run myimage echo "Hello DevOps"
```

Output:

```plaintext
Hello DevOps
```

**Important:** Ek Dockerfile mein multiple CMD likh sakte ho, lekin sirf last CMD effective hoti hai.

### 10. ENTRYPOINT

**Purpose:** Container ka primary executable define karne ke liye.

ENTRYPOINT tab use karte hain jab container ko primarily ek particular application ya executable run karne ke liye design kiya gaya ho.

**Syntax:**

```dockerfile
ENTRYPOINT ["executable", "parameter"]
```

**Example:**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . .

ENTRYPOINT ["python", "main.py"]
```

Container run:

```bash
docker run myapp
```

Runtime arguments pass karna:

```bash
docker run myapp --debug
```

Effective command:

```bash
python main.py --debug
```

#### **ENTRYPOINT and CMD together**

```dockerfile
FROM ubuntu:24.04

ENTRYPOINT ["echo"]

CMD ["Hello Docker"]
```

Normal run:

```bash
docker run myimage
```

Output:

```plaintext
Hello Docker
```

Custom run:

```bash
docker run myimage "Hello DevOps"
```

Output:

```plaintext
Hello DevOps
```

Yahan ENTRYPOINT executable hai aur CMD default argument hai.

#### **ENTRYPOINT + CMD simulator**

Dockerfile configuration

ENTRYPOINT ["echo"]

CMD ["Hello Docker"]

Runtime argument (change karke dekho)

Docker run command

docker run myimage

Effective command

echo "Hello Docker"

Output

### Hello Docker

#### **Difference between RUN, CMD and ENTRYPOINT**

| Feature                         | RUN               | CMD                       | ENTRYPOINT              |
| ------------------------------- | ----------------- | ------------------------- | ----------------------- |
| Execution                       | Build time        | Runtime                   | Runtime                 |
| Purpose                         | Install/configure | Default command/arguments | Primary executable      |
| Runtime override                | No                | Yes                       | --entrypoint required   |
| Multiple effective instructions | Yes               | No                        | No                      |
| Example                         | Install Nginx     | Start Nginx               | Define Nginx executable |

ENTRYPOINT override karne ke liye:

```bash
docker run --entrypoint /bin/sh -it myapp
```

**Production best practice:** CMD aur ENTRYPOINT mein exec form `[]` use karo, jisse application ko termination signals properly receive ho sakein.

### 11. LABEL

**Purpose:** Docker image mein metadata add karne ke liye.

Iska use author, organization, version, description aur source repository ki information store karne ke liye hota hai.

**Syntax:**

```dockerfile
LABEL key="value"
```

**Example:**

```dockerfile
FROM nginx:alpine

LABEL maintainer="Dinesh Kumar Chauhan"
LABEL version="1.0"
LABEL environment="production"
LABEL description="Production Nginx Web Server"
```

Production mein OCI standard labels use kar sakte ho:

```dockerfile
LABEL org.opencontainers.image.authors="Dinesh Kumar Chauhan" \
      org.opencontainers.image.version="1.0.0" \
      org.opencontainers.image.title="DKC Web Application" \
      org.opencontainers.image.description="Production application"
```

Labels check karne ke liye:

```bash
docker image inspect myapp:v1
```

Sirf labels dekhne ke liye:

```bash
docker image inspect --format '{{json .Config.Labels}}' myapp:v1
```

LABEL application execution ko directly affect nahi karti hai.

### 12. MAINTAINER

**Purpose:** Docker image ke author ki information define karne ke liye.

**Old syntax:**

```dockerfile
MAINTAINER Dinesh Kumar Chauhan
```

Ye instruction **deprecated** hai.

Iski jagah LABEL use karo:

```dockerfile
LABEL org.opencontainers.image.authors="Dinesh Kumar Chauhan"
```

New Dockerfiles mein MAINTAINER use karne ki zarurat nahi hai.

### 13. USER

**Purpose:** Docker build ke subsequent RUN commands aur running container ke liye user aur group define karne ke liye.

Default container user base image par depend karta hai. Bahut si images default mein root user use karti hain.

**Syntax:**

```dockerfile
USER <username>
```

Ya:

```dockerfile
USER <UID>:<GID>
```

**Production example:**

```dockerfile
FROM python:3.12-slim

RUN groupadd --gid 10001 appgroup && \
    useradd --uid 10001 \
    --gid appgroup \
    --create-home appuser

WORKDIR /app

COPY --chown=appuser:appgroup . .

RUN pip install --no-cache-dir -r requirements.txt

USER appuser

CMD ["python", "main.py"]
```

**Root user**

UID: 0

Container ke andar elevated privileges

**Non-root user**

UID: 10001

Limited privileges aur better security

Container user verify karne ke liye:

```bash
docker exec -it mycontainer whoami
```

Runtime par user override:

```bash
docker run --user 10001:10001 myapp
```

**Production best practice:** Dependencies install karne ke baad application ko non-root user se run karo. Ye DevSecOps aur Kubernetes security ke liye bahut important hai.

### 14. VOLUME

**Purpose:** Container ke andar persistent data ke liye volume mount point declare karna.

Normally container ki writable layer mein data store hota hai. Container delete hone par woh data bhi delete ho sakta hai.

**Syntax:**

```dockerfile
VOLUME ["/path"]
```

**Example:**

```dockerfile
FROM ubuntu:24.04

RUN mkdir -p /app/data

VOLUME ["/app/data"]

CMD ["sleep", "infinity"]
```

Named volume create karna:

```bash
docker volume create app-data
```

Container ke saath attach karna:

```bash
docker run -d \
  --name mycontainer \
  -v app-data:/app/data \
  myapp
```

Volume check:

```bash
docker volume ls
```

```bash
docker volume inspect app-data
```

**Real production use cases:** PostgreSQL database, MySQL database, uploaded files aur persistent application data.

**Important:** Dockerfile mein VOLUME sirf mount point declare karti hai. Named volume ya host directory runtime par configure karte hain. Agar mount specify nahi kiya gaya hai to Docker anonymous volume create kar sakta hai.

### 15. HEALTHCHECK

**Purpose:** Running container ke andar application healthy hai ya unhealthy, ye check karne ke liye.

Kabhi-kabhi container running hota hai lekin application response nahi kar rahi hoti hai. HEALTHCHECK isi problem ko detect karti hai.

**Syntax:**

```dockerfile
HEALTHCHECK [OPTIONS] CMD <command>
```

**Example:**

```dockerfile
FROM nginx:alpine

RUN apk add --no-cache curl

EXPOSE 80

HEALTHCHECK --interval=30s \
            --timeout=5s \
            --start-period=10s \
            --retries=3 \
            CMD curl -f http://localhost:80/ || exit 1
```

| Parameter      | Meaning                            |
| -------------- | ---------------------------------- |
| interval       | Kitne interval par check hoga      |
| timeout        | Ek check kitni der wait karega     |
| start-period   | Application startup grace period   |
| retries        | Consecutive failures ki limit      |
| start-interval | Startup period mein check interval |

Health status check:

```bash
docker ps
```

Detailed health status:

```bash
docker inspect --format '{{json .State.Health}}' mycontainer
```

Inherited health check disable karne ke liye:

```dockerfile
HEALTHCHECK NONE
```

**Important:** Docker HEALTHCHECK automatically unhealthy container ko restart nahi karti hai. Kubernetes/AKS mein separately `livenessProbe`, `readinessProbe` aur `startupProbe` configure karni hoti hain.

### 16. SHELL

**Purpose:** Shell-form instructions execute karne ke liye default shell change karna.

Linux mein default shell generally:

```plaintext
/bin/sh -c
```

Windows container mein default shell:

```plaintext
cmd /S /C
```

**Syntax:**

```dockerfile
SHELL ["executable", "parameters"]
```

**Linux Bash example:**

```dockerfile
FROM ubuntu:24.04

SHELL ["/bin/bash", "-c"]

RUN echo "Running with Bash"
```

Pipeline errors properly detect karne ke liye:

```dockerfile
SHELL ["/bin/bash", "-o", "pipefail", "-c"]
```

**Windows PowerShell example:**

```dockerfile
FROM mcr.microsoft.com/windows/servercore:ltsc2022

SHELL ["powershell", "-NoProfile", "-Command"]

RUN New-Item -ItemType Directory -Path C:/app

WORKDIR C:/app
```

SHELL subsequent shell-form RUN, CMD aur ENTRYPOINT instructions ko affect karti hai.

Normal Linux Dockerfile mein SHELL instruction explicitly likhna necessary nahi hai.

### 17. STOPSIGNAL

**Purpose:** Container stop karte samay main process ko kaunsa signal send karna hai, ye define karne ke liye.

**Syntax:**

```dockerfile
STOPSIGNAL <signal>
```

**Example:**

```dockerfile
STOPSIGNAL SIGTERM
```

Nginx graceful shutdown example:

```dockerfile
STOPSIGNAL SIGQUIT
```

1. **docker stop mycontainer**

   Container stop request
2. **SIGTERM or configured signal**

   Main process ko shutdown signal milta hai.
3. **Graceful shutdown**

   Application connections close aur pending operations complete karti hai, agar application support karti hai.
4. **Container stopped**

   Timeout tak process exit nahi karti hai to Docker SIGKILL send karta hai.

Custom timeout:

```bash
docker stop -t 30 mycontainer
```

Production applications mein graceful shutdown important hai, especially database connections, API requests aur background workers ke liye.

### 18. ONBUILD

**Purpose:** Future child image ke build ke samay automatically instruction execute karne ke liye.

Ye mainly reusable base images banane ke liye use hoti hai.

#### **Parent Dockerfile**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

ONBUILD COPY requirements.txt .

ONBUILD RUN pip install --no-cache-dir -r requirements.txt

ONBUILD COPY . .
```

Parent image build:

```bash
docker build -t company-python-base:v1 .
```

#### **Child Dockerfile**

```dockerfile
FROM company-python-base:v1

CMD ["python", "main.py"]
```

Child image build:

```bash
docker build -t myapp:v1 .
```

**Parent Dockerfile**

ONBUILD COPY, ONBUILD RUN

**company-python-base:v1**

Triggers stored, not executed

**Child Dockerfile**

FROM company-python-base:v1

**Child image build**

ONBUILD instructions automatically execute

Real production mein organization apni standardized base images create kar sakti hai, jise different development teams reuse kar sakti hain.

Lekin ONBUILD hidden build behavior introduce karti hai, isliye explicit instructions aur multi-stage builds aksar maintain karna easier hota hai.

### Complete Dockerfile instructions cheat sheet

| Instruction | Main purpose              | Usage                        |
| ----------- | ------------------------- | ---------------------------- |
| FROM        | Base image                | Essential                    |
| RUN         | Execute build commands    | Very common                  |
| COPY        | Copy application files    | Very common                  |
| ADD         | Advanced file copying     | Occasional                   |
| WORKDIR     | Set working directory     | Very common                  |
| ARG         | Build-time variables      | Common                       |
| ENV         | Environment variables     | Very common                  |
| EXPOSE      | Document application port | Common                       |
| CMD         | Default startup command   | Very common                  |
| ENTRYPOINT  | Primary executable        | Common                       |
| LABEL       | Image metadata            | Recommended                  |
| MAINTAINER  | Author information        | Deprecated                   |
| USER        | Non-root execution        | Recommended                  |
| VOLUME      | Persistent mount point    | Requirement based            |
| HEALTHCHECK | Application health        | Recommended where applicable |
| SHELL       | Change default shell      | Occasional                   |
| STOPSIGNAL  | Shutdown signal           | Requirement based            |
| ONBUILD     | Child build triggers      | Rare                         |

### Production-level Dockerfile writing

Ab tak humne individual instructions samjhi hain. Ab dekhte hain ki real applications ke liye Dockerfile kaise likhte hain.

#### Example 1: Python FastAPI application

**Directory structure:**

```plaintext
python-app/
├── Dockerfile
├── .dockerignore
├── requirements.txt
└── main.py
```

**main.py**

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Welcome to DKC Application"}

@app.get("/health")
def health():
    return {"status": "healthy"}
```

**requirements.txt**

```plaintext
fastapi
uvicorn
```

**Dockerfile**

```dockerfile
# 1. Base image version
ARG PYTHON_VERSION=3.12

FROM python:${PYTHON_VERSION}-slim

# 2. Image metadata
LABEL org.opencontainers.image.authors="Dinesh Kumar Chauhan"
LABEL org.opencontainers.image.title="DKC FastAPI Application"

# 3. Environment variables
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    APP_ENV=production

# 4. Create non-root user
RUN groupadd --gid 10001 appgroup && \
    useradd --uid 10001 \
    --gid appgroup \
    --create-home appuser

# 5. Working directory
WORKDIR /app

# 6. Copy dependency file
COPY requirements.txt .

# 7. Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# 8. Copy application source code
COPY --chown=appuser:appgroup . .

# 9. Switch to non-root user
USER appuser

# 10. Application port
EXPOSE 8000

# 11. Health check
HEALTHCHECK --interval=30s \
            --timeout=5s \
            --start-period=15s \
            --retries=3 \
    CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health', timeout=3)"]

# 12. Graceful shutdown
STOPSIGNAL SIGTERM

# 13. Start application
ENTRYPOINT ["uvicorn", "main:app"]

CMD ["--host", "0.0.0.0", "--port", "8000"]
```

**.dockerignore**

```plaintext
.git
.gitignore
.env
.venv
__pycache__
*.pyc
*.log
```

**Build image:**

```bash
docker build -t dkc-python-app:v1 .
```

**Run container:**

```bash
docker run -d \
  --name python-app \
  -p 8000:8000 \
  dkc-python-app:v1
```

**Verify:**

```bash
docker ps
docker logs python-app
docker exec python-app whoami
```

Application URL:

```plaintext
http://localhost:8000
```

Health check URL:

```plaintext
http://localhost:8000/health
```

Ye example tumhare FastAPI aur AKS microservices projects mein bhi useful rahega. AKS deployment mein Kubernetes probes separately configure karna. Actual production release ke liye Python dependencies ki tested versions bhi pin karna.

#### **Example 2: ReactJS Multi-Stage Dockerfile**

```dockerfile
# Stage 1: Build application
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

# Stage 2: Production web server
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

STOPSIGNAL SIGQUIT

CMD ["nginx", "-g", "daemon off;"]
```

Is approach mein final image ke andar Node.js, npm aur build dependencies nahi jaati hain.

Maine Vite-based React application assume ki hai, jiska build output `dist` directory mein aata hai. Agar tumhara project Create React App use karta hai to output directory `build` ho sakti hai. Client-side routing ke liye custom Nginx configuration bhi required ho sakti hai.

#### **Example 3: Java Maven Multi-Stage Dockerfile**

```dockerfile
# Stage 1: Build Java application
FROM maven:3.9-eclipse-temurin-21 AS builder

WORKDIR /app

COPY pom.xml .

RUN mvn dependency:go-offline -B

COPY src ./src

RUN mvn clean package -B

# Stage 2: Runtime image
FROM eclipse-temurin:21-jre

WORKDIR /app

RUN groupadd --gid 10001 appgroup && \
    useradd --uid 10001 \
    --gid appgroup \
    --create-home appuser

COPY --from=builder --chown=appuser:appgroup /app/target/app.jar /app/app.jar

USER appuser

EXPOSE 8080

STOPSIGNAL SIGTERM

ENTRYPOINT ["java", "-jar", "app.jar"]
```

Is example mein assume kiya hai ki Maven build se executable `app.jar` generate hoti hai. Actual JAR filename apne `pom.xml` ke according configure karna.

### Docker image layer and caching**

Dockerfile likhte samay ye concept bahut important hai, especially Azure DevOps CI/CD pipelines mein.

Dependencies can be cachedFrequently changing code

#### **Incorrect approach**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY . .

RUN pip install -r requirements.txt
```

Problem: Agar sirf `main.py` change hui hai, tab bhi dependency installation layer invalidate ho sakti hai.

#### **Correct approach**

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY . .
```

Ab agar application source code change hota hai aur requirements.txt same hai, to Docker cached dependency layer reuse kar sakta hai.

**Benefits:** Faster Docker build, faster CI/CD pipeline aur unnecessary dependency downloads kam.

### Recommended order of Dockerfile instructions**

Generally tum is order ko follow kar sakte ho:

```dockerfile
ARG

FROM

LABEL

ARG

ENV

RUN

WORKDIR

COPY

RUN

COPY

USER

EXPOSE

VOLUME

HEALTHCHECK

STOPSIGNAL

ENTRYPOINT

CMD
```

Ye mandatory order nahi hai. Actual application requirements ke according order change hoga. Har Dockerfile mein sabhi 18 instructions use karna bhi necessary nahi hai.

### Production Dockerfile checklist**

#### **Dockerfile production readiness**

0/14 completed

Specific base image version use karna

Lightweight aur trusted base image select karna

.dockerignore file create karna

Dependencies ki versions pin karna

Docker layer caching optimize karna

Unnecessary packages aur cache remove karna

Multi-stage build use karna where applicable

Application ko non-root user se run karna

Password aur secrets image mein store nahi karna

CMD aur ENTRYPOINT mein exec form use karna

Health check configure karna where applicable

Graceful shutdown ensure karna

Trivy se Docker image vulnerability scan karna

Image ko test karne ke baad ACR mein push karna

&#x20;Copy checklist

### Dockerfile practice roadmap**

Bhai, tum DevOps Engineer ho, isliye main recommend karunga ki tum in applications ki Dockerfiles khud se likhne ki practice karo.

| Level | Application              | Concepts                                |
| ----- | ------------------------ | --------------------------------------- |
| 1     | Ubuntu                   | FROM, RUN, CMD                          |
| 2     | Nginx static website     | COPY, EXPOSE, WORKDIR                   |
| 3     | Python Flask             | RUN, ENV, CMD                           |
| 4     | Python FastAPI           | ENTRYPOINT, HEALTHCHECK                 |
| 5     | Node.js                  | ARG, ENV, caching                       |
| 6     | ReactJS                  | Multi-stage build                       |
| 7     | Java Maven               | Build and runtime separation            |
| 8     | Java Tomcat              | WAR deployment                          |
| 9     | PostgreSQL               | Volume, persistent data                 |
| 10    | Production microservices | Security, optimization, non-root, CI/CD |


## Docker Networking 

### Docker Network
**What is Docker Networking?** 

Docker networking enables containers to **communicate** with each other, the **Docker host**, and the **outside world**. 

  

**Docker Network Types (Drivers)** 

Docker provides several **network drivers**: 

| Network Type | Description |
| --- | --- |
| bridge | Default for standalone containers on a single host. |
| host | Shares the host’s network stack. |
| none | No network interface. Isolated container. |
| overlay | Enables multi-host communication for Swarm services. |
| macvlan | Assigns a MAC address, like a physical device. |
| Third-party | Plugins from Docker ecosystem (e.g., Weave, Calico). |

**Network Commands with Examples:** 

| Command | Description | Example |
| --- | --- | --- |
| docker network create networkname | Creates a new network | docker network create mynetwork |
| docker network rm networkname | Removes a specified network | docker network rm mynetwork |
| docker network ls | Lists all networks | docker network ls |
| docker network connect networkname container | Connects a container to a network | docker network connect mynetwork mycontainer |
| docker network disconnect networkname container | Disconnects a container from a network | docker network disconnect mynetwork mycontainer |
| docker network inspect networkname | Displays detailed info about a network | docker network inspect mynetwork |

**Yes, We can attach a Docker container to multiple networks**

### Bridge Network

**Bridge Network** 

The **bridge network** is the **default network in docker**. it is a **predefined network** that Docker creates automatically when it installs. It provides a **basic and isolated network** for containers to communicate with each other and with the host system. Understanding how it works is crucial when managing container communication and networking in Docker. 

*   **Type:** bridge 
*   **Name:** bridge 
*   **Scope:** Local to the Docker host, Used for containers on the same Docker host. 
*   **Default behavior:** When you run a container without specifying a network, Docker connects it to the bridge network. 

**How the Default Bridge Network Works** 

When Docker is installed, it creates a virtual Ethernet bridge called docker0: 

**ip addr show docker0** 

*   This acts like a virtual router. 
*   Each container connected to the bridge gets an internal **IP address** (e.g., 172.17.0.x) assigned from a subnet (default is 172.17.0.0/16). 
*   The bridge enables containers to **communicate with each other via IP**, but **not by container name** (important distinction from user-defined bridge networks). 
*   The bridge also enables containers to reach the **outside world (Internet)** via **NAT**. 

**Default Bridge Network Characteristics** 

| Feature | Behavior in Default Bridge |
| --- | --- |
| DNS resolution between containers | Not supported (by name) |
| IP-based communication | Supported |
| Communication with host | Possible (via IP) |
| External Internet access | Supported (via NAT) |
| Isolation between containers | All can talk over IP |
| Custom subnet support | No (use custom bridge) |

  

**Basic Usage** 

**Start a container on the default bridge:** 

**docker run -d --name container1 nginx** 

**Inspect the network:** 

**docker network inspect bridge** 

This shows: 

*   Subnet used (172.17.0.0/16 by default) 
*   Gateway IP 
*   Connected containers 
*   MAC and IP addresses 

  

**Limitations** 

*   **Name resolution** doesn't work between containers: 

*   You can’t ping container1 from container2 using its name. 

*   **Less isolation** compared to user-defined networks. 
*   Limited flexibility in configuring subnets, gateways, etc. 

**Bridge Network Example** 

docker run -d --name container1 nginx 

docker run -it --name container2 busybox 

Inside container2, try: 

ping 172.17.0.X   # IP of container1 — should work   
ping container1   # Will fail (no internal DNS) 

**When to Use the Default Bridge Network** 

Use when: 

*   You need quick container testing. 
*   You’re running a standalone container with minimal networking needs. 

Avoid when: 

*   You need **container name resolution**. 
*   You need **advanced networking**, **service discovery**, or **isolation**. 
*   You're running multi-container applications (use **user-defined bridge networks** instead). 

**Create a User-Defined Bridge Network -** 

\# Custom Bridge Network  

**docker network create --driver bridge my-network** 

\# Custom Bridge Network with custom ip 

docker network create --driver bridge --subnet 192.168.100.0/24 --gateway 192.168.100.1 akkc 

####  Inspect network 

docker network inspect my-custom-network 

\# Container Run 

docker run -d  --name nginx1 --network akkc nginx:latest 

\# Container Run with Custom IP 

docker run -d  --name nginx1 --network akkc  --ip 192.168.100.10 -p 8484:80 nginx:latest 

docker run -d  --name nginx2 --network akkc  --ip 192.168.100.11 -p 8485:80 nginx:latest 

\# Check Assigned IP 

docker inspect nginx1 

docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' nginx1 

\# IP Range Limit Karna 

docker network create --driver bridge --subnet 192.168.100.0/24 \--ip-range 192.168.100.128/25 --gateway 192.168.100.1 akkc 

Advantages: 

*   **Name resolution between containers** 
*   **Custom subnet**, gateway, IPAM (IP address Management) support 
*   Better **security and control** 

  

**Default Bridge vs User-Defined Bridge** 

| Feature | Default Bridge | User-Defined Bridge |
| --- | --- | --- |
| Name resolution | ❌ | ✅ |
| Custom IP/Subnet | ❌ | ✅ |
| Isolation | ❌ | ✅ |
| Configurability | ❌ | ✅ |
| Best for production use | ❌ | ✅ |

  

**Visual Overview** 

\[ Host Machine \]   
     |   
  \[docker0 bridge\]   
     |         |   
\[Container A\] \[Container B\]   
(172.17.0.2)  (172.17.0.3)   
     |   
   \[NAT\]   
     |   
\[Internet Access\] 

**Example:** 

\# List networks   
**docker network ls**  

\# Inspect default bridge   
**docker network inspect bridge** 

\# Create custom bridge network   
**docker network create --driver bridge <new bridge network name>** 

\# Run containers in bridge   
**docker run -d --name container1 --network my-bridge-net alpine sh** 

**docker run -d --name container2 --network my-bridge-net alpine sh** 

\# Ping between containers   
**docker exec -it container1 ping container2**

### Host Network 

**Host Network** 

The **Docker host network** is one of the networking modes available in Docker, and it’s quite different from the default bridge network. It allows a container to **share the host’s networking stack directly**, meaning there’s no network isolation between the container and the host. 

*   **Type:** host 
*   **Scope:** Local to the Docker host 
*   **Behavior:** The container uses the **host's IP address and network interfaces** directly, without any kind of virtualization or NAT. 
*   **No separate network namespace**: The container runs in the **host's** network namespace. 
*   Used for high-performance scenarios. 

**How to Use the Host Network** 

**docker run --network host nginx** 

*   No docker0 bridge, no NAT, no virtual network interfaces involved. 
*   Ports don't need to be published (\-p) — the container listens directly on the host’s network. 

**Key Characteristics** 

| Feature | Host Network |
| --- | --- |
| IP address | Same as host |
| Port binding needed | No |
| Network isolation | No |
| Performance | Best |
| Inter-container communication | Only via host interfaces |
| Docker DNS resolution | Not available |
| Compatible with Mac/Windows | Linux only (no native support) |

  

**When to Use the Host Network** 

Use when: 

*   You need **maximum network performance** (e.g., low-latency services like VoIP or high-speed packet forwarding). 
*   You’re running a **network-intensive service** (e.g., Prometheus Node Exporter, network sniffers). 
*   Your service needs to **bind to specific ports/IPs** on the host. 

Avoid when: 

*   You need **network isolation** between containers. 
*   You have **multiple containers using the same ports** (port conflicts will occur). 
*   You’re on **non-Linux platforms** (host mode isn’t supported natively on Docker for Mac or Windows). 

**Example: nginx on Host Network** 

**docker run --network host nginx** 

\# Run a container with host network   
**docker run -dit --name myhostcontainer --network host nginx** 

*   nginx will now bind to the host’s port 80 directly. 
*   Accessing [http://localhost](http://localhost/) on the host will hit the container's nginx. 

Note: If another service is already using port 80 on the host, this container will **fail to start**. 

  

**Limitations & Considerations** 

*   **Security Risk**: No isolation — if the container is compromised, it has more access to host network. 
*   **No Port Mapping**: You can’t use \-p to expose ports — the container already has full access. 
*   **Only One Service Per Port**: If multiple containers need to bind to the same port (like port 80), you’ll run into conflicts. 

  

**Host vs Bridge Network** 

| Feature | bridge Network | host Network |
| --- | --- | --- |
| Network namespace | Isolated from host | Shared with host |
| IP address | Container gets its own | Same as host |
| Port mapping needed | ✅ Yes (-p) | ❌ No |
| Performance | Slight overhead | ✅ Fastest |
| Isolation | ✅ Yes | ❌ No |
| Platform Support | All OSes | ✅ Linux only |

  

**Inspecting Host Network** 

docker network inspect host  

Example output: 

{   
    "Name": "host",   
    "Driver": "host",   
    "Scope": "local",   
    "Containers": {   
        "your-container-id": {   
            "Name": "nginx",   
            "EndpointID": "abc123...",   
            "MacAddress": "",   
            "IPv4Address": "",   
            "IPv6Address": ""   
        }   
    }   
}  

Note: IP addresses are blank because the container uses the **host’s** networking. 

**Summary** 

*   The **host network** mode gives **raw access** to the host’s networking. 
*   It's **fast**, but lacks **isolation**, so use it **only when necessary**. 
*   Not suitable for most web apps — better for **system-level services** or performance-sensitive applications.

### Overlay Network 
**Overlay Network** 

The **overlay network** in Docker is a powerful networking driver that allows containers running on **different Docker hosts** (nodes in a **Swarm** or **Docker Cluster**) to **communicate securely** with each other as if they were on the same local network. 

The Docker overlay network is designed for multi-host setups, commonly in orchestrators like Docker Swarm. It creates a virtual network that allows containers running on different hosts to communicate as if they were on the same local network. It uses VXLAN (Virtual Extensible LAN) under the hood to encapsulate traffic across hosts. This enables you to deploy distributed services with consistent container-to-container networking across an entire cluster, abstracting away the underlying physical network. 

*   **Purpose:** Enables container-to-container communication **across multiple hosts**. 
*   **Type:** Built-in Docker network driver 
*   **Driver:** overlay 
*   **Scope:** **Multi-host** (across nodes in a Docker Swarm) 
*   Connects containers across multiple Docker hosts. 
*   Requires Docker **Swarm mode**. 

  

**Key Features** 

| Feature | Overlay Network |
| --- | --- |
| Multi-host support | ✅ Yes |
| Swarm mode required | ✅ Yes (mostly) |
| Container name resolution | ✅ Yes (via embedded DNS) |
| Encrypted communication | ✅ Optional (enabled by default in Swarm) |
| Isolation between networks | ✅ Yes |
| Communication across hosts | ✅ Yes |
| Works with services and tasks | ✅ Designed for Swarm services |

  

**How to Create an Overlay Network** 

You must **initialize Docker Swarm** first: 

**docker swarm init** 

Then create the overlay network: 

**docker network create --driver overlay my\_overlay\_net** 

Deploy a service:   
         **docker service create --name myservice --network my-overlay-net nginx** 

Use case: Distributed systems, microservices across hosts. 

  

**Deploying Services on the Overlay Network** 

**docker service create  --name web --replicas 3 --network my\_overlay\_net  nginx** 

*   This will deploy 3 nginx containers across the Swarm nodes. 
*   All containers will be able to talk to each other using **service names** (e.g., web). 

**Internal Components** 

Overlay networks in Docker Swarm use: 

*   **VXLAN tunneling** for cross-host communication 
*   **Service Discovery** via Docker's built-in DNS 
*   **Routing Mesh** (for exposing services on all nodes) 
*   **Optional encryption** of data in transit 

**Overlay vs Bridge vs Host vs None** 

| Feature | Bridge | Host | None | Overlay |
| --- | --- | --- | --- | --- |
| Multi-host | ❌ | ❌ | ❌ | ✅ Yes |
| Isolation | Medium | Low | High | High |
| Internal DNS | Limited | No | No | ✅ Yes |
| Swarm support | ❌ | ❌ | ❌ | ✅ Required (mostly) |
| Port Mapping | ✅ Yes | ❌ No | ❌ No | Via Routing Mesh |

  

**When to Use Overlay Networks** 

*   Deploying **Docker Swarm services** 
*   Running **microservices across multiple hosts** 
*   Building **multi-host, scalable** applications 
*   Enforcing **secure communication** between containers (via encrypted overlay) 
*   Using **service discovery and load balancing** automatically 

**Example with 2 Nodes (Simplified)** 

1.  Initialize Swarm on Node A:   
    **docker swarm init --advertise-addr 192.168.1.10** 

2.  On Node B, join the Swarm:   
    **docker swarm join --token <TOKEN> 192.168.1.10:2377** 

3.  On any node:   
    **docker network create --driver overlay webnet** 

4.  Deploy a service:   
    **docker service create --name app --replicas 2 --network webnet nginx** 

Now, both replicas (even if on different nodes) can **communicate over the overlay network**. 

  

**Security in Overlay Networks** 

*   Uses **mutual TLS** between nodes 
*   Network encryption is **enabled by default** for control plane traffic 
*   Optionally, data plane encryption with:   
       
    **docker network create --opt encrypted --driver overlay secure\_net** 

**Overlay Network in Docker Compose?** 

Only supported with **Swarm mode** using docker stack deploy. 

\# docker-compose.yml   
version: '3.8'   
services:   
  web:   
    image: nginx   
    networks:   
      - my\_overlay\_net  

networks:   
  my\_overlay\_net:   
    external: true  

Then deploy: 

**docker stack deploy -c docker-compose.yml mystack** 

**Summary** 

*   The **overlay network** is essential for **multi-host container communication**. 
*   It works tightly with **Docker Swarm**. 
*   Offers **service discovery**, **security**, and **scalability** for distributed applications.

### Null Network 
**Null Network (****none)** 

The **Null Network** in Docker — also referred to by its network mode name **none** — is a **special built-in network driver** that **completely disables networking** for a container. 

*   **Name:** none 
*   **Type:** Built-in network 
*   **Driver:** null 
*   **Effect:** The container has **no external network access**. 
*   Only the **loopback interface (lo)** is available. 
*   Completely isolated. 
*   The container is placed in its own **network namespace**, but **not connected** to any Docker network or the host. 

  

**How to Use It** 

**docker run --network none -it alpine** 

**docker run -dit --name isolated-container --network none alpine sh** 

Once inside: 

**ip a** 

**Output:** 

1: lo: <LOOPBACK> ...  

There is **no eth0** or any other network interface. 

  

**What Happens?** 

| Feature | Behavior |
| --- | --- |
| Access to other containers | ❌ No |
| Access to host | ❌ No |
| Internet access | ❌ No |
| Loopback (localhost) | ✅ Yes (127.0.0.1) |
| Custom DNS | ❌ Not supported |

**Use Cases** 

*   **Security hardening** — completely isolates a container from networks. 
*   **Testing** — validate container behavior in isolated conditions. 
*   **Utility containers** — used only for file generation, scripting, or other non-network tasks. 
*   **Air-gapped containers** — for compliance or simulation. 

  

**Comparison With Other Networks** 

| Network Mode | Host Access | Internet | DNS | Isolation | Use Case |
| --- | --- | --- | --- | --- | --- |
| bridge | ✅ | ✅ | ✅ | Medium | General-purpose |
| host | ✅ (shared) | ✅ | ✅ | Low | Performance, system tools |
| none | ❌ | ❌ | ❌ | ✅ High | Maximum isolation |
| Custom bridge | ✅ | ✅ | ✅ | High | Multi-container apps |

**Summary** 

*   The **null (none) network** in Docker disables all networking except for localhost. 
*   Ideal for **high-security**, **testing**, or **offline** environments. 
*   Easy to use with \--network none.

### Macvlan Network
**Macvlan Network** 

The **Macvlan** network driver in Docker allows you to **assign a MAC address and IP address directly from your physical network** (LAN) to a container. This enables containers to **appear as physical devices** on the local network — **just like real machines**. 

*   **Type:** Built-in Docker network driver 
*   **Driver:** macvlan 
*   **Scope:** Local to a Docker host 
*   **Use case:** Allows containers to be **fully visible on the physical network** (e.g., they can be pinged from another machine on your LAN). 
*   Container appears as a physical device on the LAN. 
*   Containers get their own **IP and unique MAC addresses**, and bypass Docker’s NAT or bridge systems. 

  

**Why Use Macvlan?** 

Use when: 

*   You want containers to appear as **physical hosts** on the LAN 
*   You need **direct access** to and from other devices (printers, IoT, etc.) 
*   You need **high-performance** and **low-latency** network communication 
*   You must **avoid NAT** or bridge isolation 

  

**Key Features** 

| Feature | Macvlan Network |
| --- | --- |
| Real IP from LAN | ✅ Yes |
| No NAT or bridging | ✅ Direct access |
| Host communication | ❌ Not directly by default |
| DNS resolution | ❌ Manual setup |
| Network isolation | ✅ Very high |
| Supported platforms | ✅ Linux only (mostly) |

  

**How to Use Macvlan** 

**Step 1: Identify your network interface** 

Find your host network interface (e.g., eth0 or enp0s3): 

**ip link show** 

**Step 2: Create a Macvlan network** 

**docker network create -d macvlan  --subnet=192.168.1.0/24  --gateway=192.168.1.1  -o parent=eth0  macvlan\_net** 

*   \--subnet: Matches your physical network 
*   \--gateway: Your router or default gateway 
*   \-o parent=eth0: The host’s network interface 
*   macvlan\_net: The name of the network 

**Step 3: Run a container on the Macvlan network** 

**docker run -d --name my-alpine  --network macvlan\_net  --ip=192.168.1.50  alpine sleep 3600** 

You can now: 

*   **Ping** **192.168.1.50 from another device** on your LAN 
*   Use this container like a **LAN host** 

**Caveats & Gotchas** 

| Limitation | Explanation |
| --- | --- |
| ❌ No host-container communication | The host can’t reach the Macvlan container (without workaround) |
| ❌ No internet access (default) | Unless your LAN has routing for it |
| ❌ Not cross-host | Macvlan doesn’t work across Docker Swarm nodes |
| ✅ Static IP required | You must specify or manage static IP addresses |

  

**Enable Host-to-Macvlan Communication** 

Docker containers on Macvlan **can’t talk to the host directly**, but you can create a **Macvlan sub-interface** on the host to fix this. 

**Create a host Macvlan interface:** 

ip link add macvlan-shim link eth0 type macvlan mode bridge   
ip addr add 192.168.1.100/24 dev macvlan-shim   
ip link set macvlan-shim up  

Now your host can reach the Macvlan containers! 

**When to Use Macvlan?** 

| Use Case | Macvlan? |
| --- | --- |
| IoT or legacy network integrations | ✅ Yes |
| Avoiding Docker NAT/bridge | ✅ Yes |
| Multi-host networking (Swarm) | ❌ No |
| Simple local development | ❌ No |
| Running DHCP/BOOTP services | ✅ Yes |
| Hosting a container with static LAN IP | ✅ Yes |
|  |  |

**Summary** 

*   **Macvlan** networks provide **direct access to the LAN** with **real IPs and MACs**. 
*   Great for **bare-metal-style** deployments or integrating with physical devices. 
*   Can’t be used in **Swarm** mode or across hosts. 
*   You’ll need a good understanding of your **LAN and routing setup** to avoid conflicts.


## Docker Storage

### Docker Storage

**Docker Storage** 

**Docker storage** is the mechanism Docker uses to store and manage **container data, application files, and persistent data**. 

By default, data written inside a container is stored in the container's **writable layer**, which is temporary. If the container is removed, that data is lost. 

**Types of Docker Storage** 

Docker provides different storage options depending on whether the data needs to be **persistent, shared, or temporary**. 

| Type | Description | Managed By | Data Persistence | Production Ready | Common Use |
| --- | --- | --- | --- | --- | --- |
| Container Writable Layer | Data written directly inside the container | Docker | ❌ No | ❌ No | Temporary container data |
| Volumes | Docker-managed persistent storage | Docker | ✅ Yes | ✅ Yes | Databases, application data |
| Bind Mounts | Mounts a host directory/file into a container | User/Host | ✅ Yes | ⚠️ Limited | Development, configuration, source code |
| tmpfs Mounts | Stores data in the host's memory (RAM) | Memory | ❌ No | ⚠️ Special Case | Temporary files, sensitive data, cache |

**Docker Container Writable Layer** 

Every running container has a **writable layer** on top of the image's read-only layers. 

Data stored here is **ephemeral -** **ईफेमरल** (temporary). 

Docker Image ├── Read-only Layer   
├── Read-only Layer   
└── Read-only Layer   
        ↓   
Container Writable Layer 

Example: 

docker run -it ubuntu 

If you create a file: 

touch /data.txt 

The file exists inside the container. 

But if you remove the container: 

docker rm <container> 

The data is lost. 

**Use:** Temporary application data. 

**Docker Bind Mount-** 

A **bind mount** maps a specific directory or file from the Docker host into the container. 

**Characteristics** 

*   **Location**: Anywhere on host filesystem. 
*   **Flexibility**: Good for development (live code editing). 
*   **Risks**:  

*   Host dependency (path must exist). 
*   Permission issues. 
*   Less portable (harder to share across environments). 

*   Directly maps a **host directory/file** into the container. 
*   Path is fully controlled by the user. 
*   Everything is managed by user. 
*   Can mount any directory. 
*   No CLI  

Host Path → Container Path 

**Example** 

docker run -d -v /home/user/data:/app/data nginx 

docker run -d --name mycontainer  -v /home/amit/data:/app/data  nginx 

\# modern and recommended syntax (Bind is not preferred to used in production) 

docker run -d --mount type=bind, source=/home/amit/data, target=/app/data  nginx 

docker run -d --mount type=bind, source=/home/amit/app, target=/app nginx 

**Use Case** 

*   Development environments. 
*   Debugging with host files. 
*   Quick testing. 
*   Configuration files  
*   Source code  
*   Sharing files between host and container  

  

**Docker Volume Mount-** 

A **Docker volume** is storage managed by Docker and stored outside the container's writable layer. 

*   Managed by Docker itself. 
*   Stored under /var/lib/docker/volumes/ (Linux default). 
*   Independent of host paths. 
*   Docker-managed persistent storage. 

Container → Docker Volume → Host Disk 

**Example** 

Create a volume: 

docker volume create myvolume 

Run a container using it: 

docker run -d --name mysql -v myvolume:/var/lib/mysql mysql 

docker run -d --name nginx-app -v myvolume:/app/data nginx 

Now MySQL data persists even if the container is deleted. 

Container   
   |   
   | /var/lib/mysql   
   ↓   
Docker Volume   
   |   
   ↓   
Persistent Data 

**Important Commands** 

docker volume ls   
docker volume create myvolume   
docker volume inspect myvolume   
docker volume rm myvolume 

**Best Use Cases** 

*   Persistent application data  
*   Production workloads  
*   Docker-managed storage  
*   Databases (MySQL, PostgreSQL). 
*   Application uploads, logs, reports. 

  

**Docker tmpfs Mount-** 

A **tmpfs mount** stores data in the host's RAM instead of persistent disk storage. Data stored here is **ephemeral -** **ईफेमरल** (temporary). 

**Characteristics** 

*   **Location**: Host memory. 
*   **Speed**: Very fast (RAM access). 
*   **Persistence**: ❌ Lost on stop. 
*   **Security**: Good for sensitive data (never written to disk). 
*   Stores data in **host RAM** (not disk). 
*   Data disappears when container stops. 
*    data is **ephemeral** 
*   stop the container → data is lost  

Container → RAM 

**Example** 

docker run -d --name nginx-app --tmpfs /app/temp nginx 

docker run -d --name nginx-app --tmpfs /app/cache nginx 

Data exists only while the container is running. 

Container   
    |   
    ↓   
tmpfs   
    |   
    ↓   
RAM 

When the container stops, the data is lost. 

**Use Cases** 

*   Temporary files  
*   Sensitive temporary data  
*   High-speed temporary storage  
*   Secrets. 
*   Temporary cache. 

**Docker Storage Comparison** 

| Feature | Writable Layer | Volume | Bind Mount | tmpfs |
| --- | --- | --- | --- | --- |
| Managed by Docker | ✅ | ✅ | ❌ | ✅ |
| Persistent | ❌ | ✅ | ✅ | ❌ |
| Stored on disk | ✅ | ✅ | ✅ | ❌ |
| Stored in RAM | ❌ | ❌ | ❌ | ✅ |
| Host path required | ❌ | ❌ | ✅ | ❌ |
| Recommended for DB | ❌ | ✅ | Possible | ❌ |
| Development | ❌ | Possible | ✅ | ❌ |
| Temporary data | ✅ | Possible | Possible | ✅ |

### Storage Driver
**What is a Docker Storage Driver?** 

A **Docker Storage Driver** is the component responsible for managing the **filesystem layers of Docker images and containers**. 

When Docker creates an image, the image is built using multiple **read-only layers**. When a container starts from that image, Docker adds a **thin writable layer** on top. 

The storage driver manages these layers and handles operations such as: 

*   Reading files from image layers 
*   Writing files to the container's writable layer 
*   Creating and managing layers 
*   Copy-on-Write (CoW) 
*   Sharing common image layers between containers 
*   Managing file changes between image and container layers 

  

**Docker Image Layers** 

Docker images are **layered**. 

For example, consider this Dockerfile: 

FROM ubuntu:24.04  

RUN apt-get update   
RUN apt-get install -y nginx  

COPY index.html /var/www/html/ 

Docker can create multiple filesystem layers: 

Docker Image   
│ ├── Layer 1 → Ubuntu base image   
│   
├── Layer 2 → apt-get update   
│   
├── Layer 3 → nginx installation   
│ └── Layer 4 → index.html 

These image layers are **read-only**. 

Multiple containers created from the same image can share these layers. 

                 Docker Image   
              ┌───────────────┐   
              │ Layer 4       │   
              │ Layer 3       │   
              │ Layer 2       │   
              │ Layer 1       │   
              └───────┬───────┘   
                      │   
             ┌────────┴────────┐   
             ↓                 ↓   
        Container 1        Container 2         Writable Layer    Writable Layer 

This saves disk space because the common image layers don't need to be duplicated. 

  

**Container Writable Layer** 

When a container starts, Docker adds a **writable layer** above the read-only image layers. 

Container   
┌────────────────────────────┐   
│ Writable Layer              │ ← Container changes ├────────────────────────────┤   
│ Image Layer 4               │   
├────────────────────────────┤   
│ Image Layer 3               │   
├────────────────────────────┤ │ Image Layer 2               │ ├────────────────────────────┤   
│ Image Layer 1               │   
└────────────────────────────┘ 

If an application creates: 

echo "Hello" > /app/test.txt 

the new file is stored in the **container's writable layer**. 

If the container is deleted: 

docker rm <container> 

the data in the writable layer is also deleted. 

Therefore: 

**Do not use the container writable layer for important persistent application data.** 

For persistent data, use **Docker volumes** or appropriate external storage. 

  

**Copy-on-Write (CoW)** 

One of the most important concepts associated with Docker storage drivers is **Copy-on-Write**. 

Suppose an image contains: 

/app/config.yaml 

The file exists in a read-only image layer. 

If the running container wants to modify it: 

vi /app/config.yaml 

Docker does not modify the original image layer. 

Instead, the storage driver: 

1.  Finds the file in the lower read-only layer. 
2.  Copies the file to the container's writable layer. 
3.  Modifies the copied version. 
4.  The original image remains unchanged. 

Before modification:  

Image Layer   
└── config.yaml  

After modification:  

Image Layer   
└── config.yaml        ← Original  

Writable Layer   
└── config.yaml        ← Modified copy 

This is called **Copy-on-Write (CoW)**. 

**Why is CoW useful?** 

It allows multiple containers to share the same image layers while keeping their individual changes isolated. 

  

**Overlay2 Storage Driver** 

**overlay2** is the commonly used storage driver for modern Linux Docker installations. 

It is based on the Linux **OverlayFS** filesystem. 

The basic architecture looks like: 

Container   
   │    ▼   
Writable Layer   
   │   
   ▼   
Merged View   
   │   
   ├── Upper Layer   
   ├── Lower Layer   
   ├── Lower Layer   
   └── Lower Layer 

Conceptually: 

Upper Layer   
    ↓   
Container changes  

Lower Layers   
    ↓   
Image layers 

Docker presents these layers to the container as a single unified filesystem. 

  

**How** **overlay2** **Works** 

Suppose an image has: 

Layer 1 → Ubuntu   
Layer 2 → Nginx   
Layer 3 → Application 

When the container starts: 

Container Writable Layer   
        ↑   
     Layer 3   
        ↑   
     Layer 2   
        ↑   
     Layer 1 

The container sees: 

/ ├── bin   
├── etc   
├── usr   
├── var   
└── app 

It doesn't need to know that these files actually come from different layers. 

The storage driver creates a **unified filesystem view**. 

  

**What Happens When a File Is Modified?** 

Suppose: 

Layer 2   
└── /etc/nginx/nginx.conf 

The container modifies: 

vi /etc/nginx/nginx.conf 

The storage driver performs the required Copy-on-Write operation. 

Conceptually: 

Before:  

Lower Layer   
└── nginx.conf  

After:  

Lower Layer   
└── nginx.conf  

Upper/Writable Layer   
└── nginx.conf  ← Modified version 

The original image remains unchanged. 

  

**What Happens When a File Is Deleted?** 

This is another important OverlayFS concept. 

Suppose: 

Lower Layer   
└── /app/config.yaml 

The container deletes: 

rm /app/config.yaml 

The original file in the lower layer is not physically modified. 

Instead, the upper layer records that the file should be hidden from the container's merged view. 

This allows the original image to remain immutable. 

  

**Common Docker Storage Drivers** 

| Storage Driver | Technology | Typical Use |
| --- | --- | --- |
| overlay2 | Linux OverlayFS | Modern Linux systems |
| fuse-overlayfs | FUSE + OverlayFS | Rootless Docker |
| btrfs | Btrfs filesystem | Btrfs-based hosts |
| zfs | ZFS filesystem | ZFS-based hosts |
| vfs | Simple filesystem copies | Testing/debugging |

**Important** 

You generally **should not choose a storage driver randomly**. 

The appropriate driver depends on: 

*   Operating system 
*   Filesystem 
*   Kernel capabilities 
*   Docker configuration 
*   Performance requirements 
*   Rootless/rootful mode 

  

**Storage Driver vs Volume** 

This is a very common interview question. 

| Storage Driver | Docker Volume |
| --- | --- |
| Manages image and container filesystem layers | Stores persistent application data |
| Manages writable container layer | Independent of container writable layer |
| Uses Copy-on-Write | Does not rely on image-layer CoW |
| Mainly Docker filesystem management | Persistent data storage |
| Example: overlay2 | Example: my-volume |
| Container filesystem | Application data |

**Example** 

docker run -d \\   
  --name mysql \\   
  -v mysql-data:/var/lib/mysql \\   
  mysql 

Here: 

Docker Storage Driver   
        ↓   
Container filesystem   
        ↓   
/etc   
/usr   
/bin   
/app 

And: 

Docker Volume   
        ↓   
/var/lib/mysql   
        ↓   
Persistent database data 

So: 

**Storage Driver manages the container filesystem; Volume manages persistent application data.** 

  

**Storage Driver vs Bind Mount** 

A **bind mount** directly maps a host path into the container. 

docker run -v /home/user/app:/app nginx 

Architecture: 

Host   
/home/user/app   
      │   
      ↓   
Container   
/app 

The data is stored directly on the host filesystem. 

The storage driver's container writable layer is not the primary location for that mounted data. 

  

**Storage Driver vs tmpfs** 

A tmpfs mount stores data in **memory**. 

docker run --tmpfs /app/cache nginx 

Architecture: 

Container   
   │   
   ↓   
/app/cache   
   │   
   ↓   
Host RAM 

The data is temporary and does not persist after the container stops. 

  

**Where Does Docker Store Its Data?** 

On a typical Linux Docker installation, Docker stores its data under: 

/var/lib/docker/ 

You can check the Docker root directory with: 

docker info 

Look for: 

Docker Root Dir: /var/lib/docker 

Depending on the storage driver, you may see directories associated with the image and container layers. 

For overlay2, the storage area is commonly: 

/var/lib/docker/overlay2/ 

**Do not manually modify files inside Docker's storage directories.** Use Docker commands to manage Docker data. 

  

**How to Check the Storage Driver** 

Run: 

docker info 

Example: 

Storage Driver: overlay2 

You can also use: 

docker info | grep "Storage Driver" 

  

**Storage Driver and Performance** 

Storage drivers affect container filesystem performance. 

Operations such as: 

*   Large numbers of file writes 
*   Random writes 
*   Large file modifications 
*   Database workloads 
*   Heavy filesystem I/O 

can behave differently depending on the storage driver and underlying filesystem. 

For applications with significant persistent I/O, it is generally better to use: 

Container   
    ↓   
Docker Volume   
    ↓   
Host Storage 

rather than continuously writing large amounts of data to the container writable layer. 

  

**Important Interview Concepts** 

**Read-only layers** 

Docker image layers are generally: 

**Read-only** 

**Writable layer** 

Each running container gets: 

**A writable layer** 

**Copy-on-Write** 

When a container modifies an existing file from a lower image layer: 

**The file is copied into the writable layer and modified there.** 

**Image sharing** 

Multiple containers can: 

**Share the same read-only image layers.** 

**Persistence** 

Container writable layer: 

**Ephemeral** 

Docker volume: 

**Persistent** 

**Common storage driver** 

On modern Linux: 

**overlay2 is commonly used.**

### Volume Drivers 
**Docker Volume Drivers** 

Docker supports **volume drivers** that determine **where and how volume data is stored**. 

**Default Volume Driver —** **local** 

The default driver is: 

local 

The local driver stores the volume data on the **Docker host** and Docker manages the volume. 

Create a volume: 

docker volume create myvolume 

Check the volume driver: 

docker volume inspect myvolume 

You will see: 

"Driver": "local" 

Conceptually: 

Container   
    ↓   
Docker Volume   
    ↓   
local Driver   
    ↓   
Docker Host Storage 

**External Volume Drivers** 

Docker also supports **external volume drivers/plugins** that allow containers to use storage systems beyond the local Docker host. 

Conceptually: 

Container   
    ↓   
Docker Volume   
    ↓   
Volume Driver   
    ↓   
External Storage 

Examples of storage systems: 

*   **NFS** — Network File System 
*   **Azure Files** — Azure File Share 
*   **AWS EBS** — Elastic Block Store 
*   **Ceph** — Distributed storage 
*   **CIFS/SMB** — Network file shares 

Note: Some of these require an appropriate Docker volume plugin/driver or configuration; they are not all built into Docker's default local driver. 

**Example** 

docker volume create \\   
  --driver local \\   
  myvolume 

Here: 

\--driver local   
      ↓   
Use Docker's local volume driver 

**Why Volume Drivers Matter** 

Volume drivers can enable: 

*   **External storage integration** 
*   **Network/shared storage** 
*   **Multi-host storage scenarios** 
*   **Cloud storage integration** 
*   **Centralized persistent storage** 

**External Volume Driver vs Docker Volume** 

Don't confuse **Docker volume** with **volume driver**. 

Docker Volume   
     │   
     └── Uses a driver   
             │              ├── local   
             ├── NFS configuration   
             ├── Cloud driver   
             └── Enterprise storage driver 

A volume is the **storage object exposed to Docker**. 

A volume driver determines **how Docker accesses that storage**. 

**Interview Point** 

**A Docker volume driver controls how and where volume data is stored. The default** **local** **driver stores data on the Docker host, while external drivers can integrate Docker with network, cloud, or enterprise storage systems.**

### Docker Volumes
**What is a Docker Volume?** 

A **Docker volume** is a **Docker-managed storage mechanism** used to persist data **outside the container's writable layer**. 

The data is stored separately from the **container lifecycle**, so it remains available even if the container is **stopped, removed, or recreated**. 

Container   
    |   
    | /var/lib/mysql   
    ↓   
Docker Volume   
    |   
    ↓   
Persistent Data 

**Characteristics of Docker Volumes** 

*   Managed by Docker itself. 
*   **Docker Volume** allows containers to store data outside their writable layer. 
*   Stored under /var/lib/docker/volumes/ (Linux default). 
*   Independent of host paths. 
*   Docker-managed persistent storage. 

| Feature | Docker Volume |
| --- | --- |
| Managed by | Docker |
| Persistent | ✅ Yes |
| Independent of container lifecycle | ✅ Yes |
| Host path required | ❌ No |
| Suitable for databases | ✅ Yes |
| Can be shared between containers | ✅ Yes |
| Backup possible | ✅ Yes |
| Portable between containers | ✅ Yes |
| Default volume driver | Local |

**Example** 

docker volume create mysql-data  

docker run -d \\   
  --name mysql \\   
  -v mysql-data:/var/lib/mysql \\   
  mysql 

Even if you remove the MySQL container: 

docker rm -f mysql 

the mysql-data volume remains. 

  

**Why Do We Need Docker Volumes?** 

Containers are designed to be **ephemeral** so Container data is **ephemeral.** If you delete the container → data is lost ❌ 

With volumes: 

*   Data is stored outside the container lifecycle 
*   Container can be deleted without losing data. 
*   Specific path mounted 
*   The container can be deleted and recreated without losing the database data. 

**Creating a Volume** 

Volume ka size = **Host machine ke disk space par depend karega** 

Agar host me 100GB free hai → volume theoretically 100GB tak use kar sakta hai. 

Create a named volume: 

docker volume create myvolume 

Check volumes: 

docker volume ls 

Output: 

DRIVER    VOLUME NAME   
local     myvolume 

Inspect it: 

docker volume inspect myvolume 

Example: 

\[   
    {   
        "Name": "myvolume",   
        "Driver": "local",   
        "Mountpoint": "/var/lib/docker/volumes/myvolume/\_data"   
    }   
\] 

**Named Volumes** 

A **named volume** has an explicit name. 

Example: 

docker volume create app-data 

Then: 

docker run -v app-data:/app/data nginx        # Reusable, manageable, production-ready 

docker run -d \\   
  --name app \\   
  -v app-data:/data \\   
  nginx 

Here: 

Volume Name: app-data   
Container Path: /data 

Named volumes are generally preferred because they are easy to identify and manage. 

  

**Anonymous Volumes** 

An **anonymous volume** does not have a user-defined name. 

For example: 

docker run -v /app/data nginx          # Docker auto-generates name 

docker run -d \\   
  --name nginx \\   
  -v /usr/share/nginx/html \\   
  nginx 

Docker creates a volume with an automatically generated name. 

You can see it with: 

docker volume ls 

Anonymous volumes are useful in some scenarios, but named volumes are usually easier to manage. 

**Mounting a Volume into a Container** 

You can attach a volume when creating a container. 

**Using -v / --volume** 

docker run -d -v myvolume:/app/data nginx   # Named Volume 

docker run -d --name nginx -v /usr/share/nginx/html nginx    # Anonymous Volume 

docker run -d \\   
  --name nginx \\   
  -v myvolume:/usr/share/nginx/html \\   
  nginx 

Here: 

myvolume   
    ↓   
/usr/share/nginx/html 

The Docker volume is mounted inside the container at: 

/usr/share/nginx/html 

  

**Using --mount** 

\# modern and recommended syntax  

**1\. Explicit Volume Syntax** 

Docker also provides the more explicit \--mount syntax. 

docker run -d --name mycontainer  --mount type=volume, source=myvolume, target=/app/data  nginx 

docker run -d \\   
  --name mycontainer \\   
  --mount type=volume,source=myvolume,target=/app/data \\   
  nginx 

Where: 

*   type=volume → Specifies that the storage type is a Docker volume  
*   source=myvolume → Name of the Docker volume  
*   target=/app/data → Mount point inside the container  

**2\. Shorter --mount Syntax** 

For volumes, type=volume can be omitted: 

docker run -d \\   
  --name nginx \\   
  --mount source=myvolume,target=/usr/share/nginx/html \\   
  nginx 

**\-v vs** **\--mount** 

| -v | --mount |
| --- | --- |
| Short syntax | Explicit syntax |
| Easier to type | More verbose |
| Common in simple commands | Recommended when clarity is important |
| Can be less obvious for complex configurations | Clearly defines mount type/source/target |

  

**Sharing a Volume Between Containers** 

One of the important advantages of volumes is that multiple containers can use the same volume. 

Example: 

docker volume create shared-data 

Container 1: 

docker run -d \\   
  --name app1 \\   
  -v shared-data:/data \\   
  nginx 

Container 2: 

docker run -d \\   
  --name app2 \\   
  -v shared-data:/data \\   
  nginx 

Architecture: 

             ┌── Container 1   
             │   
shared-data ─┤   
             │   
             └── Container 2 

Both containers can access the same volume. 

  

**Read-Only Volumes** 

You can mount a volume as **read-only**. 

Using \-v: 

docker run -d \\   
  --name app \\   
  -v myvolume:/data:ro \\   
  nginx 

Using \--mount: 

docker run -d \\   
  --name app \\   
  --mount source=myvolume,target=/data,readonly \\   
  nginx 

Now the container can read the data but cannot modify it. 

Volume   
   ↓   
Container   
   ↓   
Read Only 

**Use Cases** 

*   Configuration 
*   Static files 
*   Shared application data 
*   Security-sensitive workloads 

  

**Volume Lifecycle-** 

A volume's contents exist outside the lifecycle of a given container. When a container is destroyed, the writable layer is destroyed with it. Using a volume ensures that the data is persisted even if the container using it is removed. 

| Action | Data Status |
| --- | --- |
| docker stop | Safe |
| docker rm | Safe |
| docker volume rm | Deleted |
| docker system prune | Can delete unused volumes |

Important: 

Deleting container does NOT delete volume automatically. 

  

**Removing a Volume** 

Remove a specific volume: 

docker volume rm myvolume 

docker volume rm mydata 

Be careful: deleting a volume can permanently delete the data stored in it. 

  

**Removing Unused Volumes** 

Docker provides: 

docker volume prune 

This removes **unused volumes**. 

Before running it in production, carefully verify which volumes are unused. 

  

**Volume Backup** 

A Docker volume can be backed up using a temporary container. 

Example: 

docker run --rm \\   
  -v mydata:/data \\   
  -v $(pwd):/backup \\   
  ubuntu \\   
  tar czf /backup/mydata.tar.gz /data 

Conceptually: 

Docker Volume   
     ↓   
Temporary Container   
     ↓   
tar.gz   
     ↓   
Host Backup Directory 

  

**Volume Restore** 

You can restore the backup into a volume. 

Example: 

docker run --rm \\   
  -v mydata:/data \\   
  -v $(pwd):/backup \\   
  ubuntu \\   
  tar xzf /backup/mydata.tar.gz -C / 

The exact restore command should be adapted to the backup archive's directory structure. 

  

**Docker Volume vs Bind Mount** 

This is a **very common interview question**. 

| Feature | Volume | Bind Mount |
| --- | --- | --- |
| Managed by Docker | ✅ | ❌ |
| Host path specified by user | ❌ | ✅ |
| Persistent | ✅ | ✅ |
| Easy Docker management | ✅ | ⚠️ |
| Development | Possible | ✅ Common |
| Production application data | ✅ Preferred | Possible |
| Docker CLI management | ✅ | Limited |
| Host filesystem dependency | Lower | Higher |
|  |  |  |

The difference is: 

Volume: 

Docker → manages storage  

Bind Mount: 

User → specifies host filesystem path 

**Important Volume Commands** 

**List volumes** 

docker volume ls 

**Create volume** 

docker volume create mydata 

**Inspect volume** 

docker volume inspect mydata 

**Remove volume** 

docker volume rm mydata 

**Remove unused volumes** 

docker volume prune 

**Check container mounts** 

docker inspect <container-name>

### Docker Bind Mounts 
**Docker Bind Mounts** 

A **bind mount** allows you to mount a **specific file or directory from the Docker host directly into a container**. 

Unlike a Docker volume, **Docker does not manage the storage location**. You explicitly decide which host path will be mounted. 

**Basic Concept** 

            Docker Host   
                    │   
                    │  /home/amit/myapp   
                   ↓   
┌───────────────────┐   
│     Container                   │   
│                                          │   
│        /app                         │   
└───────────────────┘ 

The host directory /home/amit/myapp becomes available inside the container as /app. 

**How to Create a Docker Bind Mount** 

A bind mount maps a **specific directory/file on the host** to a **directory/file inside the container**. 

**Create a Host Directory** 

mkdir -p /home/amit/myapp 

Add some test data: 

echo "Hello from Host" > /home/amit/myapp/index.html 

**Using** **\--mount** 

The modern and recommended syntax is \--mount: 

docker run -d \\   
  --name mycontainer \\   
  --mount type=bind, source=/home/amit/myapp, target=/app \\   
  nginx 

**Meaning** 

type=bind   
    ↓   
Use a bind mount  

source=/home/amit/myapp   
    ↓   
Directory on Docker host  

target=/app   
    ↓   
Directory inside container 

Check the mount: 

docker inspect nginx 

Look for: 

"Type": "bind",   
"Source": "/home/amit/myapp",   
"Destination": "/usr/share/nginx/html" 

curl [http://localhost](http://localhost/) 

You should get: 

Hello from Host 

If you change the host file: 

echo "Updated from Host" > /home/amit/myapp/index.html 

the container will immediately see the change. 

  

**Using -v Syntax** 

You can also use the short \-v syntax: 

docker run -v /host/path:/app/data myimage 

docker run -d \\   
  --name nginx \\   
  -v /home/amit/myapp:/usr/share/nginx/html \\   
  nginx 

The format is: 

\-v <host-path>:<container-path> 

Example: 

\-v /home/amit/myapp:/usr/share/nginx/html 

means: 

Host:      /home/amit/myapp   
              ↓   
Container: /usr/share/nginx/html 

**\-v vs** **\--mount** 

| -v | --mount |
| --- | --- |
| Short syntax | Explicit syntax |
| Concise | More readable |
| Common in quick commands | Recommended for clarity |
| -v host:container | --mount type=bind,source=...,target=... |

**Read-Only Bind Mount** 

If the container should **only read** the files, You can make the mount **read-only**. Using \--mount or -v: 

docker run -d \\   
  --name nginx \\   
  --mount type=bind,source=/home/amit/myapp,target=/usr/share/nginx/html,readonly \\   
  nginx 

docker run -d  --name nginx -v /home/amit/myapp:/usr/share/nginx/html:ro nginx 

docker run -d  --name nginx --mount type=bind,source=/home/amit/config,target=/etc/config,readonly  nginx 

The container can: 

Read     ✅   
Write    ❌ 

This is useful for configuration files. 

For example: 

Host   
/home/amit/config/app.conf   
        ↓   
Container   
/etc/config/app.conf   
        ↓   
Read-only 

**Bind Mount Is Not a Docker Volume** 

This is an important interview concept. 

**Docker Volume** 

Container   
    ↓   
Docker Volume   
    ↓   
Docker-managed location 

Example: 

docker volume create appdata 

Docker decides where the volume is stored. 

**Bind Mount** 

Container   
    ↓   
Bind Mount   
    ↓   
Specific Host Directory 

Example: 

\--mount type=bind,source=/home/amit/app,target=/app 

**You control the host path.** 

  

**Bind Mounting a Single File** 

You don't have to mount an entire directory. You can mount a specific file. 

docker run -d \\   
  --name nginx \\   
  --mount type=bind,source=/home/amit/nginx.conf,target=/etc/nginx/nginx.conf,readonly \\   
  nginx 

Conceptually: 

Host   
nginx.conf   
   ↓   
Container   
/etc/nginx/nginx.conf 

This is commonly useful for: 

*   Configuration files 
*   Certificates 
*   Application settings 
*   Custom configuration 

  

**Development Use Case** 

Bind mounts are extremely common during development. 

Suppose you are developing a Node.js application: 

Host   
myapp/ ├── package.json   
├── src/   
└── index.js 

Run: 

docker run -it \\   
  --mount type=bind,source=$(pwd),target=/app \\   
  node:22 

Now: 

Your local code   
      ↓   
    /app   
      ↓   
Container 

When you modify code on your laptop, the container can see the changes without rebuilding the image. 

This is one of the biggest advantages of bind mounts for **local development**. 

  

**Bind Mount and Docker Image** 

Suppose your Docker image contains: 

/app ├── index.js   
├── package.json   
└── node\_modules/ 

You then mount: 

\--mount type=bind,source=/home/amit/app,target=/app 

The host directory is mounted over /app. 

Therefore, the original /app contents from the image are **hidden while the mount is active**. 

Before mount:  

Container /app ├── index.js   
├── package.json   
└── node\_modules/   
 

After bind mount:  

Host /home/amit/app ├── index.js   
└── package.json   
 

↓  

Container /app ├── index.js   
└── package.json 

The image's original /app content is not deleted; it is simply **obscured by the mount**. 

  

**Bind Mount Permissions** 

One important issue is **file permissions**. 

The container process may run as a different user than your host user. 

Example: 

Host file:  

\-rw------- amit amit app.conf 

But the container process may run as: 

user: nginx 

The container may then get: 

Permission denied 

Typical troubleshooting: 

ls -l /home/amit/app 

Inside the container: 

docker exec -it mycontainer sh 

Then: 

ls -l /app 

Check: 

*   UID 
*   GID 
*   File permissions 
*   Container user 
*   SELinux/AppArmor restrictions where applicable 

  

**Bind Mount on Docker Desktop** 

On Docker Desktop for **macOS/Windows**, containers run inside a Linux VM. 

Therefore, Docker Desktop needs access to host directories that you want to mount. 

Conceptually: 

macOS / Windows   
      ↓   
Docker Desktop VM   
      ↓   
Container 

For example: 

\--mount type=bind,source=/Users/amit/project,target=/app 

Docker Desktop handles the host-to-VM sharing. 

  

**Important Security Consideration** 

Bind mounts can expose sensitive host files to containers. 

For example, avoid unnecessarily doing: 

\-v /:/host 

because this potentially exposes the entire host filesystem to the container. 

A malicious or compromised container could potentially access sensitive host data depending on permissions. 

**Best Practice** 

Mount only what the application actually needs: 

Good:  

/home/amit/app/config   
        ↓   
/app/config 

Instead of: 

Risky:  

/   
↓   
/host 

Also prefer **read-only mounts** when the container does not need write access: 

\--mount type=bind,source=/home/amit/config,target=/app/config,readonly 

  

**Bind Mount vs Volume** 

| Feature | Bind Mount | Docker Volume |
| --- | --- | --- |
| Storage location | User-defined host path | Docker-managed |
| Docker manages data | ❌ | ✅ |
| Persistent | ✅ | ✅ |
| Development | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| Production application data | ⭐⭐ | ⭐⭐⭐⭐⭐ |
| Easy portability | Lower | Higher |
| Host filesystem dependency | High | Lower |
| Permissions management | More important | Generally easier |
| Can mount individual files | ✅ | Possible, but different semantics |
| External storage drivers | Not directly | ✅ Volume drivers |

  

**When Should You Use Bind Mounts?** 

**Best use cases** 

**1\. Development** 

Local source code   
      ↓   
Container 

**2\. Configuration** 

Host config   
      ↓   
Container config 

**3\. Certificates** 

Host certificate   
      ↓   
Container 

**4\. Logs/files that must exist at a specific host location** 

Host directory   
      ↓   
Container 

**5\. Sharing host data with a container** 

  

**When Should You Prefer Volumes?** 

For production persistent application data, Docker volumes are generally preferred. 

Example: 

Database   
   ↓   
Docker Volume   
   ↓   
Persistent Storage 

For example: 

docker run -d \\   
  --name mysql \\   
  --mount type=volume,source=mysql-data,target=/var/lib/mysql \\   
  mysql 

Instead of directly binding: 

/home/amit/mysql:/var/lib/mysql 

Volumes provide better abstraction because Docker manages the storage lifecycle. 

  

**Interview Answer** 

**A bind mount is a Docker storage mechanism that maps a specific file or directory from the Docker host directly into a container. Unlike Docker volumes, the host controls the storage location. Bind mounts are commonly used for local development, configuration files, certificates, and sharing host data with containers. The recommended syntax is** **\--mount type=bind,source=<host-path>,target=<container-path>****. For production persistent application data, Docker volumes are generally preferred because they are Docker-managed and provide better storage abstraction.**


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



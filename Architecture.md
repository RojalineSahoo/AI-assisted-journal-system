# System Architecture

## Overview

The AI-Assisted Journal System is designed as a simple full-stack architecture with separation between frontend, backend, database, and AI inference components.

Architecture layers:

```
React Frontend
        ↓
Express REST API
        ↓
MongoDB Database
        ↓
Transformer-based Emotion Analysis
```

---

# Scaling to 100k Users

To scale the system for large usage, the following improvements can be implemented:

### Horizontal Scaling

The backend API can run multiple instances behind a load balancer.

Example infrastructure:

```
Load Balancer
     ↓
API Server 1
API Server 2
API Server 3
```

### Database Scaling

MongoDB can be deployed as a cluster with:

* Replica sets for availability
* Sharding for horizontal scaling

### Async Processing

Emotion analysis can be moved to a background worker queue using systems like:

* Redis Queue
* RabbitMQ
* Kafka

This prevents blocking API requests.

---

# Reducing LLM Cost

If cloud LLM APIs were used, cost could be reduced by:

### Smaller Models

Use lightweight models such as:

* DistilBERT
* MiniLM

### Batch Processing

Analyze multiple journal entries together to reduce API calls.

### Conditional Analysis

Only analyze new journal entries instead of reprocessing all entries.

### Local Inference

Running open-source models locally avoids API costs entirely.

---

# Caching Repeated Analysis

Journal entries with identical text can reuse cached analysis results.

Example strategy:

```
hash(text) → cache key
```

Cache storage:

* Redis
* In-memory cache

Flow:

```
User submits text
       ↓
Check cache
       ↓
If cached → return result
Else → run AI model and cache result
```

This significantly reduces compute usage.

---

# Protecting Sensitive Journal Data

Journal entries may contain personal reflections, so data protection is important.

Recommended protections include:

### Encryption

Encrypt sensitive data at rest and enforce HTTPS for communication.

### Authentication

Introduce user authentication and authorization to prevent unauthorized access.

### Data Minimization

Store only necessary information required for insights.

### Access Controls

Restrict database access using role-based permissions.

### Logging and Monitoring

Monitor system activity to detect unauthorized access.

---

# Future Architecture Improvements

Possible improvements include:

* Microservices architecture
* Dedicated AI inference service
* Containerized deployment using Docker
* Cloud deployment with Kubernetes
* Real-time analytics dashboards

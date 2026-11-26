# 6. How we scale the database as users increase

Plan for growth without buying expensive infrastructure on day one. These phases are planning thresholds, not technical limits. A well-optimized PostgreSQL database can carry substantial traffic. Actual scaling depends on concurrent users, booking volume, query complexity, and workload.

Start with a modular monolith. Split services only when there is a measured reason.

## Phase 1 — MVP (0–1,000 users)

- One PostgreSQL database
- PostGIS extension
- One backend application
- Cloud object storage for photos and documents
- Authentication service
- Database backups
- Basic monitoring
- Database indexes

## Phase 2 — Growth (1,000–50,000 users)

- Redis for caching
- Background job processing
- Queue-based notifications
- Database connection pooling
- CDN for images
- Search optimization
- Read replicas when read traffic needs them
- Rate limiting and abuse prevention

```mermaid
flowchart LR
  Apps["Web and mobile apps"] --> API["API backend"]
  API --> Redis["Redis<br/>cache and temporary data"]
  API --> Queue["Job queue<br/>notifications and tasks"]
  API --> DB["PostgreSQL + PostGIS<br/>source of truth"]
  API --> Storage["Object storage<br/>photos and documents"]
  DB --> Replica["Read replica"]
```

## Phase 3 — Large-scale platform (50,000–1 million+ users)

Evaluate:

- Multiple backend instances behind a load balancer
- Database read replicas
- Partitioning large booking and transaction tables
- Dedicated search if PostgreSQL search is no longer enough
- Separate notification and payment workers
- Database failover and disaster recovery
- Automated scaling and monitoring
- Regional infrastructure where needed

-- Run after schema.sql:
-- @db/seed.sql

MERGE INTO readit_topics target
USING (
  SELECT 'system-design' topic_id, 'System Design' title,
    'Core concepts and common interview prompts for designing scalable and reliable software systems.' description,
    'active' status
  FROM dual
) source
ON (target.topic_id = source.topic_id)
WHEN MATCHED THEN UPDATE SET
  target.title = source.title,
  target.description = source.description,
  target.status = source.status
WHEN NOT MATCHED THEN INSERT (topic_id, title, description, status)
  VALUES (source.topic_id, source.title, source.description, source.status);

MERGE INTO readit_topics target
USING (
  SELECT 'dsa-leetcode' topic_id, 'DSA + LeetCode' title,
    'Planned track for algorithm practice.' description,
    'planned' status
  FROM dual
) source
ON (target.topic_id = source.topic_id)
WHEN MATCHED THEN UPDATE SET
  target.title = source.title,
  target.description = source.description,
  target.status = source.status
WHEN NOT MATCHED THEN INSERT (topic_id, title, description, status)
  VALUES (source.topic_id, source.title, source.description, source.status);

MERGE INTO readit_topics target
USING (
  SELECT 'databases' topic_id, 'Databases' title,
    'Planned track for relational modeling, indexes, transactions, and query design.' description,
    'planned' status
  FROM dual
) source
ON (target.topic_id = source.topic_id)
WHEN MATCHED THEN UPDATE SET
  target.title = source.title,
  target.description = source.description,
  target.status = source.status
WHEN NOT MATCHED THEN INSERT (topic_id, title, description, status)
  VALUES (source.topic_id, source.title, source.description, source.status);

MERGE INTO readit_lessons target
USING (
  SELECT 'interview-framework' lesson_id, 'Interview Framework' title, 'Reusable flow for answering system design prompts from requirements to tradeoffs.' summary, 1 sort_order, 8 duration_minutes FROM dual UNION ALL
  SELECT 'architecture-styles', 'Architecture Styles', 'Monoliths, modular monoliths, microservices, and event-driven architecture tradeoffs.', 2, 9 FROM dual UNION ALL
  SELECT 'requirements-capacity', 'Requirements and Capacity', 'Estimate users, request rate, storage, bandwidth, and latency targets.', 3, 10 FROM dual UNION ALL
  SELECT 'performance-metrics', 'Performance Metrics', 'Latency, throughput, availability, durability, scalability, and maintainability targets.', 4, 8 FROM dual UNION ALL
  SELECT 'networking-basics', 'Networking Basics', 'DNS, HTTP, TLS, TCP, UDP, proxies, and request flow foundations.', 5, 8 FROM dual UNION ALL
  SELECT 'distributed-time-ordering', 'Time, Ordering, and Coordination', 'Distributed clocks, event ordering, coordination, locks, leases, and leader election.', 6, 10 FROM dual UNION ALL
  SELECT 'api-design', 'API Design', 'REST, GraphQL, and gRPC contract choices for clients and services.', 7, 10 FROM dual UNION ALL
  SELECT 'api-gateway-proxies', 'API Gateway and Proxies', 'Route requests and handle cross-cutting edge concerns without hiding business logic.', 8, 8 FROM dual UNION ALL
  SELECT 'data-modeling', 'Data Modeling', 'Entities, relationships, constraints, indexes, ownership, and data evolution.', 9, 11 FROM dual UNION ALL
  SELECT 'sql-nosql-choice', 'SQL vs NoSQL', 'Choose storage from access patterns, consistency needs, query shape, and operations.', 10, 9 FROM dual UNION ALL
  SELECT 'cap-pacelc-consistency', 'CAP, PACELC, and Consistency Models', 'Strong, eventual, read-your-writes, monotonic, and causal consistency tradeoffs.', 11, 11 FROM dual UNION ALL
  SELECT 'indexes-querying', 'Indexes and Querying', 'Use indexes to speed reads while understanding write and storage costs.', 12, 8 FROM dual UNION ALL
  SELECT 'transactions-consistency', 'Transactions and Consistency', 'ACID, isolation, concurrency, and eventual consistency tradeoffs.', 13, 10 FROM dual UNION ALL
  SELECT 'caching', 'Caching', 'Browser, CDN, application, Redis, and cache invalidation strategies.', 14, 12 FROM dual UNION ALL
  SELECT 'cdn-static-assets', 'CDN and Static Assets', 'Edge delivery for static and cacheable public content.', 15, 7 FROM dual UNION ALL
  SELECT 'load-balancing', 'Load Balancing', 'Distribute requests across healthy servers for throughput and availability.', 16, 9 FROM dual UNION ALL
  SELECT 'rate-limiting', 'Rate Limiting and Throttling', 'Protect APIs from abuse, spikes, scraping, and expensive repeated work.', 17, 8 FROM dual UNION ALL
  SELECT 'auth-security', 'Authentication and Security', 'Authentication, authorization, password hashing, tokens, and common threats.', 18, 12 FROM dual UNION ALL
  SELECT 'encryption-privacy', 'Encryption and Privacy', 'TLS, encryption at rest, secrets, retention, deletion, and sensitive data minimization.', 19, 8 FROM dual UNION ALL
  SELECT 'file-object-storage', 'File and Object Storage', 'Store blobs in object storage and metadata in the database.', 20, 8 FROM dual UNION ALL
  SELECT 'queues-events', 'Queues and Events', 'Decouple user requests from background work, retries, and fan-out.', 21, 10 FROM dual UNION ALL
  SELECT 'pubsub-streaming', 'Pub/Sub and Streaming', 'Move event streams from producers to many consumers with replay and ordering choices.', 22, 9 FROM dual UNION ALL
  SELECT 'search-systems', 'Search Systems', 'Index documents separately for fast keyword search, ranking, and filtering.', 23, 9 FROM dual UNION ALL
  SELECT 'recommendations-feed', 'Feeds and Recommendations', 'Candidate generation, ranking, feed fan-out, freshness, and personalization.', 24, 10 FROM dual UNION ALL
  SELECT 'notifications', 'Notifications', 'Email, push, SMS, in-app messages, preferences, retries, and deduplication.', 25, 8 FROM dual UNION ALL
  SELECT 'realtime-collaboration', 'Real-Time Collaboration', 'WebSockets, polling, presence, shared editing, and conflict handling.', 26, 10 FROM dual UNION ALL
  SELECT 'replication', 'Replication', 'Copy data for availability, durability, read scale, and failover.', 27, 9 FROM dual UNION ALL
  SELECT 'partitioning-sharding', 'Partitioning and Sharding', 'Split data by stable keys when one database is not enough.', 28, 12 FROM dual UNION ALL
  SELECT 'multi-region', 'Multi-Region Design', 'Global latency, disaster recovery, routing, data ownership, and consistency.', 29, 10 FROM dual UNION ALL
  SELECT 'resilience-patterns', 'Resilience Patterns', 'Timeouts, retries, circuit breakers, bulkheads, and graceful degradation.', 30, 9 FROM dual UNION ALL
  SELECT 'observability', 'Observability', 'Metrics, logs, traces, dashboards, alerts, and production health.', 31, 10 FROM dual UNION ALL
  SELECT 'logging-analytics', 'Logging and Analytics', 'Structured logs and analytics events for debugging and product insight.', 32, 8 FROM dual UNION ALL
  SELECT 'payments-billing', 'Payments and Billing', 'Idempotent payment attempts, provider webhooks, subscriptions, and entitlements.', 33, 8 FROM dual UNION ALL
  SELECT 'url-shortener', 'Design: URL Shortener', 'ID generation, redirects, caching, analytics, expiration, and abuse handling.', 34, 9 FROM dual UNION ALL
  SELECT 'chat-system', 'Design: Chat System', 'Real-time delivery, persistence, ordering, presence, and offline sync.', 35, 11 FROM dual UNION ALL
  SELECT 'news-feed', 'Design: News Feed', 'Fan-out strategy, ranking, caching, pagination, and read-heavy scale.', 36, 11 FROM dual UNION ALL
  SELECT 'video-platform', 'Design: Video Platform', 'Upload, transcoding, object storage, CDN playback, metadata, and analytics.', 37, 12 FROM dual UNION ALL
  SELECT 'ride-hailing', 'Design: Ride Hailing', 'Location updates, geospatial lookup, matching, real-time status, and trip consistency.', 38, 12 FROM dual UNION ALL
  SELECT 'ticket-booking', 'Design: Ticket Booking', 'Seat inventory, reservations, payment confirmation, queues, and oversell prevention.', 39, 11 FROM dual UNION ALL
  SELECT 'readit-case-study', 'Case Study: ReadIt', 'Apply frontend, API, auth, Oracle data, caching, analytics, and scaling choices.', 40, 15 FROM dual
) source
ON (target.lesson_id = source.lesson_id)
WHEN MATCHED THEN UPDATE SET
  target.topic_id = 'system-design',
  target.title = source.title,
  target.summary = source.summary,
  target.sort_order = source.sort_order,
  target.duration_minutes = source.duration_minutes
WHEN NOT MATCHED THEN INSERT
  (lesson_id, topic_id, title, summary, sort_order, duration_minutes)
  VALUES
  (source.lesson_id, 'system-design', source.title, source.summary, source.sort_order, source.duration_minutes);

COMMIT;

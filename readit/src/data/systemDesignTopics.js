export const learningTracks = [
  {
    id: 'system-design',
    label: 'System Design',
    level: 'Interview ready',
    description:
      'A compact path through the concepts and design prompts most commonly used in system design interviews.',
    status: 'active',
  },
  {
    id: 'dsa-leetcode',
    label: 'DSA + LeetCode',
    level: 'Planned',
    description:
      'A future track for algorithm patterns, problem sets, and revision progress.',
    status: 'planned',
  },
  {
    id: 'databases',
    label: 'Databases',
    level: 'Planned',
    description:
      'A future track for relational modeling, query planning, indexes, and transactions.',
    status: 'planned',
  },
];

export const systemDesignLessons = [
  {
    id: 'interview-framework',
    title: 'Interview Framework',
    duration: '8 min',
    focus: 'Approach',
    summary:
      'A system design answer should move from requirements to scale, APIs, data model, architecture, bottlenecks, and tradeoffs.',
    notes: [
      'Clarify users, core actions, inputs, outputs, and what is explicitly out of scope.',
      'Separate functional requirements from non-functional goals such as latency, availability, durability, privacy, and cost.',
      'Drive the conversation with tradeoffs. Name the simple version first, then evolve it only where scale demands it.',
    ],
    checkpoint:
      'Create a 7-step outline you can reuse for any design prompt.',
  },
  {
    id: 'architecture-styles',
    title: 'Architecture Styles',
    duration: '9 min',
    focus: 'Structure',
    summary:
      'Architecture choices such as monoliths, modular monoliths, microservices, and event-driven systems shape deployment, ownership, and complexity.',
    notes: [
      'A monolith is simple to build and operate early, but can become hard to change as teams and code paths grow.',
      'Microservices improve independent deployment and ownership, but add networking, observability, data consistency, and operational overhead.',
      'A modular monolith is often a strong starting point because it keeps deployment simple while preserving boundaries.',
    ],
    checkpoint:
      'Choose an initial architecture style for ReadIt and name when you would split a service out.',
  },
  {
    id: 'requirements-capacity',
    title: 'Requirements and Capacity',
    duration: '10 min',
    focus: 'Sizing',
    summary:
      'Capacity estimation turns vague product goals into request rate, storage, bandwidth, and latency targets.',
    notes: [
      'Estimate daily active users, peak requests per second, read/write ratio, object size, and retention period.',
      'Use order-of-magnitude math. Interviewers want judgment, not fake precision.',
      'Let the estimate decide whether one database is enough or whether caches, queues, replicas, partitions, or object storage are needed.',
    ],
    checkpoint:
      'Estimate storage for 10 million users if each saves 500 progress rows at 200 bytes per row.',
  },
  {
    id: 'performance-metrics',
    title: 'Performance Metrics',
    duration: '8 min',
    focus: 'Non-functional goals',
    summary:
      'Latency, throughput, availability, reliability, durability, scalability, and maintainability turn vague quality goals into measurable targets.',
    notes: [
      'Latency is time per request; throughput is work completed per unit of time.',
      'Availability measures whether the system can serve requests, while durability measures whether stored data survives failures.',
      'Use SLOs and explicit targets so architecture choices can be evaluated against user impact.',
    ],
    checkpoint:
      'Set latency, availability, and durability targets for ReadIt login and progress updates.',
  },
  {
    id: 'networking-basics',
    title: 'Networking Basics',
    duration: '8 min',
    focus: 'Foundation',
    summary:
      'Most web systems depend on DNS, HTTP, TLS, TCP/UDP, proxies, and load balancers before application code is reached.',
    notes: [
      'DNS maps a user-facing name to one or more network endpoints, often through geo or latency-based routing.',
      'TLS protects data in transit; terminate it at an edge proxy or load balancer when the architecture supports it.',
      'HTTP APIs are request/response oriented, while WebSockets and server-sent events support long-lived updates.',
    ],
    checkpoint:
      'Trace what happens from typing readit.com to receiving the first lesson payload.',
  },
  {
    id: 'distributed-time-ordering',
    title: 'Time, Ordering, and Coordination',
    duration: '10 min',
    focus: 'Distributed systems',
    summary:
      'Distributed systems do not share one perfect clock, so event ordering, coordination, locks, and leader election require explicit design.',
    notes: [
      'Wall-clock time can drift between machines, so systems often use logical ordering or sequence numbers for correctness.',
      'Coordination tools help choose leaders, manage membership, and protect shared resources.',
      'Locks and leases must handle crashes and timeouts carefully or they can block progress.',
    ],
    checkpoint:
      'Explain how ReadIt should order two progress updates sent close together from different devices.',
  },
  {
    id: 'api-design',
    title: 'API Design',
    duration: '10 min',
    focus: 'Interfaces',
    summary:
      'APIs define the contract between clients and services. Good contracts are stable, explicit, secure, and easy to evolve.',
    notes: [
      'REST fits resource-oriented APIs and benefits from HTTP semantics such as status codes and caching.',
      'GraphQL fits screens that need flexible nested data, but requires query limits and authorization discipline.',
      'gRPC fits internal service-to-service calls where typed contracts, speed, and streaming matter.',
    ],
    checkpoint:
      'Design endpoints or a GraphQL query for profile plus lesson progress.',
  },
  {
    id: 'api-gateway-proxies',
    title: 'API Gateway and Proxies',
    duration: '8 min',
    focus: 'Edge routing',
    summary:
      'API gateways and proxies sit between clients and services to route requests and apply cross-cutting behavior.',
    notes: [
      'A load balancer distributes traffic across similar backends; an API gateway can route by endpoint or service.',
      'Gateways often handle authentication checks, rate limits, request shaping, protocol translation, and observability.',
      'Keep gateway logic focused. Too much business behavior at the edge can make systems hard to reason about.',
    ],
    checkpoint:
      'Name three responsibilities ReadIt could put in an API gateway and one it should keep in the API service.',
  },
  {
    id: 'data-modeling',
    title: 'Data Modeling',
    duration: '11 min',
    focus: 'Persistence',
    summary:
      'A data model defines entities, relationships, constraints, indexes, and how data changes over time.',
    notes: [
      'Start with core entities and ownership: users own progress, lessons belong to topics, and content may have versions.',
      'Use constraints to protect correctness: unique usernames, foreign keys, and one progress row per user and lesson.',
      'Plan indexes around access patterns, not around every possible column.',
    ],
    checkpoint:
      'List tables, primary keys, foreign keys, and indexes for a reading tracker.',
  },
  {
    id: 'sql-nosql-choice',
    title: 'SQL vs NoSQL',
    duration: '9 min',
    focus: 'Storage choice',
    summary:
      'Choose storage based on access patterns, consistency needs, query shape, scale, and operational complexity.',
    notes: [
      'Relational databases are strong for transactions, constraints, joins, and predictable structured data.',
      'Document, key-value, wide-column, and graph stores are useful when the data shape or scale pattern fits them better.',
      'Avoid choosing NoSQL only because the system is large. Many large systems still use relational databases carefully.',
    ],
    checkpoint:
      'Explain why ReadIt progress starts well in SQL and which feature might justify another store later.',
  },
  {
    id: 'cap-pacelc-consistency',
    title: 'CAP, PACELC, and Consistency Models',
    duration: '11 min',
    focus: 'Tradeoffs',
    summary:
      'Consistency models describe what users can observe when data is replicated, partitioned, or updated concurrently.',
    notes: [
      'CAP frames the tradeoff during a network partition: choose consistency or availability while partition tolerance is unavoidable.',
      'PACELC adds the normal-case tradeoff: even when there is no partition, systems often trade latency against consistency.',
      'Common models include strong consistency, eventual consistency, read-your-writes, monotonic reads, and causal consistency.',
    ],
    checkpoint:
      'Choose a consistency model for ReadIt progress after a user marks a lesson complete.',
  },
  {
    id: 'indexes-querying',
    title: 'Indexes and Querying',
    duration: '8 min',
    focus: 'Database performance',
    summary:
      'Indexes speed reads by maintaining extra lookup structures, but they cost storage and make writes slower.',
    notes: [
      'Index columns used in filters, joins, sorting, and uniqueness checks.',
      'Composite index order matters. Put high-value equality filters before range or sort columns when useful.',
      'Use query plans and measured latency to validate index choices.',
    ],
    checkpoint:
      'Pick indexes for fetching all completed lessons for one user.',
  },
  {
    id: 'transactions-consistency',
    title: 'Transactions and Consistency',
    duration: '10 min',
    focus: 'Correctness',
    summary:
      'Transactions group operations so data moves from one valid state to another even during failures or concurrency.',
    notes: [
      'ACID properties help when operations must be atomic, consistent, isolated, and durable.',
      'Isolation levels trade correctness guarantees against concurrency and performance.',
      'Distributed systems often choose eventual consistency for availability or scale, but must explain user-visible effects.',
    ],
    checkpoint:
      'Decide whether marking a lesson complete needs a transaction and why.',
  },
  {
    id: 'caching',
    title: 'Caching',
    duration: '12 min',
    focus: 'Speed',
    summary:
      'Caches reduce latency and backend load by keeping frequently requested data closer to the caller.',
    notes: [
      'Common layers include browser cache, CDN, application memory, Redis or Memcached, and database buffer cache.',
      'Use cache-aside for many read-heavy services: check cache, fetch from source on miss, then write back to cache.',
      'Every cache needs expiration and invalidation rules because stale data can become a correctness issue.',
    ],
    checkpoint:
      'Classify ReadIt lesson content, user progress, and profile data by cacheability.',
  },
  {
    id: 'cdn-static-assets',
    title: 'CDN and Static Assets',
    duration: '7 min',
    focus: 'Edge delivery',
    summary:
      'CDNs serve static and cacheable content from edge locations to reduce latency and origin traffic.',
    notes: [
      'Good CDN candidates include JavaScript bundles, CSS, images, public lesson assets, and downloadable files.',
      'Use content-hashed filenames for long cache lifetimes while still allowing safe updates.',
      'Private user data should not be cached publicly unless responses are carefully scoped and protected.',
    ],
    checkpoint:
      'Decide which ReadIt resources should go through a CDN.',
  },
  {
    id: 'load-balancing',
    title: 'Load Balancing',
    duration: '9 min',
    focus: 'Traffic',
    summary:
      'Load balancers spread requests across healthy servers to improve throughput, availability, and deployment flexibility.',
    notes: [
      'Common strategies include round-robin, least-connections, weighted routing, and consistent hashing.',
      'Health checks keep traffic away from failed instances.',
      'Stateless services are easier to scale because any healthy instance can handle any request.',
    ],
    checkpoint:
      'Explain why session data should not live only in one API process.',
  },
  {
    id: 'rate-limiting',
    title: 'Rate Limiting and Throttling',
    duration: '8 min',
    focus: 'Protection',
    summary:
      'Rate limits protect services from abuse, accidental traffic spikes, scraping, and expensive repeated operations.',
    notes: [
      'Limit by user, IP, API key, endpoint, or a combination depending on the threat model.',
      'Token bucket and leaky bucket approaches are common for controlling bursty traffic.',
      'Return clear errors and retry information so legitimate clients can recover.',
    ],
    checkpoint:
      'Design a rate limit for login attempts and progress writes.',
  },
  {
    id: 'auth-security',
    title: 'Authentication and Security',
    duration: '12 min',
    focus: 'Trust',
    summary:
      'Authentication proves who the user is; authorization decides what that user can access or change.',
    notes: [
      'Store password hashes and salts, never plaintext passwords.',
      'Use session tokens or JWTs with expiration, revocation strategy, and secure transport.',
      'Protect against brute force, credential stuffing, injection, insecure direct object references, and accidental data exposure.',
    ],
    checkpoint:
      'List the checks needed before one user can update one progress row.',
  },
  {
    id: 'encryption-privacy',
    title: 'Encryption and Privacy',
    duration: '8 min',
    focus: 'Data protection',
    summary:
      'Secure design protects confidentiality, integrity, and availability while limiting how much sensitive data the system stores.',
    notes: [
      'Use TLS for data in transit and encryption at rest for databases, backups, and object storage where appropriate.',
      'Keep secrets out of source code and rotate credentials when exposure is suspected.',
      'Collect the minimum personal data needed and define deletion, retention, and audit behavior early.',
    ],
    checkpoint:
      'List the sensitive ReadIt data fields and how each should be protected.',
  },
  {
    id: 'file-object-storage',
    title: 'File and Object Storage',
    duration: '8 min',
    focus: 'Large data',
    summary:
      'Large blobs such as images, videos, exports, and PDFs usually belong in object storage rather than relational tables.',
    notes: [
      'Store metadata in the database and the large binary object in storage such as S3-compatible systems.',
      'Use pre-signed URLs or a controlled proxy for private downloads and uploads.',
      'Plan lifecycle rules for retention, archival, and deletion.',
    ],
    checkpoint:
      'Decide where ReadIt should store uploaded course PDFs and their metadata.',
  },
  {
    id: 'queues-events',
    title: 'Queues and Events',
    duration: '10 min',
    focus: 'Async work',
    summary:
      'Queues decouple user-facing requests from slow, retryable, or fan-out background work.',
    notes: [
      'Use queues for emails, analytics, imports, notifications, media processing, and retries.',
      'At-least-once delivery means consumers should be idempotent.',
      'Events let multiple consumers react to one action without coupling them directly to the request path.',
    ],
    checkpoint:
      'Define an event emitted when a lesson is completed and two consumers for it.',
  },
  {
    id: 'pubsub-streaming',
    title: 'Pub/Sub and Streaming',
    duration: '9 min',
    focus: 'Event flow',
    summary:
      'Pub/sub and streaming systems move events from producers to many consumers for real-time or near-real-time processing.',
    notes: [
      'Pub/sub is useful when many services need to react to the same event independently.',
      'Streams preserve ordered logs of events and support replay for analytics or recovery.',
      'Partition keys affect ordering, throughput, and consumer scaling.',
    ],
    checkpoint:
      'Choose a partition key for progress events and explain what ordering it preserves.',
  },
  {
    id: 'search-systems',
    title: 'Search Systems',
    duration: '9 min',
    focus: 'Retrieval',
    summary:
      'Search requires indexing documents separately from the primary database so users can find content quickly.',
    notes: [
      'A search index stores tokens, fields, ranking signals, and metadata optimized for retrieval.',
      'Updates are often asynchronous, so search can lag behind the source of truth.',
      'Ranking should consider text relevance, popularity, freshness, permissions, and personalization only when needed.',
    ],
    checkpoint:
      'Design search for lessons by title, topic, and keyword while respecting private content.',
  },
  {
    id: 'recommendations-feed',
    title: 'Feeds and Recommendations',
    duration: '10 min',
    focus: 'Personalization',
    summary:
      'Feed systems select, rank, and deliver items while balancing freshness, relevance, latency, and fairness.',
    notes: [
      'Fan-out-on-write precomputes feeds for followers; fan-out-on-read computes a feed when requested.',
      'Recommendation pipelines often include candidate generation, filtering, ranking, and logging.',
      'Keep the first design simple: deterministic rules are acceptable before machine learning is justified.',
    ],
    checkpoint:
      'Recommend the next three ReadIt lessons after a user finishes caching.',
  },
  {
    id: 'notifications',
    title: 'Notifications',
    duration: '8 min',
    focus: 'Messaging',
    summary:
      'Notification systems deliver email, push, SMS, or in-app messages while managing preferences and retries.',
    notes: [
      'Separate message creation from delivery so user requests do not wait on external providers.',
      'Store preferences, unsubscribe state, templates, and delivery attempts.',
      'Use deduplication and rate limits to avoid spamming users.',
    ],
    checkpoint:
      'Design a reminder when a user has not read for seven days.',
  },
  {
    id: 'realtime-collaboration',
    title: 'Real-Time Collaboration',
    duration: '10 min',
    focus: 'Live updates',
    summary:
      'Real-time systems keep clients updated through WebSockets, server-sent events, polling, or push channels.',
    notes: [
      'WebSockets fit two-way low-latency updates such as collaborative editing or presence.',
      'Polling is simpler and often acceptable when freshness requirements are relaxed.',
      'Shared editing needs conflict handling through locks, operational transforms, CRDTs, or simpler domain-specific rules.',
    ],
    checkpoint:
      'Choose a real-time approach for showing whether a teammate is reading the same lesson.',
  },
  {
    id: 'replication',
    title: 'Replication',
    duration: '9 min',
    focus: 'Availability',
    summary:
      'Replication copies data across nodes to improve availability, durability, and read scalability.',
    notes: [
      'Primary-replica setups route writes to the primary and reads to replicas when staleness is acceptable.',
      'Replication lag can show users stale data, so route critical reads to the source of truth when needed.',
      'Failover should be planned and tested, not assumed.',
    ],
    checkpoint:
      'Decide which ReadIt reads can safely use a read replica.',
  },
  {
    id: 'partitioning-sharding',
    title: 'Partitioning and Sharding',
    duration: '12 min',
    focus: 'Scale',
    summary:
      'Partitioning splits data into pieces. Sharding distributes those pieces across machines when one database is no longer enough.',
    notes: [
      'Common partition keys include user_id, tenant_id, region, time, or content_id depending on access patterns.',
      'A good shard key spreads load while keeping common queries local.',
      'Sharding adds complexity for joins, transactions, rebalancing, backups, and operational debugging.',
    ],
    checkpoint:
      'Choose a shard key for user progress and explain one drawback.',
  },
  {
    id: 'multi-region',
    title: 'Multi-Region Design',
    duration: '10 min',
    focus: 'Global systems',
    summary:
      'Multi-region systems reduce latency and improve disaster recovery, but they complicate consistency, routing, and operations.',
    notes: [
      'Active-passive is simpler for disaster recovery; active-active can lower latency but makes conflict handling harder.',
      'Keep users near their data when latency or data residency matters.',
      'Global writes require explicit decisions about ownership, conflict resolution, and acceptable staleness.',
    ],
    checkpoint:
      'Design how ReadIt could serve users in India and the US with low latency.',
  },
  {
    id: 'resilience-patterns',
    title: 'Resilience Patterns',
    duration: '9 min',
    focus: 'Failure handling',
    summary:
      'Resilient systems expect dependency failures and limit how far those failures spread.',
    notes: [
      'Use timeouts, retries with backoff, circuit breakers, bulkheads, and graceful degradation.',
      'Retries must be bounded and idempotent, or they can make outages worse.',
      'Design fallbacks for non-critical features so core flows continue working.',
    ],
    checkpoint:
      'Pick fallbacks if the recommendation service is down but lesson reading still works.',
  },
  {
    id: 'observability',
    title: 'Observability',
    duration: '10 min',
    focus: 'Operations',
    summary:
      'Observability helps teams understand production behavior through logs, metrics, traces, dashboards, and alerts.',
    notes: [
      'Track latency, traffic, errors, saturation, database health, queue lag, and business-level success rates.',
      'Distributed tracing connects one user request across multiple services.',
      'Alerts should map to user impact or actionable infrastructure failures.',
    ],
    checkpoint:
      'Choose five metrics for a ReadIt production dashboard.',
  },
  {
    id: 'logging-analytics',
    title: 'Logging and Analytics',
    duration: '8 min',
    focus: 'Insight',
    summary:
      'Logs support debugging, while analytics events support product insight and learning behavior analysis.',
    notes: [
      'Do not log passwords, tokens, or sensitive personal data.',
      'Use structured logs with request IDs, user IDs where appropriate, endpoint, latency, and error details.',
      'Analytics events should be versioned so dashboards survive product changes.',
    ],
    checkpoint:
      'Define analytics events for lesson opened, lesson completed, and topic selected.',
  },
  {
    id: 'payments-billing',
    title: 'Payments and Billing',
    duration: '8 min',
    focus: 'Transactions',
    summary:
      'Payment systems require strong consistency around orders, invoices, subscriptions, entitlements, and retries.',
    notes: [
      'Use idempotency keys for payment attempts so retries do not double-charge users.',
      'Treat payment provider webhooks as eventually delivered and verify their signatures.',
      'Separate payment records from entitlement state, then update access through a clear workflow.',
    ],
    checkpoint:
      'Design premium lesson access after a successful subscription payment.',
  },
  {
    id: 'url-shortener',
    title: 'Design: URL Shortener',
    duration: '9 min',
    focus: 'Common prompt',
    summary:
      'A URL shortener tests ID generation, redirects, read-heavy scale, caching, analytics, and abuse handling.',
    notes: [
      'Core APIs: create short URL, redirect by code, delete or expire a link, and fetch analytics.',
      'Use generated codes, collision handling, durable mapping storage, and cache hot redirects.',
      'Track click analytics asynchronously so redirects stay fast.',
    ],
    checkpoint:
      'Sketch the write path and read path for shortening and redirecting URLs.',
  },
  {
    id: 'chat-system',
    title: 'Design: Chat System',
    duration: '11 min',
    focus: 'Common prompt',
    summary:
      'Chat systems test real-time delivery, message persistence, ordering, presence, fan-out, and offline sync.',
    notes: [
      'Use WebSockets for active clients and push notifications for offline users.',
      'Store messages durably and use conversation or channel IDs for partitioning.',
      'Ordering can be per conversation instead of global across the whole product.',
    ],
    checkpoint:
      'Design one-to-one chat with online delivery and offline history.',
  },
  {
    id: 'news-feed',
    title: 'Design: News Feed',
    duration: '11 min',
    focus: 'Common prompt',
    summary:
      'News feeds test fan-out strategy, ranking, caching, pagination, freshness, and high-volume reads.',
    notes: [
      'Fan-out-on-write is fast for reads but expensive for users with many followers.',
      'Fan-out-on-read is simpler for writes but can be slower for feed generation.',
      'Hybrid strategies treat celebrity or high-follower accounts differently.',
    ],
    checkpoint:
      'Choose fan-out-on-write, fan-out-on-read, or hybrid for a social feed.',
  },
  {
    id: 'video-platform',
    title: 'Design: Video Platform',
    duration: '12 min',
    focus: 'Common prompt',
    summary:
      'Video platforms test upload, transcoding, object storage, CDN delivery, metadata, recommendations, and analytics.',
    notes: [
      'Upload raw video to object storage, then process it asynchronously into multiple bitrates and formats.',
      'Serve playback through a CDN with manifests and segmented media files.',
      'Keep metadata, permissions, comments, and engagement in separate services or tables.',
    ],
    checkpoint:
      'Draw the path from video upload to playback on a mobile client.',
  },
  {
    id: 'ride-hailing',
    title: 'Design: Ride Hailing',
    duration: '12 min',
    focus: 'Common prompt',
    summary:
      'Ride-hailing systems test location updates, matching, geospatial indexing, real-time status, and consistency around trips.',
    notes: [
      'Drivers send frequent location updates; riders search nearby available drivers.',
      'Use geohashing or spatial indexes to narrow candidate drivers quickly.',
      'Trip assignment needs careful concurrency control so one driver is not assigned to two riders.',
    ],
    checkpoint:
      'Design nearby driver lookup and trip assignment for one city.',
  },
  {
    id: 'ticket-booking',
    title: 'Design: Ticket Booking',
    duration: '11 min',
    focus: 'Common prompt',
    summary:
      'Ticket booking tests inventory consistency, locks, payments, queues, and user experience during high demand.',
    notes: [
      'Use short-lived reservations or holds so users can pay without overselling seats.',
      'High-demand launches may need waiting rooms or queues to protect inventory services.',
      'Payment success should confirm the reservation; failed or expired payments should release inventory.',
    ],
    checkpoint:
      'Design seat reservation so two users cannot buy the same seat.',
  },
  {
    id: 'readit-case-study',
    title: 'Case Study: ReadIt',
    duration: '15 min',
    focus: 'Applied design',
    summary:
      'ReadIt can start as a React app, API service, auth module, Oracle database, and static content delivery, then evolve as usage grows.',
    notes: [
      'First version: React frontend, REST API, username/password auth, Oracle users/topics/lessons/progress tables, and CDN-ready static assets.',
      'Scale version: cache public lesson content, add search indexing, async analytics events, read replicas, and background notification jobs.',
      'Key risks: password security, authorization on progress writes, database backups, content versioning, and progress consistency.',
    ],
    checkpoint:
      'Draw the first production architecture for ReadIt and name the next three scaling changes.',
  },
];

export const sourceNotes = [
  'The track is organized around common system design interview coverage: requirements, APIs, data modeling, scaling, caching, reliability, security, and common design prompts.',
  'Each lesson is intentionally compact so it can work as a checklist before deeper practice or mock interviews.',
];

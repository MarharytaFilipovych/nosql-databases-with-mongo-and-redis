# Redis Notes

## What is Redis (Remote Dictionary Server)?
It’s a fast in-memory database (runs in RAM), often used for caching, messaging, analytics, etc.

## Redis use cases
* rate limiting
* full-text search: fast search engine exists inside Redis, which you can use for finding words or phrases inside documents
* web session storage (with TTL expiration)
* time series dashboard (with Redis time series data)
* leaderboards (with sorted sets)
* cache-aside (ttl-bounded)
* job queue: you can run a reliable background job queue with at-least-once delivery and visibility-timeout reclaim
* prefetch cache: preload reference data in Redis so every read is a cache hit
* pub/sub messaging: broadcast real-time events to many consumers with channel and pattern subscriptions
* streaming: process ordered event streams with consumer groups, replay, and configurable retention
* recommendation engine: serve personalized recommendations under tight latency budgets by combining vector similarity with structured filters in a single Redis call
* feature store: serve pre-computed ML features on the request path with mixed batch-and-streaming freshness using per-field TTL
* semantic cache: reuse LLM responses for semantically similar queries to cut token costs and skip multi-second model calls on near-duplicate prompts

Resources:
* https://redis.io/docs/latest/develop/use-cases/
* https://noncodersuccess.medium.com/14-redis-use-cases-every-software-engineer-should-know-with-node-js-examples-c30084087da6
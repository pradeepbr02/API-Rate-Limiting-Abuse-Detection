🚀 Features
1. Fixed Window Rate Limiting

Limits sustained API usage (e.g. N requests per minute per user)

Implemented using Redis counters with TTL

Returns HTTP 429 – Too Many Requests when the limit is exceeded

2. Sliding Window Rate Limiting

Smooths traffic across time boundaries to avoid burst issues at fixed window edges

Tracks request timestamps using Redis sorted sets

Provides fairer and more accurate request limiting compared to fixed windows

3. Spike / Burst Detection

Detects sudden request floods within very short time windows

Blocks abusive bursts even when overall rate limits are not exceeded

Protects APIs from scraping and burst-based abuse

4. Middleware-Based Architecture

Implemented as reusable Express middleware

Can be applied globally or per route

Stateless and horizontally scalable

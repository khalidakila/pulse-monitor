# Pulse Monitor
Local full-stack endpoint monitoring prototype using Node.js, Express, SQLite and vanilla JavaScript. Checks run every 60 seconds while the server is running. HTTP 2xx/3xx counts as healthy; redirects are not followed. Uptime is sampled, not continuous. Latency measures time to response headers. History is persisted locally.

## Run
Requires Node.js 22.13+ (built-in SQLite). Run `npm install`, `npm test`, then `npm start`. Open http://localhost:3000.

## Architecture
Browser dashboard → Express REST API → SQLite; background monitor → HTTP endpoints → SQLite. Routes: GET /api/status, GET/POST /api/websites, DELETE /api/websites/:id, GET /api/websites/:id/history, POST /api/check.

## Limitations
Local single-user prototype, no authentication, alerting, retention policy or distributed workers. Only monitor endpoints you are authorized to check. Do not expose this server publicly: arbitrary target URLs create SSRF risk. Tests cover monitor logic with mocked HTTP responses, not end-to-end behavior.

## Version 2.0
Adds all-history successful latency statistics, latest HTTP status, incident transitions (initial failure and recovery), persistent global check interval (30–3600 seconds), CSV export and GitHub Actions unit testing. Dashboard refreshes every five seconds. Incident history is derived from stored checks and disappears when an endpoint is removed. The database grows without automatic retention. The new API routes are GET /api/analytics, GET /api/incidents, GET/PUT /api/settings and GET /api/export. The default interval is 60 seconds.
## Screenshots

### Monitoring Dashboard

![Dashboard](screenshots/dashboard.png)

### Performance Analytics & Incident Tracking

![Analytics](screenshots/analytics.png)
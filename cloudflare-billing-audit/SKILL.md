---

name: cloudflare-billing-audit
description: Read-only audit of Cloudflare costs across account usage and code, ranking each risk by its worst-case monthly bill. Covers Workers, D1, KV, R2, Queues, Durable Objects, Workers AI, and Images. Use when asked to check Cloudflare billing, explain a cost spike, find expensive D1 queries or runaway loops, prevent abuse-driven bills, or review a Workers project for cost before launch (Cloudflare 計費, 帳單, 用量).
---

# Cloudflare Billing Audit

Find what costs money now, and what could cost far more if it is abused or stuck in a loop.

## Read-Only Rules

- Do not change code, deploy, or write to any resource. List each proposed change and wait for the user to approve it.
- On remote D1, run only `EXPLAIN QUERY PLAN` and small reads of the schema. Do not run the expensive query itself or `count(*)` on a large table: reads during the audit are billed too.
- Never print API tokens. If access is missing, name the permission needed and continue with the parts that work.

Command options and prices change. Check `--help` before using an experimental command, and take prices only from the product's pricing page on `developers.cloudflare.com`. If a price or usage figure cannot be confirmed, write "not verified". Never estimate a unit price from memory.

## 1. Account Usage

1. Run `wrangler whoami` and confirm the account with the user if there is more than one.
2. List the Workers, D1 databases, KV namespaces, R2 buckets, Queues, and Durable Object namespaces. Note the plan, because included usage and what happens at the limit depend on it.
3. For each D1 database, get its size and its most expensive queries:

   ```bash
   wrangler d1 info <name>
   wrangler d1 insights <name> --time-period=7d --sort-by=reads --limit=10 --json
   wrangler d1 insights <name> --time-period=7d --sort-by=writes --limit=10 --json
   ```

   Compare average rows read per run with rows returned. A large gap usually means a missing index.

4. Use the GraphQL Analytics API to get the last 30 days by day. It needs a token with Account Analytics Read.
   - D1 rows read and written: `d1AnalyticsAdaptiveGroups`
   - Workers requests and CPU time: `workersInvocationsAdaptive`
   - Other products in use: the dataset named in that product's metrics documentation

5. Mark days that jump well above the days around them. Compare them with that day's deployments and commits. Matching dates suggest a cause but do not prove it, so look for the query or route that changed.

## 2. Code and Configuration

Scan the repository and every Wrangler configuration, including named environments.

### D1 and SQLite

- Columns in `WHERE`, `JOIN`, and `ORDER BY` without a useful index. Verify with `EXPLAIN QUERY PLAN`, and report every `SCAN` with the table's size. A scan of a small, fixed table is low risk.
- `count(*)` or `count(DISTINCT)` on every request, and `OFFSET` pagination, which reads all the skipped rows.
- `INSERT` or `UPDATE` run one at a time in a loop. Batching cuts round trips, but the rows written are still billed; look for writes that can be skipped.
- `UPDATE` or `DELETE` without `WHERE`.
- Too many indexes on tables that are written often and read rarely. Each index a write touches adds a billed row.

### Loops and Retries

- Cron jobs that overlap or run more often than needed
- Queue consumers that send to their own queue, high `max_retries`, and missing dead letter queues. Each retry is billed again.
- Durable Object alarms that always reschedule themselves. Check them against `durable-object-alarms`.
- Workers that call each other or their own public URL
- Frontend polling with `setInterval`, especially in background tabs
- Scripts or agents that call an API in a loop

For each loop, state what stops it. If nothing does, treat it as high risk.

### Durable Objects

- WebSockets that use `accept()` instead of the Hibernation API
- `setInterval`, long timers, or open outgoing connections that keep an object awake and billed for duration

### Expensive Operations and Abuse

- KV used for counters, rate limits, or sessions that are written often
- Frequent R2 `list` calls where a known key or an index would do
- Workers AI, image transformations with parameters the visitor controls, and any public endpoint that triggers paid work without rate limiting, bot protection, or caching

### Configuration

- `limits.cpu_ms` is missing or far above what the Worker needs
- `observability.head_sampling_rate` is `1`, which is also the default when it is not set, on a high-traffic Worker

## 3. Estimate the Cost

- **Current**: measured usage for the month, minus included usage, times the official price. Included usage is shared across the account, so do not subtract it once per resource.
- **Worst case**: what one month costs if the endpoint is abused or the loop never stops. State the assumed rate, such as requests per second, and use the platform's own limits as the ceiling where they exist. Show the calculation.

Worst-case figures are scenarios, not forecasts. Keep assumptions the same across similar risks so the ranking is fair.

## 4. Report

Sort by worst-case cost, highest first:

| Risk | File:line or SQL | Billing unit | Usage this month | Worst-case month | Fix |
| ---- | ---------------- | ------------ | ---------------- | ---------------- | --- |

Below the table, add the assumptions, the pricing pages used with the date checked, anything not verified, and the usage spikes with their likely causes. Then ask which fixes to apply.

End with these reminders for the user to act on:

- **Budget alert**: set one under Manage Account > Billing > Billable Usage. It only sends an email. It does not pause or limit usage.
- **Spending limit**: Workers and Durable Objects also support limits under Billing > Spend Management, which block the product when reached. A limit affects every app on the account that uses the product, takes time to apply, does not cap the invoice exactly, and does not cover D1, KV, R2, or other products. Check the documentation for current coverage.

For implementing the fixes, use the relevant Cloudflare skill if it is installed, such as `durable-objects` or `workers-best-practices`.

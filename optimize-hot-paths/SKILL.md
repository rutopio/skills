---

name: optimize-hot-paths
description: Audit and optimize performance hot paths in a codebase. Covers over-fetching from databases, unnecessary URL parsing, regex compiled inside loops, large JSONB column reads, and sequential async calls that should be parallel. Use when the user asks to optimize performance, reduce latency, audit hot paths, fix slow queries, or improve throughput.
---

# Optimize Hot Paths

Inspect measured hot paths for avoidable work. A hot path runs frequently or sits in a latency-critical request chain; profile it before and after changing it.

## 1. SELECT Only What You Need

On measured hot paths, check whether full-row reads transfer significant unused data. Select needed columns when it preserves callers and improves the query.

```sql
-- BAD: fetches every column including large text/blob fields
SELECT * FROM users WHERE id = $1;

-- GOOD: fetches only what this code path actually reads
SELECT id, email, display_name FROM users WHERE id = $1;
```

### What to look for

- ORM calls that load full models when only 1-3 fields are used downstream (e.g., `User.find(id)` when only `user.email` is read).
- `SELECT *` in raw queries.
- Joins that pull in columns never referenced after the query.

### Why it matters

- Reduces I/O between the database and application server.
- Avoids transferring large columns (text, bytea, jsonb) that are never read.
- Enables covering indexes -- the database can answer from the index alone without touching the heap.

## 2. Remove Unnecessary `new URL()` Parsing

Review repeated URL parsing only when profiling identifies it as significant. Preserve URL semantics when changing the code: pathname, query, hash, origin, and encoded characters are not interchangeable with suffix checks.

```typescript
// Correct when a route depends on the pathname, regardless of query or hash
const url = new URL(request.url);
if (url.pathname === "/health") return ok();

// Reuse an already parsed URL rather than parsing it a second time
const params = url.searchParams;
```

### What to look for

- Repeated parsing of the same URL in one request.
- URL construction from trusted, fixed segments where a simpler expression preserves encoding and separator behavior.
- Parsing inside a measured loop where it dominates runtime.

## 3. Reuse Constant Regexes When It Helps

Check measured hot loops for repeated construction of the same pattern. Hoist a constant regex only when it helps and remains safe to share; regexes with `g` or `y` flags carry mutable `lastIndex` state.

```typescript
// A candidate for hoisting if this function is measured as hot
function validate(input: string) {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(input);
}

// Reuse a stateless constant pattern
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validate(input: string) {
  return EMAIL_PATTERN.test(input);
}
```

### What to look for

- Repeated `new RegExp(pattern)` calls for a constant pattern on a measured hot path.
- Regex construction inside a large loop when one instance can be safely reused.
- Dynamic patterns should remain dynamic; cache them only when repeated inputs and memory use justify it.

## 4. Review JSONB Access and Indexes

Consider a dedicated column for a frequently filtered or indexed JSONB key when query plans and usage justify a schema change. An expression or GIN index may be sufficient without duplicating data.

```sql
-- Inspect the plan if this query is slow or frequently filtered
SELECT metadata->>'status' FROM orders WHERE id = $1;

-- A dedicated column is one option after measuring the trade-off
SELECT status FROM orders WHERE id = $1;
```

### What to look for

- `->` or `->>` operators on JSONB columns in queries that run frequently.
- WHERE clauses filtering on JSONB keys with poor query plans; check whether an expression or GIN index already serves them.
- Large JSONB columns (> 1KB average) where only 1-2 keys are read on hot paths.

### Migration strategy

1. Add the new column (nullable).
2. Backfill from the JSONB field.
3. Keep both representations synchronized during the transition, if both are needed.
4. Switch read paths to the new column.
5. Remove the JSONB key from write paths (optional, depends on whether other consumers need it).

### General rule

Measure the query before changing schema. JSONB can be indexed and can be appropriate on hot paths when access patterns and query plans support it.

## 5. Parallelize Sequential Async Calls

Find hot paths where multiple independent async operations run sequentially and convert them to parallel execution.

```typescript
// BAD: sequential -- total time = time(A) + time(B) + time(C)
const user = await getUser(id);
const orders = await getOrders(id);
const prefs = await getPreferences(id);

// GOOD: parallel -- total time = max(time(A), time(B), time(C))
const [user, orders, prefs] = await Promise.all([getUser(id), getOrders(id), getPreferences(id)]);
```

### What to look for

- Multiple consecutive `await` calls where none depends on the result of the previous one.
- Sequential database queries that could be batched or run in parallel.
- Sequential HTTP/API calls to independent services.

### When NOT to parallelize

- When B depends on the result of A (e.g., fetch user, then fetch user's orders by user ID from A).
- When the downstream service has rate limits and parallel calls would exceed them.
- When transaction isolation requires sequential execution.

## Audit Workflow

1. Identify hot paths -- use APM traces, slow query logs, or flame graphs to find the most frequently executed or highest-latency code paths.
2. For each hot path, check all 5 patterns above.
3. Prioritize by impact: frequency x time saved per call.
4. Change only paths with a plausible measurable benefit, then re-measure under comparable conditions.
5. Report the evidence, result, and any trade-offs; do not claim a speedup without measurements.

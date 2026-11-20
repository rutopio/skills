---

name: optimize-hot-paths
description: Audit and optimize performance hot paths in a codebase. Covers over-fetching from databases, unnecessary URL parsing, regex compiled inside loops, large JSONB column reads, and sequential async calls that should be parallel. Use when the user asks to optimize performance, reduce latency, audit hot paths, fix slow queries, or improve throughput.
disable-model-invocation: true
---

# Optimize Hot Paths

Deep-scan the codebase for common performance anti-patterns on hot paths. A hot path is any code that runs frequently or sits in a latency-critical request chain.

## 1. SELECT Only What You Need

Find every place the code loads a full row from the database just to read a couple of fields. Replace with explicit column selection.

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

Find every `new URL(...)` call and check whether the code actually needs a parsed URL object. If it only needs a string concatenation or a simple check, the parse is wasted work.

```typescript
// BAD: parsing just to read the pathname you already have
const url = new URL(request.url);
if (url.pathname === "/health") return ok();

// GOOD: check the string directly
if (request.url.endsWith("/health")) return ok();

// ACCEPTABLE: genuinely needs parsed components
const url = new URL(input, base);
const params = url.searchParams;
```

### What to look for

- `new URL()` where only `.pathname`, `.hostname`, or `.origin` is read and the input is already known to be well-formed.
- `new URL()` inside loops or request handlers that run on every request.
- URL construction that could be simple string concatenation.

## 3. Compile Regexes at Module Level

Find every regex literal or `new RegExp(...)` constructed inside a function or loop body. Move it to the module level so it compiles once.

```typescript
// BAD: recompiles on every call
function validate(input: string) {
  const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return pattern.test(input);
}

// GOOD: compiled once at module load
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function validate(input: string) {
  return EMAIL_PATTERN.test(input);
}
```

### What to look for

- Regex literals inside function bodies, especially in loops or frequently called functions.
- `new RegExp(pattern)` where `pattern` is a constant string (not dynamic).
- Note: if the pattern genuinely changes at runtime (user-supplied search term), it must stay dynamic -- but cache it if the same pattern is used repeatedly.

## 4. Promote Hot JSONB Keys to Real Columns

Find hot-path reads of a single key from a large JSONB column and promote that key to a dedicated column.

```sql
-- BAD: parsing a 50KB jsonb blob on every request to read one key
SELECT metadata->>'status' FROM orders WHERE id = $1;

-- GOOD: promoted to a real column with an index
SELECT status FROM orders WHERE id = $1;
```

### What to look for

- `->` or `->>` operators on JSONB columns in queries that run frequently.
- WHERE clauses filtering on JSONB keys (these cannot use standard B-tree indexes efficiently).
- Large JSONB columns (> 1KB average) where only 1-2 keys are read on hot paths.

### Migration strategy

1. Add the new column (nullable).
2. Backfill from the JSONB field.
3. Update write paths to populate both the new column and the JSONB field.
4. Switch read paths to the new column.
5. Remove the JSONB key from write paths (optional, depends on whether other consumers need it).

### General rule

Avoid large JSONB columns on hot paths. They defeat indexing, waste I/O, and hide schema from the query planner. Use JSONB for genuinely schemaless, infrequently queried, or bulk-read data.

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
4. Fix, measure, confirm improvement.
5. Report: what changed, latency before/after, and any trade-offs.

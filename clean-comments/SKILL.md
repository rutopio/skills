---

name: clean-comments
description: Audit and clean up redundant, outdated, or trivial code comments across a repository. Reads every source file, evaluates each comment against strict quality rules, and removes or rewrites those that add no value. Use when the user asks to clean up comments, review comment quality, remove redundant comments, or optimize code documentation.
disable-model-invocation: true
---

# Clean Comments

## Core Rules

A comment is justified **only** when it meets ALL of the following. Delete or rewrite anything that fails.

1. **The code alone cannot convey intent** — if the code is already clear, the comment is noise.
2. **Assume comments will not be maintained** — an outdated, incorrect comment is worse than no comment at all. When in doubt, delete.
3. **Heavy commenting signals bad code** — if every line needs explanation, rewrite the code first (rename variables, extract functions, add tests). Comments are the last resort.
4. **Code comments ≠ documentation** — keep comments scoped to the immediate code. Architecture overviews, API guides, and onboarding docs belong in separate documentation files.
5. **Only comment what is non-obvious** — comments should describe things that aren't obvious from the code.
6. **Never restate the code** — a comment that mirrors what the code already says is pure duplication.
7. **Write for the next maintainer** — adopt the perspective of a reader encountering this code for the first time, not the author who wrote it.

## Workflow

1. **Scan** — recursively read all source files in the repo.
2. **Evaluate** — for every comment, check it against the seven rules above.
3. **Act** — delete, shorten, or rewrite each failing comment.
4. **Report** — summarize changes per file.

## Decision Guide

### Delete These

```python
# set x to 10
x = 10

# loop through the array
for item in array:

# return the result
return result

# add two numbers together
def add(a, b):
    return a + b

# increment counter by one
counter += 1

# check if user is logged in
if user.is_authenticated:

# constructor
def __init__(self):
```

All of the above merely restate what the code already says.

### Keep These

```python
# XOR swap — no extra memory available on this embedded target
a ^= b; b ^= a; a ^= b

# Intentionally lock-free: this is a hot path; use atomic to avoid mutex contention
counter.fetch_add(1, Ordering::Relaxed)

# HACK: upstream API silently truncates payloads > 4 MB, so we chunk manually
chunks = split_payload(data, max_size=4_000_000)

# OAuth tokens from Provider X expire 30s before the stated expiry (measured empirically)
refresh_buffer = timedelta(seconds=30)

# Order matters: middleware A must run before B because B depends on the user context A sets
app.use(middlewareA)
app.use(middlewareB)
```

These explain **why**, not **what** — intent, constraints, workarounds, or non-obvious domain knowledge the code cannot express on its own.

### Borderline — Prefer Refactoring Over Commenting

```python
# BAD: comment papering over a vague name
# get the discounted price after applying the coupon
result = calc(p, c)

# GOOD: rename so the comment is unnecessary
discounted_price = apply_coupon(price, coupon)
```

If removing a comment makes the code confusing, the first fix should be renaming or restructuring — not keeping the comment.

## Scope & Exceptions

- **License headers** — do not touch.
- **TODO / FIXME / HACK markers** — keep the marker, but trim verbose descriptions.
- **Public API docstrings / JSDoc** — these are documentation, not code comments; out of scope for this skill.
- **Commented-out code** — delete it. Version control exists for a reason.

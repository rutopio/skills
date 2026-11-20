---

name: clean-comments
description: Review code comments for accuracy and usefulness, and remove or revise comments that obscure the code. Use when asked to clean up comments or review comment quality in a file, area, or repository.
---

# Clean Comments

## Core Rules

Keep comments that explain non-obvious intent, constraints, or behavior that code alone cannot express. Treat these as review questions, not automatic deletion criteria.

1. Check whether the comment remains accurate and explains why the code exists or a constraint it must preserve.
2. Remove comments that merely repeat self-explanatory code.
3. Update comments when behavior changed; do not delete a useful explanation solely because it needs maintenance.
4. Preserve comments required by tooling, generated code, licensing, or public API contracts.
5. Refactor unclear code only when the user requested code changes or a small refactor is needed to make the comment cleanup safe.

## Workflow

1. **Scope** — inspect the files or area the user named; scan the whole repository only for a repository-wide request.
2. **Evaluate** — check comments against the rules above and the surrounding code.
3. **Act** — delete, shorten, or rewrite comments only where the evidence is clear.
4. **Report** — summarize the meaningful changes and any comments that need a maintainer decision.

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

# When code changes are in scope, a clearer name can replace the comment
discounted_price = apply_coupon(price, coupon)
```

If removing a comment makes the code confusing, keep the explanation unless a small, in-scope refactor makes the code clear enough on its own.

## Scope & Exceptions

- **License headers** — do not touch.
- **TODO / FIXME / HACK markers** — keep actionable notes; remove stale ones only after checking the issue.
- **Public API docstrings / JSDoc** — preserve contract documentation unless the user asks to review it.
- **Commented-out code** — remove only when it is clearly obsolete and not retained for a current migration or debugging task.

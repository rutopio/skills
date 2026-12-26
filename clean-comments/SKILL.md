---

name: clean-comments
description: Review code comments for accuracy and usefulness, and remove or revise comments that obscure the code. Use when asked to clean up, delete, categorise, or ban comments, review comment quality, or audit comments in a file, area, or repository.
---

# Clean Comments

## Core Rules

Keep comments that explain non-obvious intent, constraints, or behavior that code alone cannot express. Treat these as review questions, not automatic deletion criteria.

1. Check whether the comment remains accurate and explains why the code exists or a constraint it must preserve.
2. Remove comments that merely repeat self-explanatory code.
3. Update comments when behavior changed; do not delete a useful explanation solely because it needs maintenance.
4. Preserve comments required by tooling, generated code, licensing, or public API contracts.
5. Refactor unclear code only when the user requested code changes or a small refactor is needed to make the comment cleanup safe.

## Comment Categories

Classify every comment into exactly one category before taking action.

| Category            | Definition                                                                                                                               | Action                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tautology**       | Restates what is already visible from the code — adds no new information.                                                                | Delete the comment.                                                                                                                          |
| **Excuse**          | Justifies or apologises for a hacky, incomplete, or known-bad implementation, allowing it to persist unchallenged through the codebase.  | Delete the comment **and** file an issue describing the hack and what a proper fix looks like.                                               |
| **Stale**           | References code, behaviour, or implementation details that no longer exist or are no longer relevant.                                    | Delete the comment.                                                                                                                          |
| **Decision Record** | Documents an important, non-obvious decision — intent, constraints, workarounds, or domain knowledge the code cannot express on its own. | Keep it in place, or move it into a project ADR (`docs/decisions/`) when the rationale is substantial enough to warrant a standalone record. |

When the user asks to ban or remove all comments, move every Decision Record into an ADR instead of keeping it in place.

When in doubt between Excuse and Decision Record, ask: _does the comment explain a deliberate trade-off that should remain, or does it paper over something that should be fixed?_ If the latter, treat it as an Excuse.

## Workflow

1. **Scope** — inspect the files or area the user named; scan the whole repository only for a repository-wide request.
2. **Categorise** — label every comment as Tautology, Excuse, Stale, or Decision Record.
3. **Act** — apply the action for each category (see table above). Delete, shorten, rewrite, move to ADR, or file an issue as appropriate.
4. **Report** — summarise the changes made: comments deleted, issues filed, ADRs created, and any comments that need a maintainer decision.
5. **Harden** _(optional, when user requests full cleanup)_ — perform the follow-up tasks below to prevent comment rot from returning.

## Follow-Up Tasks

When the user requests a thorough or repository-wide cleanup, complete these after the main pass:

1. **Lint rule** — ban comments in the targeted scope, with exceptions for license headers, tool directives, and public API docs. Check that the rule catches comments on their own line as well as beside code: ESLint's `no-inline-comments` covers only the second case, so a full ban needs a custom rule or script. Apply it with the ratchet below.
2. **Estimate line savings** — report two totals: the lines saved by deleting every comment in scope, and the lines saved by this pass, broken down by category. Count only lines that disappear; a comment beside code saves none.
3. **`/delete-comment` skill** — if the repository does not already have one, create a lightweight skill or script that can be re-invoked to repeat this audit on new code or unconverted sections.

## Decision Guide

### Tautology — Delete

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

### Excuse — Delete + File Issue

```python
# HACK: we stringify the whole object because the API doesn't accept nested params
payload = json.dumps(obj)
requests.post(url, data={"blob": payload})

# TODO: this is really slow but works for now
for row in fetch_all_rows():
    process(row)

# Sorry, copy-pasted from StackOverflow — not sure why this works
result = struct.unpack('!I', socket.inet_aton(ip))[0]
```

These allow bad implementations to persist. Delete the comment, then file an issue that names the hack, explains why it is problematic, and sketches the proper fix.

### Decision Record — Keep or Move to ADR

```python
# XOR swap — no extra memory available on this embedded target
a ^= b; b ^= a; a ^= b

# Intentionally lock-free: this is a hot path; use atomic to avoid mutex contention
counter.fetch_add(1, Ordering::Relaxed)

# OAuth tokens from Provider X expire 30s before the stated expiry (measured empirically)
refresh_buffer = timedelta(seconds=30)

# Order matters: middleware A must run before B because B depends on the user context A sets
app.use(middlewareA)
app.use(middlewareB)
```

These explain **why**, not **what** — intent, constraints, workarounds, or non-obvious domain knowledge the code cannot express on its own. If the rationale is complex, move it to `docs/decisions/NNNN-<slug>.md` and leave a one-line pointer in the code.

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
- **TODO / FIXME / HACK markers** — keep actionable notes; remove stale ones only after checking the issue. If a HACK marker is an Excuse, follow the Excuse action (delete + file issue).
- **Public API docstrings / JSDoc** — preserve contract documentation unless the user asks to review it.
- **Commented-out code** — remove only when it is clearly obsolete and not retained for a current migration or debugging task.

## Ratchet Strategy

Not every comment will be resolved in a single PR. Block new comments now and let the existing ones shrink over time:

1. Record the comments that remain after the first pass as a baseline, per file where possible. A single total lets a new comment hide behind a deleted one.
2. Make the rule fail CI when a file exceeds its baseline. A warning alone does not stop new comments. ESLint's bulk suppressions can hold the baseline for an ESLint rule.
3. Lower the baseline whenever comments are removed, until only the allowed exceptions remain.
4. Test the ratchet: add a comment and confirm that the check fails, then remove it.

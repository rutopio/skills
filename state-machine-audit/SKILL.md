---

name: state-machine-audit
description: Find explicit and implicit state machines in a codebase, document their states, invariants, and transition tables, then identify invalid states or transitions the code can actually reach -- including through retries and concurrency. Use when the user asks to audit state machines, find impossible states, document state transitions, or fix state-related bugs.
---

# State Machine Audit

Find state machines in the requested scope, including ones represented by boolean flags, enums, or status columns. Document evidence of reachable invalid states and transitions. Fix issues only when the user requested fixes or when a focused fix is part of the authorized task.

## Phase 1: Discovery

### Explicit State Machines

Search for:

- Enum or string-literal types named `status`, `state`, `phase`, `step`, `stage`.
- Database columns of the same names.
- Switch statements or if/else chains that branch on a status value.
- Libraries: XState, Robot, Machina, Redux state slices with a `status` field.

### Implicit State Machines

These are harder to find. Look for:

- **Boolean flag combinations** -- `isLoading`, `isError`, `isSuccess` used together. These are an implicit state machine with 2^n possible states, most of which are invalid.
- **Dependent state pairs** -- e.g., `selectedId` + `items[]` where `selectedId` can reference an item no longer in the list.
- **Status columns with business rules** -- e.g., an order that must go `pending -> paid -> shipped` but the code does not enforce the sequence.
- **Retry and timeout logic** -- often creates hidden states like "retrying after partial failure" that are not modeled anywhere.

## Phase 2: Document

Document meaningful state machines in the response or an existing project document. Create `STATE_MACHINES.md` only when the user wants a persistent inventory or it fits the repository's documentation structure:

### Template

```markdown
## [Name] (e.g., Order Lifecycle)

Source: `src/models/order.ts`, `orders.status` column

### States

| State     | Description                 | Invariants                              |
| --------- | --------------------------- | --------------------------------------- |
| pending   | Order created, not yet paid | `paid_at` is null, `shipped_at` is null |
| paid      | Payment confirmed           | `paid_at` is set, `shipped_at` is null  |
| shipped   | Item dispatched             | `paid_at` is set, `shipped_at` is set   |
| cancelled | Order cancelled             | `cancelled_at` is set                   |

### Transitions

| From      | To         | Trigger                     | Guard                              |
| --------- | ---------- | --------------------------- | ---------------------------------- |
| pending   | paid       | payment webhook             | payment amount matches order total |
| pending   | cancelled  | user cancels / timeout      | order age < 30 days                |
| paid      | shipped    | warehouse confirms dispatch | tracking number is set             |
| paid      | cancelled  | admin override              | refund issued                      |
| shipped   | (terminal) | --                          | --                                 |
| cancelled | (terminal) | --                          | --                                 |

### Invalid but Reachable

| Scenario           | How it happens                                | Impact                                   |
| ------------------ | --------------------------------------------- | ---------------------------------------- |
| pending -> shipped | webhook handler does not check current status | shipped without payment                  |
| paid -> paid       | duplicate webhook delivery                    | idempotent, but triggers duplicate email |
```

### What to Document

- **All valid states** with their invariants (what must be true in each state).
- **All valid transitions** with their trigger and guard conditions.
- **Invalid states or transitions the code can actually reach**, with evidence: code path, line numbers, and the scenario (including retries, concurrency, crash recovery).

## Phase 3: Find Bugs

For each state machine, systematically check:

1. **Missing guards** -- can a transition fire without checking the current state?
2. **Race conditions** -- can two concurrent requests both read the same state and both transition, landing in an impossible state?
3. **Retry hazards** -- if a transition fails halfway and retries, does the retry assume a clean starting state that may no longer hold?
4. **Missing transitions** -- is there a valid real-world scenario with no defined transition (e.g., what happens to a "paid" order if the payment is later reversed)?
5. **Boolean explosion** -- are there `2^n` possible flag combinations but only `k` valid states? What happens when an invalid combination is reached?

### Evidence Standard

Every bug must include:

- The code path (file, function, line).
- A concrete scenario: "Request A reads status=pending. Request B reads status=pending. A transitions to paid. B transitions to paid. No error."
- The impact: data corruption, user-visible error, silent inconsistency, or harmless duplicate.

## Phase 4: Prioritize and Fix When Requested

1. **Group related bugs** -- e.g., one missing transition guard may explain several scenarios.
2. **Prioritize by impact**: data corruption > user-visible error > silent inconsistency > cosmetic.
3. **Fix within the authorized scope** and add a regression test when it can reproduce a meaningful invalid transition.
4. **Update existing documentation** if the project tracks these machines persistently.

## Maintenance

If the project already maintains state-machine documentation, update the affected section when a state, transition, or invariant changes. Do not create or modify a contributing guide solely for this audit.

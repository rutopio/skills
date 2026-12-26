# Blinded ablation eval

Use when prose survives inventory + enforce-first pruning and you need evidence before keeping it.

## Tooling

- **skill-creator**: `run_eval.py`, grader/comparator agents for repeatable prompts on packaged skills.
- **This skill**: `scripts/inventory-agent-text.mjs`, `scripts/validate-skills.mjs` for structure and size (run from repo root).

## Pre-register prune rule (example)

Fix before any replicate runs; do not change after seeing scores:

> Drop the larger instruction set unless its **median** task score beats the smaller set by **≥ 2 points** on a 0–10 rubric.

## Conditions

| ID  | Instruction set                                   |
| --- | ------------------------------------------------- |
| A   | Full current instructions, skills, rules          |
| B   | Domain-only (e.g. one skill body, no root AGENTS) |
| C   | Minimal root only (0 extra skills/docs)           |

Run each condition from a clean commit. Branches or worktrees must differ **only** in the text under test; same parent commit, deps, and probes otherwise.

## Replicates

- 1–2 representative real tasks from the repo under audit, with an objective rubric, stress tests, and automated probes.
- 3 fresh, isolated replicates per condition per task.
- No shared chat history between replicates.

## Leak audit

Per transcript: which paths were **read via tools** vs only present in the system prompt. Unread prose that does not move scores → deletion candidate.

## Blinded grading

Grade only the diffs and built artifacts, with branch names, SHAs, and run notes stripped. Use a separate judge model + the same CI probes for every condition.

## Scorecard

| Condition | Rep 1 | Rep 2 | Rep 3 | Median | Probes pass |
| --------- | ----- | ----- | ----- | ------ | ----------- |
| A         |       |       |       |        |             |
| B         |       |       |       |        |             |
| C         |       |       |       |        |             |

Failed prune rule → delete that text. Recurring failures → new tests/lints, not new prose.

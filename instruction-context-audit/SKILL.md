---

name: instruction-context-audit
description: Audits unstructured agent-facing text (AGENTS.md, skills, Cursor rules, architecture markdown), converts mechanically enforceable rules into lints/tests/types, prunes prose that restates code, and validates survivors with blinded ablation evals. Use when optimizing agent instructions, shrinking skills, proving context-window ROI, or governing AGENTS.md and rules in any repository.
---

# Instruction context audit

Shrink what agents must read. Enforce what machines can check. Keep only prose that survives measurement.

**Related (link, do not duplicate):** skill-creator (eval harnesses), create-skill (SKILL.md authoring), clean-comments (Tautology vs decision record for code comments).

## Utility scripts

Run from the repository root under audit:

```bash
node instruction-context-audit/scripts/inventory-agent-text.mjs
node instruction-context-audit/scripts/validate-skills.mjs
```

`inventory-agent-text.mjs` writes `instruction-context-audit/reports/inventory-<date>.json` (gitignored).

---

Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
     - A: full current instructions/skills
     - B: domain-only instructions
     - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.

---

## Workflow notes

| Phase     | Agent action                                                                   |
| --------- | ------------------------------------------------------------------------------ |
| Inventory | Run inventory script; classify **claims**, not whole files                     |
| Enforce   | Types → tests → linters → CI; delete prose only after checks exist             |
| Keep      | Move long templates/examples to `reference*.md` or `scripts/` (one level deep) |
| Ablation  | Follow [reference-ablation.md](reference-ablation.md)                          |

## Report template

```markdown
## Instruction context audit — [scope]

### Inventory

| Path | Bytes | Classification | Action |

### Enforced

- …

### Pruned / kept

- …

### Ablation (if run)

| Condition | Median | Prune? |

### Never opened in transcripts

- …
```

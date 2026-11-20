---

name: optimize-web-fonts
description: Subset, split, and optimize web font files for faster loading without any visual change. Measures current font usage, strips unused glyphs/axes/features, splits into preloaded core + unicode-range extended files, and validates with pixel diffs. Use when the user asks to optimize web fonts, reduce font file size, subset fonts, speed up font loading, or split fonts by unicode-range.
disable-model-invocation: true
---

# Optimize Web Fonts

Make web fonts load faster without changing how anything looks. Shrink font bytes as far as possible, keep rendering identical, and prove it with before/after pixel diffs. Treat any visual change as a regression unless the user approves it.

If an optimization would change rendering, report what it saves and what it changes, and keep the site looking the same by default.

## Constraints

- **No visual regressions** — any pixel difference is a bug until proven otherwise.
- **Keep current loading behavior** — don't touch `font-display` or fallback fonts.
- **No build-step integration** — write a standalone script the user runs by hand, commit its output, and note when it needs rerunning.

## Phase 1: Measure Current State

For each font file, record:

| Metric                 | How                                                  |
| ---------------------- | ---------------------------------------------------- |
| File size              | `ls -lh` or `wc -c`                                  |
| Glyph count            | `pyftsubset --text=""` dry-run or `fonttools ttx -l` |
| Variable axes & ranges | `fonttools varLib.instancer` / inspect `fvar` table  |
| OpenType features      | Inspect `GSUB`/`GPOS` tables                         |
| Hinting                | Check for `fpgm`, `prep`, `cvt` tables               |

Per page, record:

- Total font bytes downloaded
- Which font files are preloaded
- Which `@font-face` rules are active

## Phase 2: Discover Actual Usage

Scan **all stylesheets and inline component styles** to find:

1. **Characters in content** — every Unicode codepoint that appears in the rendered output.
2. **Weight / axis values** — every `font-weight`, `font-stretch`, `font-style` value used, including one-off overrides and bold-inside-italics.
3. **OpenType features** — any `font-feature-settings` or `font-variant-*` declarations.
4. **CSS side effects** — e.g. `hyphens: auto` requires U+00AD (soft hyphen) and U+2010 (hyphen).

## Phase 3: Subset & Optimize

For each font:

1. **Keep**: all used characters + Latin-1 (U+0000–00FF) + Latin Extended-A (U+0100–017F).
2. **CJK**: leave to system fonts if that's how the site renders today.
3. **Variable axes**: limit to ranges actually in use. Only fix an axis to a single value if nothing in the codebase overrides it.
4. **OpenType features**: drop unused ones.
5. **Hinting**: remove (saves significant bytes; modern browsers ignore it on macOS/Linux and use ClearType on Windows).

### OFL Reserved Font Name

Fonts licensed under the SIL Open Font License with a Reserved Font Name **must be renamed** once subset. Update the internal `name` table and the `@font-face` `font-family` / `src` references accordingly.

## Phase 4: Split Into Core + Extended

Split each font into two files:

| File         | Contents                                                                                                     | Loading                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| **Core**     | ASCII (U+0020–007E) + common punctuation: curly quotes (`''""`), dashes (`–—`), ellipsis (`…`), bullet (`•`) | `<link rel="preload">`                                                  |
| **Extended** | Remaining subsetted characters (accented Latin, symbols, etc.)                                               | `@font-face` with `unicode-range` — only downloads when a page needs it |

Each file's `unicode-range` descriptor must list **only characters that file actually contains** — no speculative ranges.

### Pitfall: Generated Fallback

A CSS-generated fallback `@font-face` sitting between the core and extended declarations will draw extended characters in the fallback face before the extended file finishes loading. Order `@font-face` rules so this cannot happen.

## Phase 5: Validate

### Pixel Diff

Build a visual baseline from the **same content** and diff before vs. after on pages covering:

- Code blocks / monospace
- Italics and bold-italics
- Accented characters (é, ñ, ü, etc.)
- Components with their own font overrides
- CJK mixed content

For every visible difference, classify it:

| Category                                    | Action              |
| ------------------------------------------- | ------------------- |
| Content change (unrelated)                  | Ignore              |
| Regression from optimization                | Fix before shipping |
| Sub-pixel rounding (< 1px, no layout shift) | Note and accept     |

### Byte Verification

- Re-measure bytes per page.
- Confirm extended files **only** load on pages that need them (check Network tab / `PerformanceObserver`).

## Deliverables

When finished, report:

1. **Bytes before & after** — per font file and per representative page.
2. **Pixel-diff results** — with explanation for every visible difference.
3. **Deviations** — anywhere the optimization diverged from the constraints above, and the trade-off.
4. **Rerun instructions** — exact command to regenerate the optimized fonts from source.

## Future Optimizations (Out of Scope)

These are worth considering later but are **not part of this skill's execution**:

- Embedding the core font inline in the global stylesheet (base64 in CSS, eliminates one round-trip).
- Precaching extended font files after `requestIdleCallback`.

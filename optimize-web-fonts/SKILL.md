---

name: optimize-web-fonts
description: Audit web font loading and choose measured improvements such as subsetting, unicode-range splitting, or preload changes while preserving required glyphs, features, and rendering. Use when the user asks to optimize web fonts, reduce font file size, subset fonts, speed up font loading, or split fonts by unicode-range.
---

# Optimize Web Fonts

Improve web font loading using measured page and font data. Preserve intended rendering and glyph coverage; use visual comparisons to investigate regressions.

If an optimization would change rendering, report what it saves and what it changes, and keep the site looking the same by default.

## Constraints

- **Preserve required rendering** — compare representative pages and investigate visible changes.
- **Preserve the user's loading goals** — evaluate `font-display`, fallback metrics, and preloads when relevant.
- **Use the existing build workflow** — choose a script or build integration that fits the project and keeps generated fonts reproducible.

## Phase 1: Measure Current State

For each font file, record:

| Metric                 | How                                                 |
| ---------------------- | --------------------------------------------------- |
| File size              | `ls -lh` or `wc -c`                                 |
| Glyph count            | Inspect the font `maxp` table with fontTools        |
| Variable axes & ranges | `fonttools varLib.instancer` / inspect `fvar` table |
| OpenType features      | Inspect `GSUB`/`GPOS` tables                        |
| Hinting                | Check for `fpgm`, `prep`, `cvt` tables              |

Per page, record:

- Total font bytes downloaded
- Which font files are preloaded
- Which `@font-face` rules are active

## Phase 2: Discover Actual Usage

Inspect the relevant source styles and runtime content to find:

1. **Characters in content** — every Unicode codepoint that appears in the rendered output.
2. **Weight / axis values** — every `font-weight`, `font-stretch`, `font-style` value used, including one-off overrides and bold-inside-italics.
3. **OpenType features** — any `font-feature-settings` or `font-variant-*` declarations.
4. **CSS side effects** — e.g. `hyphens: auto` requires U+00AD (soft hyphen) and U+2010 (hyphen).

## Phase 3: Subset & Optimize

For each font:

1. **Glyph coverage**: keep characters needed by static content, dynamic content, localization, and expected user input. Do not assume a fixed Latin range is sufficient.
2. **CJK**: preserve the current intended font coverage and fallback behavior.
3. **Variable axes**: limit ranges only after checking CSS, runtime values, and design needs.
4. **OpenType features**: preserve features that affect intended shaping or typography.
5. **Hinting**: consider removal only after measuring byte savings and checking rendering on supported platforms, especially Windows.

### OFL Reserved Font Name

Check the font license before modifying or redistributing it. If the license reserves a font name and the modified font may not use it, rename the modified font's internal names and update references as required by that license.

## Phase 4: Consider a Core and Extended Split

Split a font only when measurements show that separate ranges reduce bytes on representative pages without making the common path slower. A core/extended split is one possible design:

| File         | Contents                                | Loading                                                    |
| ------------ | --------------------------------------- | ---------------------------------------------------------- |
| **Core**     | Characters common to the measured pages | Preload only if it is needed early and the request is used |
| **Extended** | Less common required characters         | `@font-face` with an accurate `unicode-range`              |

Each file's `unicode-range` must correspond to its actual coverage. Check that overlap and fallback do not trigger duplicate downloads or unexpected rendering.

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
4. **Rerun instructions** — the project's reproducible way to regenerate optimized fonts from the source files, if files were generated.

## Future Optimizations (Out of Scope)

These are worth considering later but are **not part of this skill's execution**:

- Embedding the core font inline in the global stylesheet (base64 in CSS, eliminates one round-trip).
- Precaching extended font files after `requestIdleCallback`.

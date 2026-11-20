---

name: typography-rules
description: Enforce CSS typography conventions for clean, stable text rendering. Covers heading hierarchy through size and weight (no uppercase, no letter-spacing), tabular numbers, text-box-trim, text-wrap balance and pretty, opacity rules, and section structure. Use when the user asks to review typography, fix text styles, enforce typographic consistency, or audit CSS text properties.
disable-model-invocation: true
---

# Typography Rules

A strict set of CSS typography conventions. Apply these when writing or reviewing any component's text styles.

## Heading Hierarchy

Hierarchy comes from **size and weight only**. Do not use other mechanisms to create visual hierarchy.

| Allowed       | Not allowed                   | Reason                                                              |
| ------------- | ----------------------------- | ------------------------------------------------------------------- |
| `font-size`   | `text-transform: uppercase`   | Uppercase destroys word shapes and slows reading                    |
| `font-weight` | `letter-spacing`              | Handled by the font's optical sizing axis; manual spacing fights it |
| --            | Eyebrow labels above headings | A section starts with its title, not a category label               |

```css
/* BAD */
.section-label {
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-size: 0.75rem;
}
.section-title {
  font-size: 1.5rem;
}

/* GOOD */
.section-title {
  font-size: 1.5rem;
  font-weight: 600;
}
```

## Markdown Parity

Markdown content uses the same styles and colors as the rest of the UI. No special "markdown" theme, no distinct color palette, no different font stack. Rendered markdown should be visually indistinguishable from hand-coded prose.

## Text Color: Foreground or Muted

Text is either full foreground or a muted variant. Never use opacity to create intermediate text colors.

```css
/* BAD: opacity creates inconsistent contrast across backgrounds */
.subtle-text {
  opacity: 0.6;
}

/* GOOD: explicit muted color that is contrast-checked */
.subtle-text {
  color: var(--color-text-muted);
}
```

Why: opacity interacts with the background, producing different contrast ratios on different surfaces. A named muted color can be checked against WCAG contrast requirements once and trusted everywhere.

## Tabular Numbers

Any number that can change (counters, prices, timers, table columns, progress indicators) must use `font-variant-numeric: tabular-nums` so every digit is the same width. This prevents surrounding text from jumping when values update.

```css
.price,
.counter,
.timer,
.table-cell--numeric {
  font-variant-numeric: tabular-nums;
}
```

### When NOT to use tabular-nums

Static prose numbers in body text (e.g., "the 3 principles") do not need tabular figures. Only apply to numbers that change or align in columns.

## Text Box Trim

Labels and UI elements use `text-box-trim` (where supported) to remove the extra space above and below the text, so the padding you set is the space you see.

```css
.label,
.button,
.badge,
.tag {
  text-box: trim-both cap alphabetic;
}
```

This trims the leading above the cap height and below the alphabetic baseline. The result: a 32px-tall button with `padding-block: 8px` gives exactly 8px of visible space above and below the text, not 8px plus the font's built-in line-gap.

### Fallback

`text-box-trim` is not yet supported in all browsers. Provide a fallback that approximates the trim:

```css
.label {
  text-box: trim-both cap alphabetic;
  /* fallback for browsers without support */
  line-height: 1;
  padding-block: 0.5em;
}
```

## Text Wrap: Balance and Pretty

### Headings: `text-wrap: balance`

Headings use `text-wrap: balance` so their lines come out roughly even in length. This prevents a heading from having one very long line followed by a single orphan word.

```css
h1,
h2,
h3,
h4,
h5,
h6 {
  text-wrap: balance;
}
```

### Paragraphs: `text-wrap: pretty`

Body text uses `text-wrap: pretty` to avoid orphans (a lone word on the last line of a paragraph).

```css
p,
li,
blockquote {
  text-wrap: pretty;
}
```

### When to skip

Do not apply `text-wrap: balance` to long paragraphs -- it is designed for short blocks (headings, captions, pull quotes). Browsers may ignore it on text longer than a few lines anyway.

## Audit Checklist

- [ ] No `text-transform: uppercase` anywhere
- [ ] No manual `letter-spacing` on text (font's optical sizing handles it)
- [ ] No eyebrow labels before section headings
- [ ] Markdown content uses the same styles as the rest of the UI
- [ ] No `opacity` on text elements for color variation -- use a named muted color
- [ ] All changing/tabular numbers use `font-variant-numeric: tabular-nums`
- [ ] Labels and buttons use `text-box: trim-both cap alphabetic` (with fallback)
- [ ] All headings use `text-wrap: balance`
- [ ] All paragraphs use `text-wrap: pretty`

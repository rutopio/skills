---

name: typography-rules
description: Review CSS typography for readable hierarchy, stable numbers, text color, wrapping, and text-box trimming. Use when asked to audit or refine text styles in a web interface.
---

# Typography Rules

A typography review guide for projects that use these conventions. Apply it when the user asks for typography work, and preserve the project's established design choices where they differ.

## Heading Hierarchy

Prefer clear size and weight hierarchy. Use uppercase, letter spacing, or eyebrow labels only when they serve a deliberate design or content purpose; check readability and consistency.

| Prefer        | Review carefully              | Reason                                                |
| ------------- | ----------------------------- | ----------------------------------------------------- |
| `font-size`   | `text-transform: uppercase`   | All caps can slow reading in long labels              |
| `font-weight` | Excessive `letter-spacing`    | Spacing needs checking with the actual font           |
| Clear titles  | Eyebrow labels above headings | Extra labels may duplicate the heading or add clutter |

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

Prefer explicit foreground and muted colors for text. Opacity can change contrast across backgrounds, so verify it on every surface where it is used.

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

Why: opacity interacts with the background, producing different contrast ratios on different surfaces. A named muted color still needs checking on each surface where it appears.

## Tabular Numbers

Numbers that change in a fixed-width space, or align in columns, benefit from `font-variant-numeric: tabular-nums` so digits take equal width. This prevents surrounding text from jumping when values update.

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

Consider `text-box` trimming for labels and controls when supported and visually helpful. Check alignment and control height with the actual font and browser.

```css
.label,
.button,
.badge,
.tag {
  text-box: trim-both cap alphabetic;
}
```

This can trim leading above the cap height and below the alphabetic baseline. It does not guarantee a specific visible padding or control height across fonts and browsers.

### Fallback

`text-box` is not supported everywhere. Define a usable base style first, then add trimming only where supported:

```css
.label {
  line-height: 1.2;
  padding-block: 0.5em;
}

@supports (text-box: trim-both cap alphabetic) {
  .label {
    text-box: trim-both cap alphabetic;
  }
}
```

Check the resulting height in both cases; `line-height` and padding remain active in supporting browsers.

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

- [ ] Uppercase, letter spacing, and eyebrow labels are intentional and readable
- [ ] Markdown content uses the same styles as the rest of the UI
- [ ] Text colors meet contrast needs on their actual backgrounds
- [ ] Aligned or changing numbers use tabular figures where visual stability needs them
- [ ] Any `text-box` trimming has a usable fallback and verified control height
- [ ] Short headings use `text-wrap: balance` where it improves wrapping
- [ ] Paragraphs use `text-wrap: pretty` where it improves wrapping without unwanted layout effects

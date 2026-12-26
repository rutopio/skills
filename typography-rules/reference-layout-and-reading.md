# Layout and Reading

Spacing, measure, line height, type scale, and font choice. The values are starting points: check them with the actual font, content, and viewport.

Source: concepts and example values are summarized from [Cuvii's typography notes](https://cuvii.dev/notes/zh/typography/) (in Chinese).

## Contents

- Hierarchy through spacing
- Measure and line height
- Letter spacing and kerning
- Typographic color
- Line breaks and alignment
- Type scale
- Choosing fonts
- Matching visual size

## Hierarchy Through Spacing

Use the fewest signals that make the hierarchy clear. Spacing and indentation often do it without changing size, weight, or color. Stacking every signal makes everything look emphasized.

- Put more space above a heading than below it, so it belongs to the text it introduces. Example: 22px above and 6px below a 15px subheading.
- Keep space inside a group smaller than space between groups. Example: 4px between a setting's name and description, 24px between settings.
- Separate groups with space before reaching for divider lines.

Blur or shrink the page until the text is unreadable. Titles, body text, and section breaks should still be distinguishable.

## Measure and Line Height

| Text                      | Starting measure                                             |
| ------------------------- | ------------------------------------------------------------ |
| Latin long-form text      | `45ch` to `65ch`, or two to three lowercase alphabets a line |
| Chinese long-form text    | About `40ic`, or 40 characters a line                        |
| Figures, tables, and code | May be wider than the text column                            |

These limits are for text people read at length. In dense product UI, follow the page container instead of adding a max width to every text element.

- Use `ch` or `ic` so the measure scales with font size.
- Use a unitless `line-height` so it scales with font size.
- Increase line height as lines get longer, so the eye can find the next line.
- Start body text around 1.5 and make large headings tighter.
- Check that tight line heights do not clip descenders (g, j, p, q, y) inside `overflow: hidden`.

## Letter Spacing and Kerning

- Large headings: tighten slightly, for example `-0.03em` at 48px.
- Body text: stay at or near the font's default.
- Small uppercase labels, if the design uses them: open up slightly, for example `0.09em` at 11px.
- Use `em` so spacing scales with font size.
- Leave kerning on. Adjust a single letter pair by hand only in fixed display text, such as a logo or hero title.

## Typographic Color

Typographic color is how dark a block of text looks overall. It depends on weight, letter spacing, and line height as well as text color.

If body text looks too heavy, adjust line height first, then letter spacing, then weight, before lightening the color. Variable fonts allow in-between weights, such as 450.

`-webkit-font-smoothing: antialiased` makes text look thinner on macOS only. Choose it deliberately, and compare light and dark backgrounds before adjusting weights.

## Line Breaks and Alignment

- Left-align by default. A slightly uneven right edge is normal; look for deep notches or lines that form a staircase.
- Justified text can open wide gaps between words, especially in narrow columns. When a line looks loose, check the line before it, because its breaks may be the cause.
- Join words that must stay together with a non-breaking space instead of forcing a `<br>`, which fails at other widths. Use it for values and units, such as `128&nbsp;GB`.
- Break landing page headings by meaning when lines hold separate phrases or sentences, even if their lengths differ. Otherwise use `text-wrap: balance`.
- For fixed editorial text that needs finer control, consider a paragraph-level line breaking tool, such as Good Rag for left-aligned text or Justif for justified text.

## Type Scale

Match the number of steps to the density of the interface.

- Dense product UI may need steps only 1–2px apart. A starting set is 11, 13, 14, and 15px, adjusted to the content.
- Content pages usually need fewer steps with larger differences.
- Give each step a job, such as label, metadata, panel title, or body. Remove steps without one.
- Pair each size with its own line height: compact for text people scan, looser for text people read.

Check that the smallest sizes remain readable, and that text still works when the user zooms or enlarges it.

## Choosing Fonts

Test a font with the project's real content, sizes, and colors. Specimen pages show large, short headlines that say little about body or UI text.

- Check that `I`, `l`, and `1` differ, and that `rn` does not read as `m` at small sizes.
- Compare density, weight, and hierarchy across a whole page, not one line.
- Use monospace for code, shortcuts, and version numbers that need alignment.
- For product UI, Inter and Geist are reasonable starting points. Check the license of any font before using it.

## Matching Visual Size

Font size sets the em square, not the visible letter size. Fonts with a taller x-height look larger at the same `font-size`.

- When mixing fonts, match x-heights by adjusting the size of one font, or with `font-size-adjust`.
- Inline code often looks too large and heavy beside body text. Reduce it slightly, for example 14px beside 16px, using `em` so it scales.

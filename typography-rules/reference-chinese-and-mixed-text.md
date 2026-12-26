# Chinese and Mixed Text

Rules for Chinese text and for Chinese mixed with Latin letters or numbers. For measure, line height, and type scale, see [reference-layout-and-reading.md](reference-layout-and-reading.md).

Source: concepts and example values are summarized from [Cuvii's typography notes](https://cuvii.dev/notes/zh/typography/) (in Chinese).

## Matching Latin and Chinese Fonts

Latin letters from a separate font often look too small, too low, or too heavy beside Chinese characters at the same `font-size`.

1. First compare with the Latin glyphs built into the Chinese font. They may already be balanced.
2. If a separate Latin font is used, enlarge it slightly or reduce the Chinese slightly.
3. If the enlarged letters look too heavy, lower their weight a little.

List the Latin font before the Chinese font in `font-family` so each script uses the intended glyphs. To resize only one script, set `size-adjust` in that font's `@font-face`.

## Spacing Between Scripts

Leave a small gap between Chinese characters and adjacent Latin letters or numbers, no wider than a quarter of a Chinese character.

```css
:root {
  text-autospace: normal;
}
```

- `text-autospace` adds the gap visually, without changing the content or copied text. Check support in the project's target browsers; unsupported browsers show no gap.
- Typed spaces work everywhere, but their width depends on the font and they become part of the content.
- Pick one approach per project. Do not strip existing spaces from content unless asked.

## Full-Width Punctuation

Marks such as `。` occupy a full character width but fill only part of it, so a centered heading that ends with one looks shifted to the left. Omit the final mark if the style allows it. For fixed text, exclude it from the centered width, for example with a `-0.5em` inline-end margin on the mark, and check the result by eye.

## Line Breaks

Chinese can break between almost any two characters, which may split a word across lines.

- **Fixed headings and marketing copy**: wrap words that must not split in `white-space: nowrap`. Review wide, medium, and narrow layouts from the first line down, because each fix changes the lines after it. Remove protections that are no longer needed.
- **Lists, user content, and other changing text**: keep the browser's default breaking. Too many protected words leave large gaps on narrow screens.
- Keep numbers and their units together with a non-breaking space.

## Font Loading

Chinese fonts can be several megabytes or more, so do not load a full font by default. Use `optimize-web-fonts` for subsetting and `unicode-range` splitting.

One character is enough to download its whole slice. For isolated characters, such as the language switcher on an English page, use a system font or an SVG with an accessible name.

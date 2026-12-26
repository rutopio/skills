---

name: optical-icon-alignment
description: Balance the visual weight of an icon set with a Gaussian blur test, per-icon scale and offset compensation, and stroke or color matching to adjacent text. Use when icons look uneven in size, off-center, or too heavy next to their labels, or when asked for optical alignment of icons.
---

# Optical Icon Alignment

Align icons by how heavy and centered they look, not by their container boxes. Icons with identical bounding boxes can still look mismatched because their shapes fill the box differently.

## 1. Blur Test

Render the whole set together at its real display size, on its real background. Apply the same Gaussian blur to every icon and take a screenshot.

```css
/* Temporary: remove after the audit */
.icon-set svg {
  filter: blur(4px);
}
```

Start with a radius of about 15–20% of the icon size. Increase it until details disappear and each icon reads as a single blob. Compare the blobs for:

- **Mass**: does one look larger or darker than the rest?
- **Center of gravity**: does one sit higher, lower, or to one side?

Record the outliers before changing anything.

## 2. Compensate Each Icon

Adjust icons individually. Use these ranges as starting points and let the blur test decide the final value. Leave icons that already look balanced at `1`.

| Shape                                         | Adjustment                         |
| --------------------------------------------- | ---------------------------------- |
| Solid squares, closed outlines                | Scale down to about 0.88–0.94      |
| Thin, pointed, diagonal, or radiating shapes  | Scale up to about 1.05–1.18        |
| Center of gravity clearly too high or too low | Shift 1–2px in the other direction |

- Transform the glyph, not its container, so layout and hit areas stay the same.
- Check that enlarged icons are not clipped by the `viewBox` or an `overflow: hidden` parent.
- Keep the values in one place, such as the icon component or a map keyed by icon name, so every use of an icon gets the same correction.

## 3. Match the Adjacent Text

Remove the blur and compare each icon's stroke width and color with the weight of the text beside it. If the icons look too dark or heavy:

1. Reduce `stroke-width`.
2. If that is not enough, or the icon is filled, slightly lower the color contrast. Use the project's color tokens and keep meaningful icons at 3:1 or more against the background.

Scaling an icon also scales its stroke. Where the difference is visible, divide `stroke-width` by the icon's scale so strokes stay consistent across the set.

## 4. Verify

1. Reapply the same blur radius and take another screenshot. Compare it with the first one.
2. If an icon still stands out, return to step 2 for that icon only.
3. Remove the blur and check the sharp icons at real size, including any other sizes, themes, or active states in use.
4. Confirm that no temporary blur styles remain in the code.

The goal is a roughly even visual weight across the set, not identical measurements.

## Deliverables

- Before and after screenshots, both blurred and sharp.
- A table of adjusted icons with scale, offset, stroke or color change, and the reason.

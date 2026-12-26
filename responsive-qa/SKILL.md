---

name: responsive-qa
description: Interactive browser QA pass across viewport widths, touch emulation, and throttled connections. Fix visual and interaction bugs, capture before and after screenshots, and report a summary. Use when testing responsiveness, mobile readiness, or cross-device behavior in the browser.
---

# Responsive QA

Test the requested pages in the browser at different widths, with touch emulation, and on a throttled 3G connection. Fix anything that looks broken or feels off. Save a before and after screenshot for every fix and send me a summary afterwards.

## Setup

### Viewport Widths

Test at these widths unless the project defines its own breakpoints:

| Label   | Width  | Represents                |
| ------- | ------ | ------------------------- |
| Phone   | 375px  | iPhone SE / small Android |
| Tablet  | 768px  | iPad portrait             |
| Desktop | 1440px | Standard laptop / monitor |

Add 320px if the project supports very small devices.

### Touch Emulation

Enable touch emulation when testing phone and tablet widths. Check:

- Tap targets are at least 48 × 48 CSS pixels (or the project's minimum).
- Hover-only interactions have a touch-friendly alternative.
- No tooltips or dropdowns that require a mouse hover to appear.
- Scroll and swipe gestures work as expected.

### Mobile Viewport Units

Mobile browser toolbars expand and collapse, so the visible height changes. Check full-height sections, sheets, menus, and sticky footers in both toolbar states.

| Unit  | Height it measures                    | Use for                                                        |
| ----- | ------------------------------------- | -------------------------------------------------------------- |
| `vh`  | Same as `lvh` on mobile               | Avoid for full-height mobile layouts                           |
| `svh` | Toolbars expanded (smallest)          | Content that must be fully visible on load, such as a hero     |
| `lvh` | Toolbars collapsed (largest)          | Backgrounds that may extend behind the toolbar                 |
| `dvh` | Current height, changes with toolbars | Overlays and app shells that must always fill the visible area |

- `100vh` can push bottom buttons behind the toolbar. Replace it with `svh` or `dvh`, and keep a `vh` fallback line before it if older browsers are supported.
- `dvh` resizes elements as the toolbar moves, which can make content jump during scrolling. Prefer `svh` for in-flow content.
- These units do not reliably account for the on-screen keyboard. Test forms with it open.
- Desktop emulation does not reproduce moving toolbars. Confirm on a real device or simulator, or report it as not verified.

### Network Throttling

Throttle to a slow 3G profile (roughly 400 kbps down, 400 ms RTT) and check:

- The page is usable before all assets finish loading.
- Loading states appear where the user would otherwise see a blank area.
- No layout shift when late-arriving content fills in.
- Images and fonts do not block the critical rendering path unreasonably.

## Testing Workflow

For each page in scope:

1. **Desktop first** — load at 1440px, scan for obvious issues, then resize down through each breakpoint.
2. **Phone with touch** — switch to 375px with touch emulation enabled, interact with all controls.
3. **Throttled** — enable 3G throttling and reload at 375px. Observe loading behavior.

At each stage, look for:

- Horizontal overflow or content clipped outside the viewport.
- Full-height sections or bottom controls hidden behind mobile browser toolbars.
- Text too small to read or too large for its container.
- Overlapping elements, broken alignment, or collapsed layouts.
- Interactive controls that are unreachable, too small, or obscured.
- Images that are visibly wrong — stretched, cropped, missing, or oversized.
- Animations or transitions that stutter, flash, or misfire.
- Anything that feels off even if it is not technically broken.

## Fix Loop

For every issue found:

1. **Screenshot before** — capture the broken state at the relevant width and conditions.
2. **Fix** — make the smallest change that resolves the issue.
3. **Screenshot after** — capture the same view to confirm the fix.
4. **Note** — record the issue, the fix, and the affected viewport(s).

Keep fixes scoped. Fix what is broken; do not redesign.

## Summary

After all fixes, deliver a summary containing:

1. **Pages tested** and the viewports and conditions used.
2. **Issues found and fixed** — each with:
   - description of the problem
   - before screenshot
   - after screenshot
   - what was changed (files, lines, CSS properties)
3. **Issues found but not fixed** — anything that requires a design decision, backend change, or falls outside the current scope.
4. **Clean passes** — pages or viewports where nothing was wrong.

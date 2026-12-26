---

name: layout-shift-audit
description: Find and fix layout shifts across an app, both on load and after interaction, using a slow uncached connection at mobile and desktop widths, with before and after videos of every fix. Use when content jumps, buttons move before a click, text changes width as numbers update, CLS is poor, or the user asks for a layout stability audit.
---

# Layout Shift Audit

Find every visible jump, fix its cause, and prove on video that it is gone. Cover every page in the app unless the user narrows the scope.

For skeleton measurement and sizing, use `skeleton-ui-audit`. For general visual and touch bugs, use `responsive-qa`.

## 1. Set Up

List every route and the main user flows before testing. Include signed-in pages and pages that need data.

Test each page at 375px and 1440px, or at the project's own mobile and desktop widths, with the cache disabled and a slow 3G connection. Layout shift entries and the network controls below need Chromium.

```js
const context = await browser.newContext({
  viewport: { width: 375, height: 812 },
  recordVideo: { dir: "layout-shifts/before", size: { width: 375, height: 812 } },
});
const page = await context.newPage();

const cdp = await context.newCDPSession(page);
await cdp.send("Network.enable");
await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
await cdp.send("Network.emulateNetworkConditions", {
  offline: false,
  latency: 400,
  downloadThroughput: (400 * 1024) / 8,
  uploadThroughput: (400 * 1024) / 8,
});

await page.addInitScript(() => {
  window.__shifts = [];
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      window.__shifts.push({
        time: entry.startTime,
        value: entry.value,
        afterInput: entry.hadRecentInput,
        sources: entry.sources.map(({ node, previousRect, currentRect }) => ({
          element: node?.nodeType === 1 ? node.outerHTML.slice(0, 120) : node?.textContent?.slice(0, 120),
          from: previousRect.toJSON(),
          to: currentRect.toJSON(),
        })),
      });
    }
  }).observe({ type: "layout-shift", buffered: true });
});
```

Read `window.__shifts` before leaving each page, because a full navigation resets it. Close the context to save the video.

## 2. Record Shifts on Load

Load each page and watch until fonts, images, and data have all arrived. Record:

- Content that jumps when a font, image, embed, or data response arrives.
- Buttons and links that move just before the user can click them.
- Text or controls that change width when a number updates.

Do not rely on the CLS score alone. The browser does not report an element that only changes size, or very small movements. Compare video frames or element positions to catch these.

## 3. Record Shifts After Interaction

Click through the main flows at both widths. Check opening menus and dialogs, switching tabs, filtering, submitting forms, showing validation errors, loading more items, and hover, focus, and selected states.

Include entries where `afterInput` is `true`. CLS ignores shifts within 500ms of a click or key press, but users still see them. Content that moves because the user asked for it, such as an accordion opening, is expected. Unrelated content or the clicked control moving is not.

For each shift, log the page, width, trigger, element that moved, distance, and cause. The element that moved is often not the cause: look for what changed size or was inserted before it.

## 4. Fix the Cause

| Cause                              | Fix                                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| Image, video, or embed loads       | Set `width` and `height`, or `aspect-ratio`                                                     |
| Web font replaces the fallback     | Match fallback metrics with `size-adjust` and the `ascent`, `descent`, and `line-gap` overrides |
| Data arrives                       | Reserve space, or use a skeleton the same size as the content it stands in for                  |
| Number updates                     | Use `font-variant-numeric: tabular-nums`, and reserve width if the digit count can change       |
| Banner, error, or late UI inserted | Reserve its space or overlay it without covering content                                        |
| Button label or spinner swaps      | Keep the button at the size of its largest state                                                |
| Hover or selected state            | Keep border width and font weight constant; change color, or use `outline` or `box-shadow`      |
| Scrollbar appears or disappears    | Use `scrollbar-gutter: stable`                                                                  |

Do not hide the symptom with a delay, a fade, a full-page spinner, or `overflow: hidden`. Fix shared components at the source, then recheck every page that uses them.

## 5. Verify

For every fix, repeat the same page, width, network profile, and steps. Record a before and after video of the same moment, and confirm that:

- The recorded shift is gone from both the video and the measurements.
- The fix works at the other width.
- The reserved space does not leave a noticeable gap when content is short, empty, or fails to load.

Capture the before video before changing any code.

## Deliverables

- A list of changes: page and width, what jumped, its cause, what changed, and why.
- Before and after videos for each fix.
- Shifts not fixed, with the reason, such as third-party content or a design decision.
- Pages and flows that were clean, and any that could not be tested.

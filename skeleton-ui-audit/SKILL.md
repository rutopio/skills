---

name: skeleton-ui-audit
description: Audit and size skeleton/placeholder UIs so loading states show correctly shaped placeholders instead of blank screens or layout shifts. Measures real loaded UIs with Playwright, then sizes skeleton components to match. Use when the user asks to audit skeletons, fix loading states, add placeholder UIs, stop content jumping when it replaces a skeleton, or improve perceived performance.
---

# Skeleton UI Audit

Skeleton screens can show the expected content shape during a noticeable wait. Match them to the loading experience and layout needs; other feedback may be more suitable when the content shape is unknown or the wait is brief.

Measure loading states in the requested scope, then choose a skeleton, reserved space, progress indicator, or immediate content according to the wait and layout behavior.

## Why Skeletons Matter

- **Useful feedback** -- show a loading indicator when the wait is noticeable and the user needs to know what is happening.
- **Stable layout** -- reserve space for content that would otherwise move surrounding elements.
- **Appropriate detail** -- use a skeleton when the eventual structure is predictable; a spinner or progress message may fit an unknown or short operation better.

## Phase 1: Inventory

Identify asynchronous components or pages in the requested scope:

- API-driven content (lists, cards, profiles, feeds)
- Images and media
- Route-level lazy loading (code-split pages)
- Third-party embeds (maps, charts, iframes)
- Authentication-gated content

For each, note whether it currently has a skeleton, a spinner, a blank state, or nothing at all.

## Phase 2: Measure Real UIs with Playwright

Capture the actual dimensions of loaded components in every meaningful state.

```typescript
import { test, expect } from "@playwright/test";

test("measure component dimensions", async ({ page }) => {
  await page.goto("/target-page");
  await page.waitForSelector("[data-testid='content-card']");

  const boxes = await page.$$eval("[data-testid='content-card']", (els) =>
    els.map((el) => {
      const rect = el.getBoundingClientRect();
      return {
        width: rect.width,
        height: rect.height,
        children: Array.from(el.children).map((child) => ({
          tag: child.tagName,
          width: child.getBoundingClientRect().width,
          height: child.getBoundingClientRect().height,
        })),
      };
    }),
  );

  console.log(JSON.stringify(boxes, null, 2));
});
```

Measure at multiple viewport widths (375px, 768px, 1440px) to capture responsive behavior.

### States to Measure

- **Empty** -- zero items (should show an empty-state message, not a skeleton)
- **Single item** -- minimum content
- **Typical** -- average number of items and text length
- **Maximum** -- long text, many items, edge-case data
- **Error** -- failed fetch (should show error UI, not a frozen skeleton)

## Phase 3: Size Skeletons to Match

For each component, build a skeleton that matches the measured dimensions:

```tsx
function CardSkeleton() {
  return (
    <div className="card-skeleton" style={{ width: "100%", height: 180 }}>
      {/* image placeholder */}
      <div className="skeleton-block" style={{ height: 120 }} />
      {/* title line */}
      <div className="skeleton-line" style={{ width: "70%", height: 16 }} />
      {/* subtitle line */}
      <div className="skeleton-line" style={{ width: "50%", height: 14 }} />
    </div>
  );
}
```

### Sizing Rules

- Match the **layout footprint** closely enough to avoid noticeable movement; exact dimensions may be impossible for variable content.
- Match the **number and rough size** of inner elements (lines of text, image blocks, action bars).
- Use the **same responsive breakpoints** so the skeleton reflows identically to the real content.
- Use the layout system's natural sizing where possible; rounding alone does not guarantee a stable layout.
- If the real content has variable height (e.g., different text lengths), size the skeleton to the **typical** case.

## Phase 4: Validate

### Visual Comparison

Take screenshots of:

1. The skeleton while loading.
2. The real content after loading.

Overlay them and check whether the transition moves surrounding content. A dimension difference does not always contribute to CLS.

### Automated Layout Check

If a loading transition has caused a measurable shift, collect layout-shift entries during a controlled slow response. Start observation before the loading state resolves, wait for the real content, and compare the affected element positions. A fixed timeout or a whole-page CLS score alone does not prove that the skeleton transition caused the shift.

### Checklist

- [ ] Noticeable waits provide appropriate feedback
- [ ] Layout footprints remain stable at relevant breakpoints
- [ ] The loading transition does not create an avoidable layout shift
- [ ] Empty states show a message, not a skeleton
- [ ] Error states show an error UI, not a frozen skeleton
- [ ] If a skeleton animates, it respects `prefers-reduced-motion`

## Deliverables

Report the loading states inspected, changes made, and observed layout behavior. Include dimensions, screenshots, and CLS measurements when they were needed to verify a specific change.

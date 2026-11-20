---

name: skeleton-ui-audit
description: Audit and size skeleton/placeholder UIs so loading states show correctly shaped placeholders instead of blank screens or layout shifts. Measures real loaded UIs with Playwright, then sizes skeleton components to match. Use when the user asks to audit skeletons, fix loading states, add placeholder UIs, prevent layout shift during loading, or improve perceived performance.
disable-model-invocation: true
---

# Skeleton UI Audit

Skeleton screens show placeholder shapes that mirror the real content while it loads. Done right, they eliminate blank flashes, reduce perceived load time, and prevent cumulative layout shift (CLS). Done wrong -- or not at all -- the user stares at an empty screen or sees content jump into place.

This skill measures the real loaded UI, then ensures every skeleton component matches it in size and structure.

## Why Skeletons Matter

- **No blank states** -- a loading screen should never be empty. Skeleton placeholders tell the user "content is coming" and roughly what it will look like.
- **Zero layout shift** -- if the skeleton is the same dimensions as the real content, nothing jumps when data arrives.
- **Perceived speed** -- users perceive skeleton screens as faster than spinners or blank pages, even with the same actual load time.

## Phase 1: Inventory

Identify every component or page that loads asynchronously:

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

- Match the **outer dimensions** (width, height, padding, margin) of the real component exactly.
- Match the **number and rough size** of inner elements (lines of text, image blocks, action bars).
- Use the **same responsive breakpoints** so the skeleton reflows identically to the real content.
- Round dimensions to avoid sub-pixel mismatches that cause 1px CLS.
- If the real content has variable height (e.g., different text lengths), size the skeleton to the **typical** case.

## Phase 4: Validate

### Visual Comparison

Take screenshots of:

1. The skeleton while loading.
2. The real content after loading.

Overlay them and confirm the skeleton occupies the same bounding box. Any dimension mismatch is a CLS source.

### Automated CLS Check

```typescript
test("skeleton causes no layout shift", async ({ page }) => {
  await page.goto("/target-page");

  const cls = await page.evaluate(
    () =>
      new Promise<number>((resolve) => {
        let shift = 0;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!(entry as any).hadRecentInput) {
              shift += (entry as any).value;
            }
          }
        });
        observer.observe({ type: "layout-shift", buffered: true });
        setTimeout(() => {
          observer.disconnect();
          resolve(shift);
        }, 5000);
      }),
  );

  expect(cls).toBeLessThan(0.1);
});
```

### Checklist

- [ ] Every async component has a skeleton (no blank loading states)
- [ ] Skeleton dimensions match the loaded UI at every breakpoint
- [ ] CLS < 0.1 when transitioning from skeleton to real content
- [ ] Empty states show a message, not a skeleton
- [ ] Error states show an error UI, not a frozen skeleton
- [ ] Skeleton animation (pulse/wave) is present and uses `prefers-reduced-motion` to disable for users who opt out

## Deliverables

1. Inventory table: component, current loading state, action needed.
2. Measured dimensions per component per viewport.
3. Skeleton components built or updated.
4. CLS before and after.
5. Screenshots of skeleton vs loaded state at each breakpoint.

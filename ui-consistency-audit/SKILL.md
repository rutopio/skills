---

name: ui-consistency-audit
description: Audit an existing interface for inconsistent spacing, color, type, icons, borders, and component states, then define tighter design tokens and redesign to match. Use when asked to polish or unify a UI, enforce a 4/8pt spacing scale, remove arbitrary values, upgrade design tokens, or deliver a redesign with spacing, type, and icon specs.
---

# UI Consistency Audit

Find where the interface disagrees with itself, fix the system behind it, then apply that system everywhere. The result should feel obvious rather than designed.

Follow the project's documented design system where it differs from the defaults here. Undocumented habits in the code are findings, not rules.

## 1. Inventory

Collect the values in use from the code and from the rendered screens, with how often and where each appears:

- **Components**: duplicates, near-duplicates, and one-off variants.
- **Color**: near-identical shades, raw values that bypass tokens, and one color used for different meanings.
- **Spacing**: padding, margin, gap, and fixed sizes that are off the scale.
- **Type**: every combination of size, weight, and line height.
- **Shape**: border widths and colors, corner radii, and shadows.
- **Icons**: libraries, sizes, stroke widths, and mixed filled and outlined styles.
- **States**: default, hover, focus, active, selected, disabled, loading, and error, for each interactive component.
- **Hierarchy**: elements of equal importance that look different, and elements of different importance that look the same.

Check alignment on the rendered page, not only in the code.

## 2. Tighten the System

Propose concrete token changes, each with its current values, new value, and reason. Prefer merging values to adding them. Extend the project's existing token format and names.

### Spacing

Use only 4, 8, 12, 16, 24, 32, and 48. Replace every arbitrary value with the step that keeps the grouping clear, not automatically the nearest one. If page-level sections need more than 48, add one named token that is a multiple of 8.

The scale does not apply to:

- Border and outline widths.
- Optical corrections to icons and text, which should be kept in one place and explained.
- Sizes set by content, such as reading width, media, and fluid layout.

### Other tokens

- **Type**: a small scale in which each step has a size, weight, line height, and one clear job.
- **Color**: name tokens by role, such as text, muted text, surface, border, and danger.
- **Radius and elevation**: a few steps each, assigned by component type or layer. Make a nested corner radius the outer radius minus the padding between them, with a minimum of 0.
- **Variants**: keep only those with a distinct purpose. Replace one-off overrides with a variant or remove them.
- **States**: define each state once and share it across components. Keep focus visible, and do not signal a state by color alone.
- **Icons**: one library and style, with a fixed set of sizes and stroke widths.

Use `typography-rules` for type decisions and `optical-icon-alignment` when icons at the same size look uneven.

## 3. Redesign

1. Apply `minimal-ui`, including its usability checks, to decide what to remove. Cut before restyling: fewer elements, each doing more.
2. For a large redesign, follow the `minimal-ui` process and let the user choose a direction before coding.
3. Change tokens first, then shared components, then individual screens. Update all sibling screens.
4. Remove the tokens, variants, and styles that nothing uses any more.
5. Where the project has linting, add a rule that rejects raw values outside the tokens, so the drift does not return.

## 4. Verify

- Search again for off-scale and raw values. Fix or explain each one left.
- Compare before and after screenshots at mobile and desktop widths, in every supported theme.
- Check every state of each changed component, and check text contrast.

## Deliverables

- The main changes, each with before, after, and the reason. Include what was removed.
- The updated spacing, type, and icon specs, plus any changed color, radius, shadow, and state tokens.
- The redesigned screens, with before and after screenshots.
- Remaining exceptions and decisions that need the user.

When only a review is requested, deliver the findings and proposed specs without changing the code.

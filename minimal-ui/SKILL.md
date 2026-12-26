---

name: minimal-ui
description: Rules for building and reviewing minimal product UI, covering interface copy, visual noise, layout, interaction behavior, component consistency, and the redesign process. Use when creating, redesigning, simplifying, or critiquing an app screen, page, dashboard, form, or component, or when a UI feels busy, wordy, or cluttered.
---

# Minimal UI

Make each screen as minimal as reasonably possible. A page should not feel busy or overwhelm the user with text or controls. When unsure whether something belongs, remove it.

These rules are deliberately strict. Where `typography-rules` or `skeleton-ui-audit` leaves a choice open, such as eyebrow labels or empty states, follow this skill for product UI. Explicit user instructions and the project's documented design system take precedence.

## Text

- Delete all text the user can act without. Do not over-explain, especially with sublabels.
- Use words customers understand, with one term per concept on every surface. Do not leak codebase details or technical jargon into the UI.
- Put helpful but secondary explanations in tooltips that also work with keyboard and touch, not in sublabels or walls of text.
- Show each fact once per page.
- Give each input one label. Add text below it only to show an error.
- Write plain, literal copy. No slogans, cute headings, or "X, not Y" phrasing.
- Name the exact action on buttons: "Create project", not "Submit".
- No eyebrow labels, zero-padded numbering ("01", "02"), or all caps.
- Never join words with separator characters (`word · word`, `a | b`). Use a layout that fits the content.

## Less UI

- Delete low-value data, such as unnecessary counts, timestamps, KPI tiles, and share bars, unless the user can act on it.
- Use the fewest borders possible, and never nest them.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice, never for the default case or plain metadata.
- Use color only for meaning.
- No glows, gradients, pulsing dots, or decorative icons.
- Never use `IconSparkles` or an equivalent sparkle icon. Pick an icon that matches the meaning.
- Hide a section that does not apply. Show an empty state with a call to action only when the user can add the missing data.

## Layout

- Use proximity: keep related items close together and put larger gaps between groups.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow widths.
- Give each view one dominant element as its visual anchor. Simple should not mean bland.
- Use the shared page container. Inside it, use the available width before wrapping or truncating, and do not add extra max widths to text.
- Align items exactly, and give sibling controls the same size.
- Prevent layout shift: reserve space for loading, hover, and selected states, and never change font weight on selection.

## Behavior

- Make the full row clickable, with a cue that is visible before hover.
- Show a summary first, and cap long lists with "Show more".
- Use one skeleton that matches the final layout. Never chain skeletons or flash an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views can be shared and survive a refresh.

## Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Show logos instead of words whenever possible for brands, dependencies, and integrations. Give each logo an accessible name.
- Use monospace only for literal machine text (code, commands, IDs) and for existing button and badge themes that already use it. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

## Process

1. Study the existing screen, its sibling pages, and the shared components. Look at Mobbin or an alternative for inspiration and best practices.
2. For a large redesign, draw about three structurally different options in the available design tool, such as Paper, Figma, or Subframe. Wait for the user to choose before coding.
3. Build the change with existing components.
4. Critique the rendered screen against the rules above, then delete more before showing it.
5. When removing UI, also remove the code it leaves unused, such as props, state, queries, endpoints, styles, and tests. Confirm nothing else uses it first.

When only a review is requested, report each problem with its location, the rule it breaks, and the smallest fix. Do not change the code.

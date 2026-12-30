---

name: minimal-ui
description: Rules for building and reviewing minimal product UI, covering interface copy, visual noise, layout, interaction behavior, motion, component consistency, and the redesign process. Use when creating, redesigning, simplifying, or critiquing an app screen, page, dashboard, form, onboarding flow, product demo, or component, or when a UI feels busy, wordy, or cluttered.
---

# Minimal UI

Make each screen as minimal as reasonably possible. A page should not feel busy or overwhelm the user with text or controls. When unsure whether something belongs, remove it. Keep complexity in the system, not in the interface. Working correctly is only the baseline.

These rules are deliberately strict. Where `typography-rules` or `skeleton-ui-audit` leaves a choice open, such as eyebrow labels or empty states, follow this skill for product UI. Explicit user instructions and the project's documented design system take precedence.

## Text

- Delete all text the user can act without. Do not over-explain, especially with sublabels.
- Use words customers understand, with one term per concept on every surface. Do not leak codebase details, internal architecture, or technical jargon into the UI.
- Put helpful but secondary explanations in tooltips that also work with keyboard and touch, not in sublabels or walls of text.
- Show each fact once per page.
- Give each input one label. Add text below it only to show an error.
- Write plain, literal copy that sounds like a person talking, with one idea per sentence. No slogans, cute headings, or "X, not Y" phrasing, and nothing that reads like a product spec, an engineering note, or a consulting report.
- Tell users the result, not the processing behind it. Mention background work only when they must wait, decide, or fix something.
- After editing, try to cut another 30%. If the meaning survives, keep cutting.
- Name the exact action on buttons: "Create project", not "Submit".
- No eyebrow labels, zero-padded numbering ("01", "02"), or all caps.
- Never join words with separator characters (`word · word`, `a | b`). Use a layout that fits the content.

## Less UI

- Delete low-value data, such as unnecessary counts, timestamps, KPI tiles, and share bars, unless the user can act on it.
- Use the fewest borders possible, and never nest them.
- Do not wrap everything in cards or put containers inside containers. Group with spacing first.
- No decorative small text, such as taglines, captions, or labels that carry no information.
- Never use a colored left border as an accent.
- Use a badge only for an exception the user must notice, never for the default case or plain metadata.
- Use color only for meaning. Shadows and gradients need a functional reason too, such as showing elevation or a scroll edge.
- No glows, pulsing dots, or decorative icons.
- Never use `IconSparkles` or an equivalent sparkle icon. Pick an icon that matches the meaning.
- Hide a section that does not apply. Show an empty state with a call to action only when the user can add the missing data.

## Layout

- Use proximity: keep related items close together and put larger gaps between groups.
- High information density is fine when the hierarchy is clear. Crowding is not.
- Put each control next to the thing it changes.
- Keep the main content above the fold on a 14-inch laptop, and check narrow widths.
- Give each view one dominant element as its visual anchor. Simple should not mean bland.
- Use the shared page container. Inside it, use the available width before wrapping or truncating, and do not add extra max widths to text.
- Align items exactly, and give sibling controls the same size.
- Prevent layout shift: reserve space for loading, hover, and selected states, and never change font weight on selection.

## Behavior

- Make the full row clickable, with a cue that is visible before hover.
- Respond to every user action immediately, even when the result takes longer.
- Show a summary first, and cap long lists with "Show more". Reveal secondary features when they are needed, not all at once.
- Give motion spatial continuity: an element enters from where it was triggered and leaves toward where it goes. Respect `prefers-reduced-motion`. For motion details, use `fluid-interfaces`.
- Keep everyday actions restrained. Save ceremony for rare, meaningful moments, such as finishing setup or reaching a milestone.
- Use one skeleton that matches the final layout. Never chain skeletons or flash an empty state while loading.
- Use one filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views can be shared and survive a refresh.

## Usability

Remove or fix anything that makes the user stop, interpret, or search. For each screen, check that:

- **Affordance**: controls look usable, and static elements do not look clickable.
- **Feedback**: every action shows what happened and what state the system is in now.
- **Constraints**: the interface prevents invalid actions instead of reporting them afterwards.
- **Mapping**: a control's position, direction, and order match what it affects.
- **Self-evidence**: a first-time user can tell what the page is for and what to do next without instructions.

## Consistency

- Use one design language across the whole product.
- To unify spacing, tokens, and component states across screens, use `ui-consistency-audit`.
- Reuse the existing component, and apply each change to all sibling pages.
- Show logos instead of words whenever possible for brands, dependencies, and integrations. Give each logo an accessible name.
- Use monospace only for literal machine text (code, commands, IDs) and for existing button and badge themes that already use it. Dropdown and menu options use the body font.
- Draw charts with straight lines and square marks. Always show isolated points.

## Process

The user leads product judgment and taste; the agent implements. Bring them real choices, with a recommendation, when a decision changes how the product feels or what it does. Settle routine details with the rules above.

1. Study the existing screen, its sibling pages, and the shared components. Look at Mobbin or an alternative for inspiration and best practices.
2. For a large redesign, draw about three structurally different options in the available design tool, such as Paper, Figma, or Subframe. Wait for the user to choose before coding.
3. Build the change with existing components.
4. Critique the rendered screen against the rules above, then delete more before showing it.
5. When removing UI, also remove the code it leaves unused, such as props, state, queries, endpoints, styles, and tests. Confirm nothing else uses it first.

For onboarding and demos:

- Give onboarding the same care as daily screens, even if each user sees it once. Expect to refine it through four or five versions.
- Build demos from the real product interactions wherever possible, not from mockups or simulated screens.

When only a review is requested, report each problem with its location, the rule it breaks, and the smallest fix. Do not change the code.

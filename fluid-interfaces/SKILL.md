---

name: fluid-interfaces
description: Design, build, and review web motion and gestures that feel fluid, covering interruptible animation, easing and springs, enter and exit transitions, touch behavior, and rendering performance. Use when adding or fixing animations, transitions, gestures, drawers, dialogs, or micro-interactions, when motion feels slow, janky, or excessive, or for iOS Safari and WeChat WebView quirks (流暢介面, 動效, 微信 WebView).
---

# Fluid Interfaces

A fluid interface responds to the user. It never makes the user wait for it. Get the motion simple, interruptible, and smooth before making it expressive.

Based on [suggestions for fluid web interfaces from the WeChat Ads design team](https://wxad.design/making-fluid-interfaces/) (in Chinese), with added notes on accessibility and side effects.

For Safari rendering bugs, WeChat WebView, or WeChat article pages, read [reference-safari-and-wechat.md](reference-safari-and-wechat.md).

## Qualities to Aim For

- **Fluid**: high frame rate, immediate response, and motion that can be interrupted or reversed at any point.
- **Familiar**: elements keep a consistent place in space, and stacking, flipping, momentum, and bounce behave as people expect.
- **Coordinated**: when several elements or properties change, their order, paths, and timing make sense together.
- **Restrained**: movement is short and simple. Try the gesture on a real device to check that it is comfortable to reach.
- **Simple but amplified**: use what a simple action already carries, such as the speed or direction of a swipe, to shape the response.

## Animation

### Timing and Easing

- Use ease-out for motion the user triggers, so it reacts at once. Avoid ease-in there: a slow start feels like lag. It can suit motion the user only watches.
- Judge duration and curve together. A long transition with a fast start can feel quicker than a short one with a slow start, so do not apply a fixed limit such as 200ms to everything.
- Start without bounce. Add it when a gesture carries momentum: a card thrown away by a swipe may spring, while the same card closed by a tap should not.

### Entering and Leaving

- Do not scale a fading element from or to 0. Start at 0.5 or higher; dialogs usually need much less change than that.
- Do not run opacity and movement in lockstep. On enter, let opacity follow the movement; on exit, fade first.
- Keep the size of an item constant while it is added or removed. Move its neighbors instead.
- Keep press feedback small: about `0.96` when shrinking and `1.04` when growing.
- Do not transition `font-weight` unless the font is variable. Even then, reserve the width so text does not shift.

### Reduced Motion

Respect `prefers-reduced-motion`. Replace large movement, bounce, and parallax with a short fade or an instant change, and keep the feedback itself.

## Choosing a Technique

| Need                                                          | Use                                    |
| ------------------------------------------------------------- | -------------------------------------- |
| State change, enter, or exit                                  | CSS transition or animation            |
| Spring-like curve without a gesture                           | CSS `linear()` generated from a spring |
| Motion that follows a finger or keeps its velocity on release | JavaScript or a motion library         |

Do not add a motion library when CSS can do the job. Prefer transitions over keyframes for anything the user can interrupt, because a transition continues from its current position.

## Performance

- Animate `transform` and `opacity`. Replace animated `width`, `height`, `top`, and `left` with transforms, even when it takes more work.
- Animate one parent instead of many identical children.
- Do not drive every frame through React state. Update the DOM or use motion values, and keep React state for simple toggles and logic.
- Avoid animating `filter`, especially `blur`, and be careful with SVGs that contain shadows or blur. Test them on a low-end Android phone and remove them if frames drop.
- Pause looping animations and autoplaying videos with `IntersectionObserver` when they leave the screen.
- Compress every video before shipping it.
- Treat `will-change` as a last resort. Add it only for a measured problem and remove it afterward, because extra layers use memory.

Measure on a real low-end device, not only on a development machine.

## Touch and Pointer

- Put hover styles inside `@media (hover: hover)`, so they do not stick after a tap.
- Set `user-select: none` on controls and draggable elements, but leave content selectable.
- Set `pointer-events: none` on decorative overlays and gradients. A child that sets its own value overrides the parent.
- Remove dead zones between neighboring list items or controls. Use padding on the items instead of gaps between them.
- Give every gesture an alternative, such as a button or a key.

## Known Fixes

- **Jagged edges on a rotated element**: add `outline: 1px solid transparent`. It can blur the content slightly.
- **Stair-stepped edge between two gradient colors**: separate the color stops by 1px.
- **`:active` does nothing on iOS**: add an empty `ontouchstart` attribute to `body`.
- **Text size changes when iOS rotates**: set `-webkit-text-size-adjust: 100%`.
- **Page must open at the top after a reload**: set `history.scrollRestoration = "manual"`. This also stops the browser from restoring position on back navigation, so handle that case.
- **Text and spacing must scale across widths**: use `clamp()`, with `rem` in the font size so browser text zoom still works.

For font smoothing, use `typography-rules`. For content that jumps, use `layout-shift-audit`.

## Review

1. Interrupt every animation: click again, reverse the gesture, press Escape, and navigate away midway.
2. Slow the animation down to check paths, order, and overlap.
3. Record a performance trace on a slow device and look for dropped frames, layout, and paint.
4. Turn on reduced motion and repeat the main flows.
5. Remove any motion that does not explain a change, give feedback, or keep the user oriented.

Report each problem with its location, what the user feels, the cause, and the fix. State which devices were tested.

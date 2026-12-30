---

name: native-feel-desktop
description: Make desktop apps built with web technology (Electron, Tauri, or a custom WebView shell) look and behave like native macOS and Windows apps. Covers cursors, hover states, windows, menus, popovers, system materials, flicker, throttling, input, and memory. Use when building, reviewing, or polishing a web-based desktop app, choosing its stack, or when it feels like a website in a window.
---

# Native Feel for Web-Based Desktop Apps

The test: would someone who does not know how the app is built think it is a regular app for their platform? Behavior matters more than looks.

The quickest way to fail is to follow web conventions where the platform has its own. When unsure, compare with a built-in app on the same OS, not with a website.

Based partly on [Raycast's account of its cross-platform rewrite](https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast). For a desktop app, this skill takes precedence over the web habits in `minimal-ui`; its rules on copy, hierarchy, and restraint still apply.

## Platform Conventions

### Pointer and Hover

- Do not set `cursor: pointer` on buttons, rows, tabs, or other controls. Use the default arrow. Keep the pointer for links that open web pages, the text cursor for text, and resize cursors for dividers.
- On macOS, do not highlight most buttons and list items on hover. Show pressed, selected, and focused states instead. Menu items and some toolbar buttons are normal exceptions.
- On Windows, native controls do have subtle hover states. Match the platform instead of sharing one style.
- Without hover, controls must still be recognizable from their shape, position, or label.

### Windows, Menus, and Popovers

- Open settings in a separate native window, not a modal or side panel. Support the platform's shortcut, such as Command-comma on macOS.
- Render popovers, tooltips, and dropdowns that may cross the window edge as native windows or menus, not as DOM elements that get clipped.
- Use native context menus, application menus, file pickers, and system dialogs.
- Keep standard window behavior: dragging, double-clicking the title bar, resizing, full screen, and remembered size and position.

### Appearance

- Use the system font, accent color, light and dark mode, and platform materials: vibrancy or Liquid Glass on macOS, and Mica or Acrylic on Windows. Check what the framework and OS version support, and provide a solid fallback.
- Respect reduced motion, reduced transparency, and increased contrast settings.
- Follow each platform's window control placement, button order, and shortcut symbols.

### Input and Text

- Prevent text selection on controls and labels, but keep it for content users may want to copy.
- Turn off browser leftovers in production: page zoom, reload shortcuts, the default web context menu, image dragging, and page overscroll.
- Make every main action work from the keyboard, with standard shortcuts and predictable focus. Return focus to the previous app when a floating panel closes.
- Test what a WebView does not fully provide: input methods (Enter must confirm a Chinese or Japanese candidate, not submit), drag and drop, undo, spell check, and screen readers.

## No Flicker

A flash when a view appears or changes is a clear sign of a web app. Check cold start, reopening a hidden window, switching views, resizing, and changing theme.

- Create windows hidden, and show them only after the first real frame is drawn.
- Set the native window background to match the app theme.
- Load the theme before the first render.
- Keep the old view visible until the new one is ready, instead of flashing a blank screen or spinner.

For blank frames, stutter, or frozen animation in hidden or resizing windows, read [reference-webview-rendering.md](reference-webview-rendering.md).

## Choosing a Stack

Do not suggest migrating an existing app just for feel; most of the rules here work in any stack.

| Option              | Fits when                                                                                                                                                   |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Electron            | Default for most teams: mature, with one rendering engine on every platform, at the cost of bundling Chromium                                               |
| Tauri               | Smaller downloads and a Rust backend matter, and the team can test differences between system WebViews                                                      |
| Custom native shell | The product depends on deep OS integration, such as floating panels or accessibility APIs, and the team can maintain its own windowing and messaging layers |

Before committing to a custom shell, prototype the riskiest parts first: translucent windows, native tooltips over WebView content, and floating panels that do not steal focus.

Whatever the stack, keep the UI in the WebView, let the native side own windows, hotkeys, menus, and tray, and define the messages between them in one typed place.

## Memory and Speed

- Measure on a low-memory machine, with the window open and hidden, and after typical use rather than only at launch.
- Add up all processes, but remember that shared memory is counted more than once. On macOS, track `phys_footprint` for each process, and use Memory Pressure to judge whether the system is struggling.
- Separate the fixed cost from your own. Raycast measured about 50 MB for an empty WebView and 12 MB for a bare Node.js process on macOS. Measure your own baseline, then work on what sits above it: loaded modules, the JavaScript heap, icons, and decoded images.
- Give each window its own entry point, so it loads only its own code. Load windows and features on demand. Close inactive windows after a grace period, so quick returns stay instant.
- Move heavy work, such as indexing or parsing, out of the UI process.
- Preload only what causes a visible delay on first use.

## Review

1. Run the packaged app on each supported OS. A browser tab or a dev build can hide or create problems. On Windows, include a modest machine, such as an older CPU with 8 GB of RAM and a 4K display.
2. Place it beside a native app and compare pointer, hover, focus, menus, settings, popovers at the window edge, and window behavior.
3. Record the screen when checking flicker, and step through the frames.
4. Fix behavior before visual details, and recheck on the other platform after each shared change.

Report each issue with its platform, what a native app does, the fix, and whether it was confirmed in the packaged app. State which platforms were not tested.

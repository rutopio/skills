# WebView Rendering Problems

Browser engines are built for pages that stay visible, not for windows that hide, show, and resize many times a day. Reproduce the problem and confirm its cause before applying a workaround.

## Common Problems

| Symptom                                        | Likely cause                                              | Approach                                                                                            |
| ---------------------------------------------- | --------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| White or stale flash when a window opens       | The window appears before the WebView has drawn           | Show the window after a rendered-frame signal; match the native background color                    |
| Animations and timers freeze in hidden windows | The engine throttles views it thinks are not visible      | Turn off background throttling for that window only, or keep it ordered in but fully transparent    |
| Content is out of date behind other apps       | Chromium throttles unfocused or covered windows           | Turn off throttling for windows that must update live, or refresh just before showing               |
| Blank strip when a window expands              | The newly revealed area was not being rendered            | Keep the WebView at its largest size and let the window clip it                                     |
| Stutter during animated resizing               | The engine pauses drawing while the native window resizes | Animate with the platform's compositor, or resize once and animate the content                      |
| Animation stays at 60 fps on a faster display  | WebKit caps the frame rate                                | Check whether the current OS version still has the cap; Raycast lifts it with a WebKit feature flag |
| First use of an emoji or icon picker is slow   | The engine searches fallback fonts for each glyph         | Name the emoji font directly and warm it up at startup                                              |

Disabling throttling costs battery and CPU. Limit it to windows that need it, and stop unnecessary work while they are hidden.

## By Framework

Option names change between versions, so check the current documentation.

- **Electron**: create the window with `show: false`, set `backgroundColor`, and show it on `ready-to-show`. Use `webPreferences.backgroundThrottling` only where needed.
- **Tauri**: create the window with `visible: false` and show it from the frontend after the first render. macOS and Windows use different engines, so test both.
- **Custom WKWebView shell**: Raycast disables window occlusion detection and waits for the next presentation update before showing a window. It also triggers a render in `requestAnimationFrame` just before showing. For resizing, it replaces the animated `NSWindow.setFrame` call with implicit Core Animation, so the WebView keeps drawing. The occlusion setting, the presentation callback, and runtime feature flags rely on WebKit APIs that are not public. They can break with an OS update and may be rejected by the Mac App Store.
- **Custom WebView2 shell**: control the environment and background color at initialization to avoid the white rectangle at startup. Windows with different acrylic, title bar, or input needs may each need their own environment. The installed WebView2 version can vary between machines.

## Verify

Test in the packaged app: open and close the window repeatedly, leave it hidden for several minutes and reopen it, resize it while content is moving, and switch themes. Record before and after at a high frame rate, and compare idle CPU use to catch workarounds that keep the app awake.

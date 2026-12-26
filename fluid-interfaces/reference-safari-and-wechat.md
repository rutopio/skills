# Safari and WeChat Notes

Field-tested workarounds from [the WeChat Ads design team](https://wxad.design/making-fluid-interfaces/). They depend on browser and WeChat versions. Reproduce the problem first, apply one fix at a time, and leave a comment that names the bug.

## iOS Safari

| Problem                                               | Workaround                                                                           |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------ |
| An element with a gradient background does not appear | `transform: translateZ(0)` or `backface-visibility: hidden`                          |
| `overflow: hidden` does not clip animated children    | A mask such as `mask-image: linear-gradient(#000, #000)`, with the `-webkit-` prefix |
| `gap` is ignored in flex layouts on old versions      | Margins                                                                              |
| A gradient to `transparent` turns gray or black       | Use the neighboring color at 0% opacity instead of `transparent`                     |
| `background-clip: text` is ignored on old versions    | Add `-webkit-background-clip: text`                                                  |

Skip fixes for versions the project does not support.

## WeChat WebView

- **Autoplay video or audio**: start playback inside the callback of `WeixinJSBridge`'s `getNetworkType`. Also set `playsinline`, `webkit-playsinline`, and `x-webkit-airplay`.
- **Analytics on close**: use `pagehide` on Android. The team uses WeChat's own `reportOnLeaveForMP` event on iOS.
- **Header color transitions**: the header color can only be changed through WeChat's API, by calling `setNavigationBarColor` repeatedly. Drive any matching page transition from the same script, and expect it to be slightly out of sync.
- **Image sequences**: loading many frames at once can crash the WebView. Load them in batches. Do not use Lottie just to play an image sequence.
- **User font size and header height**: `window.__wxWebEnv.getEnv()` provides them where it is available.
- **Half-screen pages in Channels**: height changes work differently on Android, which needs the `onVisibleHeightChange` API.
- **Unexpected search popups**: these can still appear on long press, even with text selection off.

Some of these interfaces are undocumented or limited to certain accounts. Check that each one exists before calling it, and provide a fallback.

## WeChat Official Account Articles

- Treat Safari as the reference browser.
- Set `font-size: 0` on elements without text and `height: 0` on empty containers. Otherwise the editor may insert `&nbsp;` when saving, which adds height.
- Compress GIFs. Keep them at 25fps or lower, and aim for about 10MB or less:

  ```bash
  ffmpeg -i input.mp4 -vf "fps=25,scale=700:-1:flags=lanczos,palettegen" palette.png
  ffmpeg -i input.mp4 -i palette.png -lavfi "fps=25,scale=700:-1:flags=lanczos[x];[x][1:v]paletteuse" -loop 0 output.gif
  gifsicle -O1 --lossy=5 output.gif -o optimized.gif
  ```

## Verify

Test on a real iPhone and a real Android phone inside WeChat. Desktop browsers and simulators do not reproduce most of these problems. Report anything that was not tested on a device.

# Skills

A collection of reusable Skills -- markdown-driven instructions that teach the AI agent how to perform specific tasks: auditing code, enforcing style guides, optimizing performance, and more.

## Reference

| Skill                                                           | Description                                                                                                              |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| [clean-comments](clean-comments/SKILL.md)                       | Review comment accuracy and usefulness in the requested scope                                                            |
| [cloudflare-billing-audit](cloudflare-billing-audit/SKILL.md)   | Read-only audit of Cloudflare usage and code, ranked by worst-case monthly cost                                          |
| [dictation-to-article](dictation-to-article/SKILL.md)           | Develop dictated or half-formed ideas into a finished article that keeps the author's voice                              |
| [durable-object-alarms](durable-object-alarms/SKILL.md)         | Keep Durable Object alarm chains bounded: stop conditions, renewal limits, tests, and commit notes                       |
| [english-grammar-rules](english-grammar-rules/SKILL.md)         | Punctuation and notation rules: Oxford comma, semicolons, dashes, hyphens, smart quotes, contractions, numbers, and more |
| [fluid-interfaces](fluid-interfaces/SKILL.md)                   | Interruptible, smooth web motion and gestures, plus iOS Safari and WeChat WebView fixes                                  |
| [imperfect-chinese-typing](imperfect-chinese-typing/SKILL.md)   | Rewrite Chinese text to read like a quick, unproofread message with sparse, believable typos                             |
| [instruction-context-audit](instruction-context-audit/SKILL.md) | Inventory agent-facing prose, enforce via lints/tests, ablation eval protocol                                            |
| [layout-shift-audit](layout-shift-audit/SKILL.md)               | Find and fix layout shifts on load and after interaction, with before/after videos                                       |
| [legal-risk-audit](legal-risk-audit/SKILL.md)                   | Audit launch legal risk: privacy, consent, tracking, email, subscriptions, uploads, licensing, and claims                |
| [minimal-ui](minimal-ui/SKILL.md)                               | Build and review minimal product UI: less text and noise, clear layout, predictable behavior, consistent components      |
| [native-feel-desktop](native-feel-desktop/SKILL.md)             | Make Electron, Tauri, and WebView desktop apps behave like native macOS and Windows apps                                 |
| [no-use-effect](no-use-effect/SKILL.md)                         | Remove avoidable React Effects, keep external synchronization, and optionally ban direct useEffect calls                 |
| [optical-icon-alignment](optical-icon-alignment/SKILL.md)       | Balance icon visual weight with blur tests, per-icon compensation, and stroke matching                                   |
| [optimize-hot-paths](optimize-hot-paths/SKILL.md)               | Measure hot paths and address costly queries, parsing, regex use, or sequential async work                               |
| [optimize-web-fonts](optimize-web-fonts/SKILL.md)               | Measure web font loading and preserve intended rendering while reducing cost                                             |
| [plain-english-style](plain-english-style/SKILL.md)             | Write in plain English: active voice, front-loaded content, sentence case, accessible formatting                         |
| [product-name-check](product-name-check/SKILL.md)               | Screen product and domain names by checking who already owns them in Google results                                      |
| [responsive-qa](responsive-qa/SKILL.md)                         | Browser QA pass: test at multiple widths, touch emulation, and throttled 3G; fix issues with before/after screenshots    |
| [ship-checklist](ship-checklist/SKILL.md)                       | Pre-launch checklist: layout, mobile, SEO, accessibility, error handling, performance, legal                             |
| [skeleton-ui-audit](skeleton-ui-audit/SKILL.md)                 | Choose and verify loading feedback and stable layouts                                                                    |
| [state-machine-audit](state-machine-audit/SKILL.md)             | Audit explicit and implicit state transitions; fix issues when requested                                                 |
| [typography-rules](typography-rules/SKILL.md)                   | Web typography: hierarchy, spacing, line length, type scale, font pairing, wrapping, and Chinese and mixed text          |
| [ui-consistency-audit](ui-consistency-audit/SKILL.md)           | Audit and unify spacing, color, type, icons, and states, then upgrade design tokens and redesign to match                |

## Development

Format all markdown files with [Biome](https://biomejs.dev/):

```bash
npm install
npm run format        # format and write
npm run format:check  # check without writing
```

## License

[MIT](LICENSE)

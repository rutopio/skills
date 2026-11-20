# Skills

A collection of reusable Skills -- markdown-driven instructions that teach the AI agent how to perform specific tasks: auditing code, enforcing style guides, optimizing performance, and more.

## Reference

| Skill                                                   | Lines | Description                                                                                                               |
| ------------------------------------------------------- | ----: | ------------------------------------------------------------------------------------------------------------------------- |
| [clean-comments](clean-comments/SKILL.md)               |    99 | Audit and clean up redundant, outdated, or trivial code comments                                                          |
| [english-grammar-rules](english-grammar-rules/SKILL.md) |   271 | Punctuation and notation rules: Oxford comma, semicolons, dashes, hyphens, smart quotes, contractions, numbers, and more  |
| [no-use-effect](no-use-effect/SKILL.md)                 |   153 | Audit React codebases for unnecessary useEffect calls and refactor to cleaner primitives                                  |
| [optimize-hot-paths](optimize-hot-paths/SKILL.md)       |   146 | Find and fix performance anti-patterns: over-fetching, unnecessary parsing, regex in loops, JSONB reads, sequential async |
| [optimize-web-fonts](optimize-web-fonts/SKILL.md)       |   115 | Subset, split, and optimize web font files for faster loading with zero visual regression                                 |
| [plain-english-style](plain-english-style/SKILL.md)     |   149 | Write in plain English: active voice, front-loaded content, sentence case, accessible formatting                          |
| [ship-checklist](ship-checklist/SKILL.md)               |    86 | Pre-launch checklist: layout, mobile, SEO, accessibility, error handling, performance, legal                              |
| [skeleton-ui-audit](skeleton-ui-audit/SKILL.md)         |   154 | Audit and size skeleton UIs by measuring real components with Playwright                                                  |
| [state-machine-audit](state-machine-audit/SKILL.md)     |   110 | Discover, document, and fix state machines -- including implicit ones hiding behind boolean flags                         |
| [typography-rules](typography-rules/SKILL.md)           |   150 | CSS typography conventions: hierarchy via size/weight, tabular-nums, text-box-trim, text-wrap                             |

## Development

Format all markdown files with [Biome](https://biomejs.dev/):

```bash
npm install
npm run format        # format and write
npm run format:check  # check without writing
```

## License

[MIT](LICENSE)

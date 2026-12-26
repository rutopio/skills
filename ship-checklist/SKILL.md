---

name: ship-checklist
description: Pre-launch checklist for shipping a website. Covers layout bugs, mobile optimization, SEO, accessibility, broken links, favicons, meta tags, Open Graph, error handling, analytics, and legal pages. Use before deploying a site to production, going live, making a site public, or whenever the user asks for a launch checklist or pre-ship review.
---

# Ship Checklist

Use this as a risk-based review for the pages and features being launched. Mark each relevant check as passed, failed, not applicable, or not verified, and explain launch blockers. A checklist result does not itself authorize deployment.

## Layout and Responsiveness

- [ ] No horizontal scrolling on any viewport (check 320px, 375px, 768px, 1024px, 1440px)
- [ ] Relevant pages work at supported mobile sizes and between breakpoints; interactive targets are usable
- [ ] No mobile overflow -- no elements wider than the viewport causing layout shift
- [ ] Mobile navigation works, if the site has navigation
- [ ] Logo is clickable and links to the homepage
- [ ] Phone numbers are clickable (`tel:` links)
- [ ] Email addresses are clickable (`mailto:` links)

## Content and Copy

- [ ] No placeholder text remaining (Lorem ipsum, "TODO", "TBD", sample data)
- [ ] Copyright year is current or dynamically generated
- [ ] Public page titles are distinct and descriptive
- [ ] Key landing pages show their main call to action above the fold on mobile and desktop, if they have one
- [ ] Long landing pages keep the main call to action reachable on mobile, for example with a sticky button that does not cover content, form fields, or the cookie banner
- [ ] A real, monitored contact method is easy to find, plus a postal address where the law or the business requires one

## Navigation

- [ ] No unused or empty navigation items
- [ ] Footer links all resolve correctly
- [ ] No broken links anywhere on the site (run a crawler or link checker)
- [ ] No broken buttons (every button has a working handler or destination)

## SEO and Social

- [ ] Public pages have distinct, useful titles and descriptions
- [ ] Pages intended for social sharing have an appropriate Open Graph image
- [ ] Social metadata is present on pages intended for sharing
- [ ] Favicons and app icons needed by supported platforms are present
- [ ] `robots.txt` exists and does not block public pages or the assets they need
- [ ] Crawling and indexing settings match whether the site should be public, private, or staging; no staging `noindex` remains, and private pages do not rely on `robots.txt` for protection
- [ ] A sitemap exists when it helps search engines discover public pages
- [ ] Canonical URLs set where needed to avoid duplicate content

## Accessibility

- [ ] Alt text on every image (meaningful alt for content images; empty `alt=""` for decorative)
- [ ] Headings describe the page structure and follow a logical order
- [ ] Color contrast passes WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] Keyboard navigation, focus order, and activation work for interactive controls

## Error Handling and Feedback

- [ ] Custom 404 page exists (branded, with navigation back to the site)
- [ ] Loading states present where data is fetched asynchronously
- [ ] Success messages shown after form submissions, signups, purchases
- [ ] Key conversions lead to a thank you page or confirmation that says what happens next; it is not indexed, and reloading it does not repeat the action or count the conversion twice
- [ ] Error messages shown for invalid inputs, failed submissions, network errors
- [ ] Form validation is visible and accessible (not just color; include text messages)

## Performance

- [ ] Images are compressed (WebP or AVIF preferred; fallback to optimized JPEG/PNG)
- [ ] No images served larger than their display size
- [ ] CSS and JS are minified in production
- [ ] Unnecessary render-blocking resources are deferred

## Legal and Analytics

If the site collects personal data, tracks users, takes payments, sends marketing email, or accepts uploads, use `legal-risk-audit` for a detailed review.

- [ ] Privacy and consent requirements have been assessed for the data the site actually collects
- [ ] Privacy policy is present, linked from every page, and matches the data the site collects
- [ ] Terms and conditions are present if the site has accounts, payments, or user content
- [ ] A cookie banner is present if non-essential cookies or trackers need consent, and they stay blocked until the user agrees
- [ ] Other required legal pages and notices are present and reachable
- [ ] Analytics is installed and receives page views and key conversions, if analytics is part of this launch

## Audit Workflow

1. Identify the pages, supported viewports, and features in the launch scope.
2. Exercise relevant links, controls, forms, and error paths.
3. Use available automated checks for broken links, performance, accessibility, and metadata; inspect representative pages manually.
4. Verify indexing, social previews, and analytics only where those are launch requirements.
5. Report blockers and checks that could not be verified.

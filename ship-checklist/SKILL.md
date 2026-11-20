---

name: ship-checklist
description: Pre-launch checklist for shipping a website. Covers layout bugs, mobile optimization, SEO, accessibility, broken links, favicons, meta tags, Open Graph, error handling, analytics, and legal pages. Use before deploying a site to production, going live, making a site public, or whenever the user asks for a launch checklist or pre-ship review.
disable-model-invocation: true
---

# Ship Checklist

Run through every item before a website goes live. Check each one off; do not ship with unchecked items unless the user explicitly accepts the risk.

## Layout and Responsiveness

- [ ] No horizontal scrolling on any viewport (check 320px, 375px, 768px, 1024px, 1440px)
- [ ] Every page is mobile-optimized -- content reflows, nothing overflows, tap targets are at least 44x44px
- [ ] No mobile overflow -- no elements wider than the viewport causing layout shift
- [ ] Mobile menu exists and works (hamburger or equivalent; opens, closes, navigates correctly)
- [ ] Logo is clickable and links to the homepage
- [ ] Phone numbers are clickable (`tel:` links)
- [ ] Email addresses are clickable (`mailto:` links)

## Content and Copy

- [ ] No placeholder text remaining (Lorem ipsum, "TODO", "TBD", sample data)
- [ ] Copyright year is current or dynamically generated
- [ ] Page titles are unique, descriptive, and under 60 characters per page
- [ ] CTA (call to action) is visible above the fold on key landing pages

## Navigation

- [ ] No unused or empty navigation items
- [ ] Footer links all resolve correctly
- [ ] No broken links anywhere on the site (run a crawler or link checker)
- [ ] No broken buttons (every button has a working handler or destination)

## SEO and Social

- [ ] Meta title set per page (unique, under 60 characters)
- [ ] Meta description set per page (unique, under 160 characters)
- [ ] Open Graph image set (`og:image` -- at least 1200x630px)
- [ ] `og:title`, `og:description`, `og:url`, `og:type` present
- [ ] Favicon set -- at minimum: `favicon.ico`, `apple-touch-icon.png` (180x180), `favicon-32x32.png`
- [ ] `robots.txt` exists and is correctly configured (not blocking pages that should be indexed)
- [ ] `sitemap.xml` exists and lists all public pages
- [ ] Canonical URLs set where needed to avoid duplicate content

## Accessibility

- [ ] Alt text on every image (meaningful alt for content images; empty `alt=""` for decorative)
- [ ] Heading hierarchy is correct (one `h1` per page, no skipped levels)
- [ ] Color contrast passes WCAG AA (4.5:1 for text, 3:1 for large text)
- [ ] Keyboard navigation works -- every interactive element is reachable via Tab and activatable via Enter/Space

## Error Handling and Feedback

- [ ] Custom 404 page exists (branded, with navigation back to the site)
- [ ] Loading states present where data is fetched asynchronously
- [ ] Success messages shown after form submissions, signups, purchases
- [ ] Error messages shown for invalid inputs, failed submissions, network errors
- [ ] Form validation is visible and accessible (not just color; include text messages)

## Performance

- [ ] Images are compressed (WebP or AVIF preferred; fallback to optimized JPEG/PNG)
- [ ] No images served larger than their display size
- [ ] CSS and JS are minified in production
- [ ] No render-blocking resources that can be deferred

## Legal and Analytics

- [ ] Privacy policy page exists and is linked from the footer
- [ ] Cookie consent banner if required by jurisdiction (GDPR, CCPA)
- [ ] Analytics installed and collecting data (Google Analytics, Plausible, etc.)
- [ ] Analytics verified -- visit the site and confirm events appear in the dashboard

## Audit Workflow

1. Open every page on a phone-sized viewport (375px) and a desktop viewport (1440px).
2. Click every link, button, and navigation item.
3. Submit every form with valid and invalid data.
4. Run a broken-link checker (e.g., `linkinator`, `broken-link-checker`, or Lighthouse).
5. Run Lighthouse for performance, accessibility, SEO, and best practices.
6. Validate `robots.txt` and `sitemap.xml` with Google Search Console or a validator.
7. Preview Open Graph tags with a social card debugger (Facebook Sharing Debugger, Twitter Card Validator).
8. Check the 404 page by navigating to a non-existent URL.
9. Verify analytics by checking for real-time data after a test visit.

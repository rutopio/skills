---

name: legal-risk-audit
description: Audit a codebase before launch for six common legal risks, covering children's sign-ups (COPPA), remotely loaded Google Fonts (GDPR), session replay without consent (CIPA), marketing email (CAN-SPAM), subscription renewal terms (California auto-renewal law), and user uploads without a DMCA agent. Use when asked to check legal, privacy, or compliance risk in a website or app, or before launching one with sign-ups, tracking, email, subscriptions, or uploads.
---

# Legal Risk Audit

For each risk below, find where it occurs in the code, decide whether it applies, and explain how to fix it. Report only; change code when the user asks.

This is an engineering review, not legal advice. Laws, penalties, and court rulings change, so check current official sources before stating an obligation or amount. The summaries below were last checked in December 2026.

## Establish Scope

Find out what the product does, who it is for, and where its users are. Read the code, configuration, templates, and public pages first, and ask only about what they cannot answer. A risk that does not apply is a valid result.

Some evidence is outside the repository: dashboard settings, tag managers, email platforms, and registrations. Mark these as "not verifiable from code" and say what to check.

## The Six Risks

### 1. Children's Sign-Ups (COPPA)

- **Applies when**: the service is directed to children under 13, or the operator actually knows it collects personal information from them. A general audience service is not required to investigate ages, so a missing age check is not a violation by itself.
- **Look for**: sign-up forms, OAuth flows, birth date or age fields, school or grade fields, and content or marketing aimed at children.
- **Fix**: decide the intended audience first. If an age screen is needed, ask neutrally, block easy retries, and do not keep data from under-13 users without verifiable parental consent. Asking for age can create actual knowledge, so handle every answer.

### 2. Google Fonts Loaded From Google (GDPR)

- **Applies when**: visitors in the EU or EEA load the site. In 2022 a Munich court awarded one visitor €100 because the page sent their IP address to Google without consent. This is one regional ruling, but self-hosting removes the issue.
- **Look for**: `fonts.googleapis.com` and `fonts.gstatic.com` in HTML, CSS `@import`, email templates, embeds, and third-party scripts. Confirm in the browser's network requests. `next/font/google` self-hosts at build time and is not a finding.
- **Fix**: self-host the fonts and remove the remote links and preconnects. Use `optimize-web-fonts` for the files.

### 3. Session Replay Without Consent (CIPA)

- **Applies when**: California visitors are recorded. Plaintiffs use the state's wiretapping law, which allows $5,000 per violation, against replay, chat, and tracking tools. The 2026 reform (SB 690) limits private "pen register" claims but not wiretapping claims.
- **Look for**: replay tools such as Hotjar, FullStory, LogRocket, Microsoft Clarity, PostHog, and Sentry Replay, including those loaded by a tag manager. Check when recording starts, the sample rate, and input masking.
- **Fix**: do not load the recorder until the visitor consents, honor refusal and withdrawal, mask all inputs by default, block sensitive pages, and disclose the tool in the privacy policy. Masking does not replace consent.

### 4. Marketing Email (CAN-SPAM)

- **Applies when**: an email's primary purpose is commercial, including most launch announcements. Purely transactional email, such as a receipt or password reset, is mostly exempt; adding promotion can change that.
- **Look for**: email templates, sending code, and calls to email providers. Classify each message, then check for an unsubscribe link, a valid postal address, and honest sender and subject lines.
- **Fix**: add a working unsubscribe that needs no login and no more than one page, plus a valid postal address. Store opt-outs, check them before every marketing send, and honor them within 10 business days. Other countries may require consent before sending.

### 5. Renewal Terms at Checkout (California Auto-Renewal Law)

- **Applies when**: California consumers can buy a subscription or start a trial that becomes paid.
- **Look for**: pricing pages, checkout buttons, Stripe Checkout or Payment Links settings, trial logic, confirmation emails, and the cancellation flow.
- **Fix**: next to the purchase button, clearly show the price, billing frequency, automatic renewal, trial end, and how to cancel. Get express consent to those terms and keep proof of it. Also check the confirmation, annual reminder, price change notice, and online cancellation. If Stripe hosts the page, put the terms there too, not only on the page before it.

### 6. User Uploads Without a DMCA Agent

- **Applies when**: users can upload or post content that others can access. Without a registered agent, the service may lose the US safe harbor for hosted content. That does not make it automatically liable for every upload.
- **Look for**: upload endpoints, storage buckets, avatars, comments, and public user pages. Then look for a published copyright contact, a takedown process, and a repeat infringer policy.
- **Fix**: register an agent with the US Copyright Office ($6, renewed at least every three years) and publish the same contact details on the site. Remove reported content promptly, and adopt, publish, and enforce a repeat infringer policy. The user must complete the registration.

## Judge Each Finding

- Give evidence: file and line, URL, or network request. If nothing was found, say where you looked.
- Do not multiply maximum penalties by user counts. Statutory maximums are not predictions, and quoting them as such misleads the user.
- Order the results by likelihood, reach, and effort to fix.

## Report

Start with what should block the launch, then cover all six risks:

| Risk | Status | Where | Why it matters here | Fix |
| ---- | ------ | ----- | ------------------- | --- |

Use one status for each: at risk, no issue found, not applicable, or not verifiable from code.

Then list:

- Actions the user must take outside the code
- Questions for a lawyer, especially about children's data or many affected users
- Official sources checked, with dates

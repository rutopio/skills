---

name: legal-risk-audit
description: Audit a website or app before launch for legal, privacy, and compliance risk. Covers children's sign-ups (COPPA), remote Google Fonts and data rights (GDPR, CCPA), session replay (CIPA), marketing email (CAN-SPAM), subscription renewal and cancellation (California, UK), free trial conversion, DMCA, policies, consent, licensing, trademarks, reviews and claims, and AI disclosure. Use when asked about legal risk, privacy policy or terms, cookie consent, licenses, or avoiding lawsuits at launch.
---

# Legal Risk Audit

Review the seven high-risk patterns in depth, then the general checklist. For each item, decide whether it applies, find where it occurs in the code, and explain how to fix it. If the user names specific risks, cover only those. Report only; change code when the user asks.

This is an engineering review, not legal advice. Laws, penalties, and court rulings change, so check current official sources before stating an obligation or amount. The seven high-risk patterns were last checked in December 2026. The general checklist is a prompt for review, not a statement of current law.

## Establish Scope

Find out what the product does, who it is for, and where its users are. Read the code, configuration, templates, and public pages first, and ask only about what they cannot answer. A risk that does not apply is a valid result.

Some evidence is outside the repository: dashboard settings, tag managers, email platforms, and registrations. Mark these as "not verifiable from code" and say what to check.

## Seven High-Risk Patterns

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

### 7. Trials and Renewals for UK Consumers (DMCC Act 2024)

- **Applies when**: a UK consumer enters into a subscription contract on or after 1 January 2027, even if the business is outside the UK. Earlier contracts are not covered. Some sectors, such as utilities, financial products, and telecoms, are excluded.
- **What is new**: besides the 14-day cooling-off period at sign-up, another starts when a free or discounted trial becomes paid, and at each renewal for 12 months or more. The trader must send a cooling-off notice for each of these later periods.
- **What a missed notice costs**: the period stays open until 14 days after a corrected notice, or for up to 12 months after its original end. If the notice was given properly, a consumer who cancels pays for what was supplied during the period and gets the rest back. If it was not, the trader loses that deduction and owes back the renewal payment and any later ones. This applies only to consumers who cancel.
- **Look for**: paywall and checkout copy, trial conversion and renewal webhooks, notice templates and send logs, refund calculation, the cancellation flow, and paying users with no contact address, such as anonymous app accounts.
- **Fix**:
  - Before purchase, show the key terms together and apart from other information, without an extra tap to read them.
  - Send a reminder before the trial ends, about every six months on shorter rolling plans, and twice before a renewal of 12 months or more.
  - On the day the trial converts or the long renewal starts, send the cooling-off notice as its own message, not inside a receipt. State that the contract continues, when the period starts and ends, how to cancel, and what refund applies.
  - Use a durable medium, such as email or SMS. A push or in-app message that cannot be reopened does not count. Collect a contact address before the trial converts, and record each notice and delivery failure.
  - Offer simple online cancellation, and pay cooling-off refunds within 14 days.
- **App stores**: the duties fall on the trader the consumer contracts with. Check the store's current terms to see who that is and what the store sends. Do not assume its trial reminder also covers the cooling-off notice.
- **Sources**: [regulations](https://www.legislation.gov.uk/uksi/2026/1275/made), [start date](https://www.legislation.gov.uk/uksi/2026/1365/made), and [government guidance](https://assets.publishing.service.gov.uk/media/6acf97da2de3184ccf8b814e/subscription-contracts-rules-guidance.pdf).

## General Checklist

### Privacy and Data

- **Privacy policy**: it exists, is easy to find, and matches what the code collects, stores, and sends to third parties. Compare it with forms, database schemas, SDKs, and network requests. A copied template that does not match is a finding.
- **Consent**: where consent is the legal basis, it is obtained before collection, and refusing is as easy as accepting.
- **Cookies and tracking**: if consent is needed, non-essential scripts stay blocked until the user agrees. A banner that only informs while trackers already run is a finding.
- **GDPR**, for EU users: each use of data has a legal basis, users can access, export, and delete their data, and processors have agreements in place.
- **CCPA**, for California users: check whether the business meets the law's thresholds. If it does, check notices, deletion requests, and opt-out of sale or sharing.
- **Data minimization**: every collected field has a current use. List fields that are stored but never read.
- **Encryption**: data is encrypted in transit and at rest, passwords are hashed, and secrets and personal data stay out of logs and client code.
- **Account deletion**: users can delete their account in the product, and deletion reaches related records, files, and third-party services. App stores may require this too.

### Terms, Payments, and Cancellation

- **Terms of service**: they exist, match the product, and are accepted in a way that can be shown later.
- **Refunds and cancellation**: the rules are clear before purchase and match what the code and support process do.
- **Easy cancellation**: canceling takes no more effort than signing up. See risks 5 and 7 for renewal terms.

### Intellectual Property

- **Name**: the app name does not conflict with a registered trademark. Use `product-name-check` for a first screen.
- **Design and copy**: nothing is copied from a competitor. Ask about sources when text, assets, or class names point to another product.
- **Fonts, images, and icons**: each one has a license that covers this use, including web, app, or commercial use. List any without a known source.
- **Open source**: run a license scan on the dependencies. Check attribution, copyleft terms such as GPL and AGPL, and packages with no license.

### Marketing and Claims

- **Reviews and testimonials**: they are real, and paid or connected endorsements are disclosed. Look for hard-coded quotes, ratings, user counts, and customer logos.
- **Claims**: each factual claim has evidence, especially about health, money, security, and performance.
- **AI-generated content**: it is disclosed where law or platform rules require it, or where users could be misled.

### Business Decisions for the User

- **Company structure**: consider an LLC or local equivalent. It can separate personal and business liability but does not cover everything, including the owner's own wrongdoing.
- **Legal review**: consult a lawyer before scaling, and earlier if the product handles children's, health, or financial data.

## Judge Each Finding

- Give evidence: file and line, URL, or network request. If nothing was found, say where you looked.
- Do not multiply maximum penalties by user counts. Statutory maximums are not predictions, and quoting them as such misleads the user.
- Order the results by likelihood, reach, and effort to fix.

## Report

Start with what should block the launch. Then cover all seven high-risk patterns, and every checklist item that is at risk or not verifiable:

| Risk | Status | Where | Why it matters here | Fix |
| ---- | ------ | ----- | ------------------- | --- |

Use one status for each: at risk, no issue found, not applicable, or not verifiable from code.

Then list:

- Checklist items with no issue found or not applicable, in one line each
- Actions the user must take outside the code
- Questions for a lawyer, especially about children's data or many affected users
- Official sources checked, with dates

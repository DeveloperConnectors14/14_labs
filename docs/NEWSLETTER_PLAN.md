# Newsletter plan (RESEARCHTE-5)

Status: Phase 1 (build) is done on branch `feature/newsletter` and tested locally. Next: review by Baqir, then server setup (Phase 2).
Last updated: 2026-12-03.

## 1. Summary

We add a newsletter to the website:

1. **Issues on the website.** A new section lists newsletter issues. Each issue has its own page. The first topic is agriculture.
2. **Signup.** Visitors subscribe with their email. They must confirm by email before they are added.
3. **Email delivery.** Each issue is emailed to every confirmed subscriber, one email per person, each with its own unsubscribe link.

How it runs:

- A developer adds each issue to the code. There is no admin panel.
- Sending is started by hand at first. Weekly automatic sending comes later.
- Email goes through our existing mail server (`mail.14labs.co`), using the same nodemailer setup as the contact form (`src/app/api/contact/route.js`).

## 2. Scope

In scope:

- Newsletter list page and one page per issue.
- Signup form with email confirmation (double opt-in).
- Unsubscribe link in every email, including one-click unsubscribe in Gmail and Outlook.
- Subscriber storage on the server.
- Manual sending with a test mode.
- Later: weekly automatic sending.

Not in scope:

- An admin panel or a content editor for non-developers.
- Open or click tracking. None is planned.
- Topics other than agriculture. The data format supports them, so they can be added later without changes.
- An RSS feed. It is easy to add later if wanted.

## 3. How it works for each person

**Visitor who subscribes**

1. Enters their email in the signup box (on the newsletter pages).
2. Sees: "Check your inbox to confirm."
3. Receives a confirmation email and clicks the link.
4. Lands on a page with a **Confirm subscription** button and clicks it.
5. Sees: "You're subscribed."

The extra button click matters. Email security scanners open links in emails automatically. Without the button, they would confirm addresses nobody agreed to. Unconfirmed signups expire after 48 hours.

**Subscriber who unsubscribes**

- Clicks the unsubscribe link in any email, then confirms on the page. Or uses the mail app's own "Unsubscribe" button, which works in one click.
- The person is removed at once. They can subscribe again later by going through the confirmation again.

**Developer who publishes an issue**

1. Adds the issue to `src/data/newsletter.js`.
2. Opens a PR into `staging` and checks the page on staging.14labs.co.
3. Releases `staging` to `main`.
4. From their own computer, sends a test email to themselves, then sends to all subscribers with `npm run newsletter` (see section 8).

## 4. Content

### Where issues live

`src/data/newsletter.js`, read only through `src/services/dataService.js`, like the papers. One data entry produces both the web page and the email, so the two never differ.

### Issue format (proposed)

```js
{
  id: "2026-12-agriculture-01",   // used in the URL
  number: 1,
  title: "…",
  date: "2026-12-10",             // publication date (ISO)
  topic: "agriculture",           // matches the research area keys
  summary: "One or two sentences for the list page and email preview.",
  cover: { src: "/media/newsletter/….webp", alt: "…", credit: "…" }, // optional
  sections: [
    { heading: "…", paragraphs: ["…", "…"] },
  ],
  relatedPapers: ["pvp-abamectin-nanoparticles"], // optional, paper ids
  links: [{ label: "…", href: "https://…" }],     // optional sources
}
```

### Content rules

- Report our own work, or clearly cited outside work. No claims that cannot be checked. The audience includes universities.
- Researchers review any text Claude drafts before it is published.
- Have 2–3 issues ready before launch, so the archive does not start empty.

## 5. Website changes

| Item | Details |
|---|---|
| `/newsletter` | List of issues, newest first, with the signup box at the top. |
| `/newsletter/<id>` | Issue page in the style of the paper pages: header, date, sections, related papers, and the signup box at the end. Built at deploy time, like the paper pages. Unknown ids return 404. |
| `/newsletter/confirm` | Page with the **Confirm subscription** button. |
| `/newsletter/unsubscribe` | Page with the **Unsubscribe** button. |
| Footer | A "Newsletter" link in the Research column. The footer signup box was removed on 2026-12-15; a dedicated signup is planned. |
| Navbar | One new row in the Research hover panel, under the "Focus areas" and "Latest papers" columns: the latest issue's title (links to the issue) and "All issues →" (links to `/newsletter`). The same row appears in the phone menu when Research is expanded. The panel keeps its width. No separate navbar link until a few issues exist. |
| Search data | Each issue page sets its own title, description and share image. (The site has no sitemap file yet.) Confirm and unsubscribe pages are marked "noindex". |

The display name (for example "Research letter") is still to be decided. The URL stays `/newsletter` either way.

The section stays hidden until the first real issue is ready.

## 6. Technical design

### 6.1 Storage

**One SQLite database file** (`DATA_DIR/newsletter.sqlite`) in a folder that is kept outside the container (a Docker volume). It uses Node's built-in `node:sqlite`, so there is no extra package to install or compile. Node 22 labels `node:sqlite` "experimental"; the Dockerfile hides only that start-up notice.

- No database server is needed.
- Unlike a plain JSON file, it handles two signups arriving at the same moment safely.
- It is one file, so it is easy to back up.
- Staging and live each have their own file, so they have separate subscriber lists.
- Vercel previews cannot keep files. On previews, the signup box shows "not available".

Tables:

```
subscribers
  id                 integer primary key
  email              text unique (stored lower-case)
  status             'pending' | 'confirmed' | 'unsubscribed'
  confirm_token      text (random; cleared after confirming)
  confirm_expires_at text
  unsubscribe_token  text (random, permanent)
  created_at, confirmed_at, unsubscribed_at   text (ISO)

sends
  issue_id           text
  subscriber_id      integer
  sent_at            text
  error              text (null when sent)
  primary key (issue_id, subscriber_id)
```

The `sends` table makes sending safe to repeat. Nobody gets the same issue twice. If a send stops halfway, running it again continues from where it stopped.

### 6.2 Code layout

| File | Purpose |
|---|---|
| `src/lib/mailer.js` | Shared nodemailer transport built from the existing `SMTP_*` settings. The contact form is changed to use it too (no change in behaviour). |
| `src/lib/subscribers.js` | All database access: add, confirm, unsubscribe, list confirmed, record sends. |
| `src/lib/newsletterEmail.js` | Turns an issue into email HTML and plain text, using the brand colours. |
| `src/lib/newsletterSender.js` | From and Reply-To for newsletter emails. |
| `src/lib/rateLimit.js` | Signup limits per IP address and per email. |
| `src/data/newsletter.js` | Issue content. |
| `src/services/dataService.js` | Adds `getNewsletterIssues()` and `getNewsletterIssue(id)`. |
| `src/components/newsletter/` | `NewsletterSignup` (panel, stacked and footer versions; the footer version is unused since 2026-12-15), `IssueCards` (latest issue, grid card), `IssueArticle`, `SubscriptionStatus` (confirm and unsubscribe cards). These reuse `GradientHero`, `ArticleParts`, `ShareButton`, `CallSection` and the existing tokens. |
| `src/app/newsletter/…` | The pages listed in section 5. |
| `src/app/api/newsletter/…` | The endpoints in 6.3. |

### 6.3 Endpoints

| Endpoint | Method | What it does |
|---|---|---|
| `/api/newsletter/subscribe` | POST `{ email }` | Validates the email, creates or refreshes a pending subscriber, and sends the confirmation email. It gives the same reply for every address, so nobody can find out who has subscribed. |
| `/api/newsletter/confirm` | POST `{ token }` | Marks the subscriber as confirmed. |
| `/api/newsletter/unsubscribe` | POST `{ token }` or one-click form post | Marks the subscriber as unsubscribed. |
| `/api/newsletter/send` | POST, protected | `{ issueId, testTo? , dryRun? }`. `testTo` sends to one address only. `dryRun` only counts recipients. Otherwise it sends to all confirmed subscribers who have not received this issue yet. Returns counts: sent, skipped, failed. |
| `/api/newsletter/subscribers` | GET, protected | Lists subscribers (email, status, dates; never tokens), newest first, with counts per status. `?status=pending|confirmed|unsubscribed` filters the list. |

### 6.4 Every newsletter email includes

- Subject: the issue title. A preview line: the summary.
- An HTML version and a plain-text version.
- A "Read on the website" link.
- A personal unsubscribe link.
- `List-Unsubscribe` and `List-Unsubscribe-Post` headers, which give Gmail and Outlook their one-click unsubscribe button.
- In the footer: the legal name and registered office, "14Labs Research and Technology (Private) Limited · 283-B, GECHS Phase 3, Lahore, Pakistan". Taken from `contactInfo` in `data.js`.
- From: `newsletter@14labs.co` (if created), otherwise `noreply@14labs.co`. Reply-To: `contact@14labs.co`.

### 6.5 Security and abuse protection

- **Send and subscribers endpoints:**
  - Need a secret token (`NEWSLETTER_ADMIN_TOKEN`, at least 32 characters, compared in constant time). Without it they answer 404.
  - 5 wrong tokens from one IP lock that IP out for 15 minutes (decided 2026-12-15).
  - Not blocked in nginx (changed 2026-12-15), so the developer can call them from their own computer with `npm run newsletter`. If the token leaks, change it on the server and in `.env.local`.
- **Subscribe endpoint:**
  - Hidden "honeypot" form field to catch bots.
  - Limit per IP address, using Cloudflare's `CF-Connecting-IP` header.
  - Limit per email address.
  - These limits stop people using the form to send floods of confirmation emails.
- **Tokens:** random and 32 bytes long. Confirmation tokens expire.
- **Data:** the database stores emails and nothing else (no names, IP addresses or tracking). It is never served as a public file.
- **Consent line** under the signup box: "We only use your email to send the newsletter. Unsubscribe at any time."

### 6.6 Sending speed

- Emails are sent one at a time, with a short pause between them (`NEWSLETTER_SEND_DELAY_MS`, default 1000 ms).
- At about 1 email per second, 500 subscribers take about 8 minutes. That is fine for a call made on the server.
- If the list grows past a few thousand, sending moves to a background job.

### 6.7 Settings (`.env` on the server)

| Variable | New? | Example |
|---|---|---|
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Existing | as now |
| `NEWSLETTER_FROM` | New, optional | `newsletter@14labs.co` (falls back to `SMTP_FROM`) |
| `NEWSLETTER_REPLY_TO` | New | `contact@14labs.co` |
| `NEWSLETTER_ADMIN_TOKEN` | New | long random string |
| `SITE_URL` | New | `https://14labs.co` / `https://staging.14labs.co` |
| `DATA_DIR` | New | `/app/data` |
| `NEWSLETTER_SEND_DELAY_MS` | New, optional | `1000` |

If a different sender account is used, `SMTP_USER` and `SMTP_PASS` must belong to that account. Otherwise Stalwart may refuse to send as that address.

### 6.8 Docker and server

- The Dockerfile creates `/app/data`. In `docker-compose.yml` (infra repo `/opt/services`), the live and staging containers each get their own volume at `/app/data`.
- `node:sqlite` is built into Node 22.13 and later, so `node:22-alpine` needs nothing extra.

## 7. Workplan

### Phase 0: Decisions and review

| Task | Owner |
|---|---|
| Review this plan | Baqir |
| Decide the display name ("Research letter", "Newsletter" or "News") | Mehmood / Baqir |
| Decide the sender: create `newsletter@14labs.co`, or use `noreply@` for now | Baqir / Abdullah |
| Decide who writes the issues (team, or Claude drafts and authors review) | Mehmood |

Done when: the plan is approved and the 3 decisions are made.

### Phase 1: Build (draft PR into `staging`)

| # | Task |
|---|---|
| 1.1 | Move the nodemailer setup into `src/lib/mailer.js`. Switch the contact form to it and check that the form still sends. |
| 1.2 | Subscriber store (`src/lib/subscribers.js`) with SQLite, and check that it works in the Docker build. |
| 1.3 | Subscribe, confirm and unsubscribe endpoints, with the abuse protection from 6.5. |
| 1.4 | Confirmation email, and the confirm and unsubscribe pages. |
| 1.5 | Issue data format, `dataService` functions, and one sample issue (marked as a draft). |
| 1.6 | `/newsletter` and `/newsletter/<id>` pages, the signup box, footer and Research-menu links, and the sitemap. |
| 1.7 | Newsletter email template (HTML and text) with unsubscribe headers. |
| 1.8 | Send endpoint with `testTo`, `dryRun` and the `sends` record. |
| 1.9 | Dockerfile change, a `.env.example` with the new settings, and a CHANGELOG entry. |
| 1.10 | Checks: lint, production build, screenshots at 1709px, 1366px and 390px, in light and dark mode. |

Owner: developer (Claude). Done when: the draft PR is open into `staging` and Baqir has reviewed it.

**Status (2026-12-03): built.** Lint and production build pass. Tested on a local dev server with a test mail server: 48 automated checks covering pages, signup, confirmation, resend limits, rate limit, send (dry run, test, real, repeat), one-click unsubscribe, re-subscribe and the contact form all pass. Screenshots checked at 1709px, 1366px and 390px, in light and dark mode. A production build with only the draft issue hides everything (`/newsletter` returns 404, no links). The draft PR is not opened yet.

### Phase 2: Server setup

| Task | Owner |
|---|---|
| Add a volume at `/app/data` for the live and staging containers | Abdullah |
| Add the new `.env` settings on both sites | Abdullah |
| Check SPF, DKIM and DMARC for 14labs.co on Stalwart, so mail does not land in spam | Abdullah |
| Create `newsletter@14labs.co`, if chosen in Phase 0 | Abdullah |
| Include the subscriber database in server backups | Abdullah |

Done when: staging runs with the new settings and the volume.

Example volume for `docker-compose.yml` (live; staging gets its own, e.g. `website-staging-data`):

```yaml
services:
  website:
    volumes:
      - website-data:/app/data
volumes:
  website-data:
```

No nginx rule is needed for the newsletter: the send and subscribers endpoints stay reachable and are protected by the token (see 6.5).

### Phase 3: Test on staging

The newsletter only appears once an issue without `draft: true` exists. Staging is a preview of the live site, so either test with real issue 1 (Phase 4 first), or remove `draft` from the sample issue on a test branch deployed to staging only and never merged.


- [ ] Subscribe, receive the confirmation email, confirm and see "You're subscribed".
- [ ] An unconfirmed link expires after 48 hours (tested with a short expiry).
- [ ] Subscribing twice does not create two subscribers. Subscribing again after unsubscribing works.
- [ ] Bot field and rate limits block repeated signups.
- [ ] Send in test mode to Gmail and Outlook addresses: layout, links and preview line are correct, and the email does not land in spam.
- [ ] The one-click unsubscribe button in Gmail works.
- [ ] Sending the same issue twice sends nothing the second time.
- [ ] The subscriber list survives a container rebuild.
- [ ] The send endpoint cannot be reached from outside the server.
- [ ] The contact form still works.

Owner: developer, with the team testing their own inboxes. Done when: every box is ticked.

### Phase 4: Content

| Task | Owner |
|---|---|
| Write issues 1–3 (agriculture) | Team, or Claude drafts |
| Review the issues for accuracy | Paper authors |
| Pick cover images (free licence, credits recorded in `docs/IMAGE_GUIDE.md`) | Team |

Done when: 3 issues are approved.

### Phase 5: Launch

1. Merge the content into `staging`, check it, then release `staging` → `main`.
2. Deploy 14labs.co.
3. Send issue 1 in test mode to the team, then to all subscribers.

Done when: issue 1 is live on the website and has been emailed.

### Phase 6: Automatic weekly sending (later)

- A weekly scheduled job (cron) on the server calls the send endpoint for the newest issue that has not been sent yet.
- The developer still adds each issue by hand. Only the sending becomes automatic.
- If no new issue exists that week, nothing is sent.

Owner: developer and Abdullah. Done when: one week has been sent automatically, with the result recorded in the server log.

## 8. Sending an issue by hand (after launch)

From your own computer, in the project folder. `npm run newsletter` reads `SITE_URL` and `NEWSLETTER_ADMIN_TOKEN` from `.env.local`; the token must match the one on that site's server.

```sh
npm run newsletter -- list                                    # everyone, with counts
npm run newsletter -- list confirmed                          # one group: pending, confirmed or unsubscribed
npm run newsletter -- send <issue-id> --dry-run               # count who would get it, send nothing
npm run newsletter -- send <issue-id> --test you@14labs.co    # send it only to you
npm run newsletter -- send <issue-id>                         # send to every confirmed subscriber (asks "yes" first)
```

- Add `--local` for `http://localhost:3000` (with Mailpit), or `--live` for `https://14labs.co` (needs `NEWSLETTER_LIVE_ADMIN_TOKEN` in `.env.local`, the live site's token).
- A real send goes in batches of 50 (`limit` in the request), so no request runs into Cloudflare's 100-second limit.
- Running a send again is safe: nobody gets the same issue twice, and failed addresses are retried.
- A draft issue can only be sent with `--test`.
- The script calls `GET /api/newsletter/subscribers` and `POST /api/newsletter/send` (`{ issueId, dryRun?, testTo?, limit? }`) with `Authorization: Bearer <token>`; `curl` works too.

## 9. Risks

| Risk | What we do about it |
|---|---|
| Emails land in spam | Check SPF, DKIM and DMARC before launch. Unsubscribe headers. Sending is slowed down. |
| Weekly issues are not kept up | Have 3 issues ready before launch. Keep the weekly schedule realistic, and move to every two weeks if needed. |
| Inaccurate claims reach universities | Authors review every issue. |
| Subscriber list is lost | Docker volume and server backups. |
| The signup form is used to send unwanted emails | Bot field, rate limits, and the same reply for every address. |
| Personal-data rules (EU readers) | Store only emails. Consent line, easy unsubscribe, no tracking. A privacy notice page can be added later if needed. |

## 10. Open questions

1. Display name: "Research letter" (recommended), "Newsletter" or "News"?
2. Sender: `newsletter@14labs.co` (recommended) or `noreply@14labs.co`?
3. Who writes the issues?
4. Should the signup box also appear on the agriculture paper pages, or only on the newsletter pages and the footer?

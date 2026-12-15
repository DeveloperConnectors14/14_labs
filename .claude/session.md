# Session notes

Short status for the next check-in. Full project rules are in CLAUDE.md.

## Where we are (2026-12-10, updated 2026-12-14)
- PR #19 (`feature/research-letter-issue-1`) is merged into `staging` (merge `921e203`); branch deleted (local and GitHub). Local checkout is on `staging`.
- It contains:
  - **Newsletter issue 1** "China wheat" (`id: china-wheat-2026`, by "the Research Team", dated 2026-12-10), from `D:\Projects\Agriculture-Researchletter\Newsletter\2026-12-china-wheat-issue1-v2.md`. Block format for issues (`src/lib/richText.js`; web `IssueBlocks.jsx`, email `newsletterEmail.js`). Figures in `public/media/newsletter/issue-01/` (PNG/JPG). DOI links; weekly wording; sample issue removed. Cover: Darla Hueske, Unsplash (`cover-wheat-harvest.jpg`; never caption it as China).
  - **"Research letter" renamed to "Newsletter"** everywhere.
  - **Research team** homepage section after "Our focus" (`/#team`, compact one-row layout, order Faisal, Mehmood, Ilyas; portfolio/LinkedIn links), "Research team" link in the Research menu, issue bylines link to `/#team`. Mockup: `design/research-team-mockup.html`.
  - **Article header** (paper and issue pages): caption and title in the same centred 800px column as the text (equal space both sides), title 2px smaller (26/36/46px), `text-wrap: pretty` so lines fill the column.
- 2026-12-10: Email to Abdullah (abdullah@14labs.co, subject "Newsletter server setup (staging first)") opened as a Thunderbird draft for the user to send. It asks for the Phase 2 setup on staging first (volume `website-staging-data:/app/data`, `.env`: `SITE_URL`, `NEWSLETTER_REPLY_TO`, `NEWSLETTER_ADMIN_TOKEN` shared privately; nginx 404 for `/api/newsletter/send`; SPF/DKIM/DMARC; backups) and to pull + rebuild staging. The user has no SSH access to `14labs-new` from this machine.

## Merged into `staging` on 2026-12-15 (branches deleted)
PR #20 and PR #21 (also has the footer "Research team" link and the footer signup row aligned to the footer grid). `staging` also got PR #23 (main merged into staging: CI pipeline, case-study polish) from someone else.
- **`feature/newsletter-subscribers-api`:** private `GET /api/newsletter/subscribers` (admin token; `?status=pending|confirmed|unsubscribed`; returns counts + email/status/dates, never tokens). Files: `src/app/api/newsletter/subscribers/route.js`, `listSubscribers()` in `src/lib/subscribers.js`, shared token check `src/lib/adminAuth.js` (send route uses it too). Plan doc + CHANGELOG updated. Tested on a dev server (5 checks pass). Abdullah must also block this path in nginx (added to his checklist in the plan).
- **`feature/team-on-about`:** Research team moved from the homepage to About us, after "Our values" (same divider). Component now `src/components/research/TeamSection.jsx`; menu "Research team →" and issue bylines link to `/about-us#team`. CLAUDE.md, `data.js` comment and CHANGELOG updated. Lint, build and screenshots (1709 light/dark, 1366, 390) checked.
- Viewing the list on the server: only from the server itself (`curl localhost:3007|3000/api/newsletter/subscribers` with the admin token); the user has no SSH, so Abdullah runs it. A password-protected admin page was offered as a later option.
- Also on 2026-12-14: all subscribers deleted from the local `data/newsletter.sqlite` (local only, not the server).

## Done
- 2026-12-10: PR #19 merged into `staging`. Earlier: PR #15 (newsletter) and PR #18 (focus images) merged into `staging`, branches deleted.
- Live (`main`) is at `747d6dd` (PR #13: registered company name and office address in footer and search data).

## Next step (start here)
- Branch `feature/newsletter-cli` (2026-12-15): `npm run newsletter -- list|send` (`scripts/newsletter.mjs`), wrong-token lockout (`adminGuard`), batched sends (`limit`), docs say NO nginx block. Tested locally with Mailpit (list, filter, dry run, test, cancel, real send, repeat, batch, lockout). If staging mail lands in spam, switch the server `SMTP_*` to a relay (e.g. Brevo), no code change.
- 2026-12-15: User sent Abdullah the message. He is setting up CI/CD for staging.14labs.co (a push to `staging` will deploy automatically, no manual pull) and the newsletter server setup. Once confirmed working, update the Deployment section in CLAUDE.md.
- 2026-12-15: PR #24 (`npm run newsletter`, lockout, batching) merged into `staging` and auto-deployed. Abdullah finished the staging setup: volume works (signups survive deploys), token matches `.env.local`, `list` works (3 subscribers: user's 2 Gmail confirmed, baqir@ pending). BUT nginx on staging blocks `/api/newsletter/send` (HTML nginx 404), so send/--dry-run/--test failed; Abdullah removed the block the same day and the dry run now works (2 to send). Next: test send to Gmail + Outlook (spam check), real send to the 2 confirmed.
- 2026-12-15: Test emails to both Gmail addresses landed in the inbox. Real send of `china-wheat-2026` on staging: 2 sent, 0 failed. Left: Outlook test, check a real email's unsubscribe link, then live setup (volume, `.env` with its own token, no nginx block) and release `staging` → `main`.
- 2026-12-15: Footer newsletter signup row removed at the user's request (a dedicated newsletter signup is planned; ask what it should be when they bring it up). Footer keeps the "Newsletter" link; signup stays on `/newsletter` and issue pages.
- 2026-12-15: Branch `feature/news-menu`: navbar Research ▾ · Services · Case studies · News ▾ · About us; News panel (newsletter issues + Blog coming soon), `/blog` coming-soon page (noindex), footer News column. Blog posts/pages not built yet; ask the user for the first posts.
- (merged as PR #26) Branch `fix/newsletter-cli-blocked-message`: the command now says when nginx blocks a path, or when a site doesn't have the feature yet, instead of "404: no details".
- A message for Abdullah (staging: volume, `.env` lines, SPF/DKIM/DMARC, backups, pull + rebuild, no nginx block yet) was given to the user to send; token to go separately. The 2026-12-10 Thunderbird draft is outdated.
- `.env.local` now has a real admin token and `SITE_URL=https://staging.14labs.co` (local email links point to staging).
- Waiting on Abdullah (staging deploy + newsletter server setup).
- Then on staging.14labs.co: check issue page, `/about-us#team`, Research menu, paper headers; test signup/confirm/unsubscribe, a test send to Gmail and Outlook (spam check), and that the list survives a rebuild (checklist: `docs/NEWSLETTER_PLAN.md` Phase 3).
- Then the same setup on live, then release `staging` → `main`.
- Do NOT release to `main` until Abdullah's server setup is done: publishing the issue turns on signup site-wide.

## Left to do (later)
- Newsletter: Abdullah's server setup (plan §7 Phase 2: volume `/app/data`, `.env`, nginx block for `/api/newsletter/send` and `/api/newsletter/subscribers`, SPF/DKIM/DMARC, backups, optional `newsletter@`); next issues (one a week); automatic weekly sending.
- Optional: change the `/newsletter` list page header photo; swap consensus.app links in the source `.md`.
- Dev-only hydration warning (useId mismatch from the second page load) seen on `feature/newsletter` on 2026-12-03; check whether it still happens on `staging`.
- Release `staging` → `main` once the newsletter server setup is done.
- Verify the X and LinkedIn footer links.

## Local testing
- `.env.local` (git-ignored) points mail at Mailpit: SMTP 127.0.0.1:1025, inbox http://localhost:8025, admin token `local-test-token-at-least-32-characters-long`.
- Start: `mailpit` in one terminal, `npm run dev` in another. Subscribers are in `data/newsletter.sqlite` (git-ignored; delete to start fresh).
- List subscribers: `curl http://localhost:3000/api/newsletter/subscribers -H "Authorization: Bearer <token>"`.
- Test send: `curl -X POST http://localhost:3000/api/newsletter/send -H "Authorization: Bearer <token>" -H "Content-Type: application/json" -d '{"issueId":"china-wheat-2026"}'` (add `"dryRun":true` to only count).
- Spam can't be tested locally (Mailpit catches everything); only on staging.
- Server mail goes through Stalwart over SMTP (`mail.14labs.co:465`, `noreply@14labs.co`), same as the contact form.

## Open questions (need the team)
- Logo permissions for UET, ITU, Yonsei, Udine (fair use) and trademark OK for DFKI, Osaka, Pittsburgh.
- Authors to review Claude-written overviews/findings (meta-review, SLM, air-quality, Zn–Co papers).
- Researchers to confirm the "Open to collaboration on" directions.
- Confirm Ilyas's role, degree and bio.

## Decisions
- Branches (from 2026-11-24): `main` = live, `staging` = preview. New work: branch `feature/…`, `fix/…` or `docs/…` off `staging`, PR into `staging`, then PR `staging` → `main`.
- 2026-12-03: No dead-code/unused-file cleanup (it makes no visible difference). Don't suggest it again; the user will ask if they want it.
- 2026-12-03: Newsletter: agriculture first, developer adds issues, sending by hand first (automatic later). Renamed "Research letter" → "Newsletter" on 2026-12-10.
- 2026-12-10: Article headers use a centred column with pretty wrapping; balanced wrapping and a left-aligned 1000px title were both rejected. The `/newsletter` list page header keeps its own padding.
- 2026-12-14: Research team moved to About us (`/about-us#team`), after the values (was on the homepage from 2026-12-10). Roles: Faisal "Director of Research", Mehmood "Lead AI/ML Researcher", Ilyas "Machine Learning Engineer".
- Cloudflare Pages check always fails; ignore it. Vercel is the check that matters.

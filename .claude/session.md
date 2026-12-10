# Session notes

Short status for the next check-in. Full project rules are in CLAUDE.md.

## Where we are (2026-12-10)
- `feature/newsletter` (PR #15) and `feature/focus-images` (PR #18) are merged into `staging`; both branches deleted (local and GitHub).
- Branch `feature/research-letter-issue-1` (from `staging`) now holds both features:
  - **Newsletter issue 1** "China wheat" (`id: china-wheat-2026`, by "the Research Team", dated 2026-12-10), from `D:\Projects\Agriculture-Researchletter\Newsletter\2026-12-china-wheat-issue1-v2.md`. Block format for issues (`src/lib/richText.js`; web `IssueBlocks.jsx`, email `newsletterEmail.js`). Figures in `public/media/newsletter/issue-01/` (PNG/JPG). consensus.app links replaced by Crossref DOIs; weekly wording; sample issue removed.
  - **Research team** (merged in from `feature/research-team`): homepage section after "Our focus" (`/#team`, compact one-row layout, order Faisal, Mehmood, Ilyas; portfolio/LinkedIn links), "Research team →" in the Research menu, issue bylines link to `/#team`. Mockup: `design/research-team-mockup.html`.
- Issue 1 cover: Darla Hueske, Unsplash (wheat harvest, North Dakota; `cover-wheat-harvest.jpg`). A Wuxi "wheat" photo was rejected: it shows rice.
- Waiting on: Ilyas's role/degree confirmation.

## Done
- 2026-12-03: Merged PR #14 (branch workflow docs) into `staging` (merge `402105b`); `docs/branch-workflow` deleted.
- Live (`main`) is at `747d6dd` (PR #13: registered company name and office address in footer and search data).

## Next step (start here)
- User reviews the issue locally, then commit, PR into `staging`, check staging.14labs.co.
- Do NOT release to `main` until Abdullah's server setup is done: publishing the issue turns on signup site-wide.

## Left to do (later)
- Newsletter: Abdullah's server setup (plan §7 Phase 2: volume `/app/data`, `.env`, nginx block for `/api/newsletter/send`, SPF/DKIM/DMARC, backups, optional `newsletter@`); next issues (one a week); automatic weekly sending.
- Dev-only hydration warning (useId mismatch from the second page load) seen on `feature/newsletter` on 2026-12-03; check whether it still happens on `staging`.
- Release `staging` → `main` (CLAUDE.md branch docs; later the newsletter and header alignment).
- Verify the X and LinkedIn footer links.

## Local testing
- `.env.local` (git-ignored) points mail at Mailpit: SMTP 127.0.0.1:1025, inbox http://localhost:8025, admin token `local-test-token-at-least-32-characters-long`.
- Start: `mailpit` in one terminal, `npm run dev` in another. Subscribers are in `data/` (git-ignored; delete to start fresh).
- Comparison mockups (current vs proposed issue layout, header alignment) are in the scratchpad `issue-layout/` folder; not in the repo.

## Open questions (need the team)
- Logo permissions for UET, ITU, Yonsei, Udine (fair use) and trademark OK for DFKI, Osaka, Pittsburgh.
- Authors to review Claude-written overviews/findings (meta-review, SLM, air-quality, Zn–Co papers).
- Researchers to confirm the "Open to collaboration on" directions.
- Confirm Ilyas's role and bio.

## Decisions
- Branches (from 2026-11-24): `main` = live, `staging` = preview. New work: branch `feature/…`, `fix/…` or `docs/…` off `staging`, PR into `staging`, then PR `staging` → `main`.
- 2026-12-03: No dead-code/unused-file cleanup (it makes no visible difference). Don't suggest it again; the user will ask if they want it.
- 2026-12-03: Newsletter: agriculture first, developer adds issues, sending by hand first (automatic later), name "Research letter" (renamed to "Newsletter" on 2026-12-10).
- 2026-12-03: Issue page and paper page headers line up with the text column; the `/newsletter` list page header keeps its own padding.
- Cloudflare Pages check always fails; ignore it. Vercel is the check that matters.

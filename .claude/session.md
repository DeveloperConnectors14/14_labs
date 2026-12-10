# Session notes

Short status for the next check-in. Full project rules are in CLAUDE.md.

## Research team (2026-12-10)
- Branch `feature/research-team` (from `staging`): homepage "Research team" section after "Our focus" (`/#team`, compact one-row layout, order Faisal, Mehmood, Ilyas), "Research team →" link in the Research menu, issue bylines link to `/#team`. Mockup: `design/research-team-mockup.html`. Lint, build and screenshots (1709 / 1366 / 390, dark, both menus) pass.
- Waiting on: Ilyas's role/degree confirmation. The issue-1 date change (2026-12-10) is in `git stash` for `feature/research-letter-issue-1`.

## Done
- 2026-12-03: Merged PR #14 (branch workflow docs) into `staging` (merge `402105b`); `docs/branch-workflow` deleted.
- Live (`main`) is at `747d6dd` (PR #13: registered company name and office address in footer and search data).

## Left to do
- Newsletter (RESEARCHTE-5): **Phase 1 built** on `feature/newsletter`, draft PR #15 (commit `bfd3757`). 2026-12-03: issue-page layout changes + header aligned to the text column (paper pages too), uncommitted. Open: dev-only hydration warning (useId mismatch) on this branch, not on `staging`; not yet traced. Lint, build, 48 local end-to-end checks and screenshots pass. Next: commit + draft PR into `staging` for Baqir (only when the user asks); then Abdullah's server setup (plan §7 Phase 2); then real issues (authors) and staging test (plan §7 Phase 3).
- Release `staging` → `main` so CLAUDE.md on `main` shows the new branch setup (docs only, no site change).
- Verify the X and LinkedIn footer links.

## Open questions (need the team)
- Logo permissions for UET, ITU, Yonsei, Udine (fair use) and trademark OK for DFKI, Osaka, Pittsburgh.
- Authors to review Claude-written overviews/findings (meta-review, SLM, air-quality, Zn–Co papers).
- Researchers to confirm the "Open to collaboration on" directions.
- Confirm Ilyas's role and bio.

## Decisions
- Branches (from 2026-11-24): `main` = live, `staging` = preview. New work: branch `feature/…`, `fix/…` or `docs/…` off `staging`, PR into `staging`, then PR `staging` → `main`.
- 2026-12-03: No dead-code/unused-file cleanup (it makes no visible difference). Don't suggest it again; the user will ask if they want it.
- Cloudflare Pages check always fails; ignore it. Vercel is the check that matters.

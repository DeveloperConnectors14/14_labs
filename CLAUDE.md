# CLAUDE.md

Guidance for Claude Code working on the 14Labs website. Read this before any task.

## Working rule: analyse first, build after approval

For every request from now on:

1. **Critically analyse it first.** Before changing any code, say whether it's a good idea for the website and why: benefits, downsides, risks (UX, credibility with universities, performance, legal), and better alternatives if there are any.
2. **Wait for a second review.** Don't build until the user replies after that analysis and confirms.
3. **Then build it**, and verify it: lint, production build, and headless-browser screenshots at desktop (~1709px and 1366px) and mobile (390px). Look at the screenshots.

Other standing rules:
- **Branches (standardised 2026-11-24):** `main` = live on 14labs.co (GitHub default), `staging` = preview on staging.14labs.co. Each change gets its own short-lived branch from `staging`, named `feature/<what>`, `fix/<what>` or `docs/<what>`; PR it into `staging`, check staging.14labs.co, then PR `staging` → `main` to release, and delete the change branch after merging. Don't commit, push or open PRs unless asked.
- Keep code well structured and optimised: data lives in `src/data/*.js` and is read only through `src/services/dataService.js`. Reuse existing components, tokens (`src/theme/tokens.js`) and theme styles instead of adding one-off styles.
- Ask before spending paid AI credits (Figma/Canva image generation), and confirm the target account first.

## Positioning and brand

- **14Labs, Lahore, Pakistan: AI Engineering, Applied Machine Learning & Research.** Always write the name as **"14Labs"** (no space), including metadata, the footer and emails.
- **Legal name (incorporated 2026-11-12):** the company is registered with SECP as **14LABS RESEARCH AND TECHNOLOGY (PRIVATE) LIMITED** (SECP prints names in capitals). On the site it is written in normal case, "14Labs Research and Technology (Private) Limited", and appears **only** in the footer copyright line and `legalName` in the search-engine data (`contactInfo.legalName` in `data.js`); everywhere else use the brand name "14Labs". The registered office, **283-B, GECHS Phase 3, Lahore, Pakistan** (`contactInfo.registeredAddress`), appears in the same two places only (footer copyright line, and `address` in the search-engine data); the logo column and Contact column keep the short "Lahore, Pakistan". The user chose **not** to show the SECP registration number (CUIN).
- Audience includes universities (MOU discussions), so claims must be accurate and verifiable: no fake testimonials, no unverifiable stats, no implied partnerships.
- Brand colours: navy `#0A3B60`, teal `#00D3B1`. Teal is an accent for 2–3 key items per screen, not a fill colour.
- Design reference is deepmind.google, but **copy its layout only, never its theme**: keep the site's own colours, fonts, radii and button styles.

## Site structure (current decisions)

### Navbar (`src/components/common/Navbar.jsx`)
- Logo far left, links right beside it: **Research ▾ · Services · Case studies · News ▾ · About us** (News added 2026-12-15; order chosen with the user: Case studies stays next to Services as proof for clients, as deeplearning.ai keeps business pages together and puts its newsletter and blog under "News"). There's no Contact link. Research, Services and Case studies are homepage sections (`/#research`, `/#services`, `/#case-studies`); the News label links to `/newsletter`; About us is a separate page.
- Right-hand button: **"Let's connect"** (→ `/contact`), 15px text. Links are also 15px (IBM Plex Mono, weight 500, capitals).
- **Height: 64px on phones/tablets, 72px from laptops up** (was 80–104px; changed 2026-10-26). Set once as `NAV_HEIGHT` in `tokens.js`; the bar, its spacer, the mobile menu and the `/#anchor` scroll offset (`NAV_SCROLL_MARGIN`) all use it, so change it only there.
- **Research hover panel (2026-10-26):** hovering **Research** (150 ms delay; 200 ms grace when leaving) opens a small panel: *Focus areas* (the 4 areas with icons, linking to `/#focus-<topic>`, which opens and scrolls to that row in "Our focus") and *Latest papers* (the 3 most recently published, with dates), plus "All research →" (`/#research`) and "Research team →" (`/about-us#team`). Built from data by `getNavMenus()` in `dataService.js` (`menu` key on the nav item); components in `src/components/common/NavMenu.jsx`. The label stays a link; a small arrow beside it opens the panel by click or keyboard, Escape closes it. The bar turns solid while the panel is open. On phones, Research has an expand arrow in the menu showing the same links. **Research and News have panels** (a Case studies panel was built and removed earlier at the user's request; Services, Case studies and About have none). The Research panel no longer has a newsletter row (moved to News on 2026-12-15).
- **News panel (2026-12-15):** *Newsletter* (the 2 newest published issues with "Issue 01 · date", or "Coming soon") and *Blog* ("Coming soon" with the planned topics), plus "All issues →" and "Blog →". Built in `getNavMenus()` (`news`).
- **Side margins = page margins** (`SECTION_PX`: 16px phones, 32px desktop; toolbar `disableGutters`). The logo has no button padding and the phone menu icon is pulled into its padding (`mr: -1`), so the logo and the right-hand button/icon line up exactly with the content below.
- On `/` and `/research/*` the bar is transparent over the dark hero (white links, an **all-white** `logo-white.svg`) and turns solid white, with the colour logo, on scroll or when the mobile menu opens. Other pages use the solid white bar.

### Homepage hero (`src/components/home/HeroSection.jsx`)
- Full width (no margins or rounded corners), full screen height (`100svh`).
- Background: three rotating photos (`HeroSlideshow.jsx`, data `heroSlides` in `data.js`): Agriculture, Materials, Energy (Unsplash: Bernd Dittrich, Clayton Cardinalli, Shio Yang — a city street grid glowing at night from above ("the grid"; chosen over solar-farm and pylon photos); no usable real hydrogen photos exist on Unsplash; files in `public/media/hero/`). Crossfade every 5s (1.2s fade; shortened from 7s on 2026-10-26 so visitors see all three themes before scrolling); first photo loads with priority; rotation pauses off-screen / hidden tab; reduced-motion visitors see only the first photo. Light overlays (user asked for less gradient): brand tint at 20%, a soft dark radial behind the headline, a dark bottom fade for the logo strip, and a subtle text shadow on the headline. A background grid was tried and removed; `HeroGrid.jsx` is unused.
- The three slides match three of the four "Our focus" areas (Energy, Materials, Agriculture); Environment has no slide (a 4th slide would lengthen the cycle).
- Headline: "AI Engineering, **Applied Machine Learning** & Research", with "Applied Machine Learning" in teal. Sizes 34 / 44 / 58px; balanced wrapping.
- Two buttons:
  - **Research:** teal, smooth-scrolls to `#research`.
  - **AI services:** white outline, → `/services`.
- Removed on purpose: the subline, the location caption, the "Work with us" button and the scroll arrow.
- **Collaborator strip** at the bottom (`CollaboratorStrip.jsx`):
  - Label: "Co-authored with researchers from".
  - 7 institutions, one per country: DFKI, UET Lahore, Istanbul Technical University, Yonsei, Osaka Metropolitan, University of Pittsburgh, University of Udine. Data: `collaborators` in `data.js`.
  - Logos are white, 32px tall in 60px tiles (28 / 56px on phones). Tiles are frosted glass (dark translucent fill + backdrop blur) so logos read on every hero photo; the label is near-white with a soft shadow. On mouse hover the tile turns white and the logo shows its original colours. Seal-only logos get a text `label`.
  - Never phrase these as partners or "worked with". They are co-authors' affiliations.

### Homepage order (`src/app/page.jsx`)
Hero → Research carousel → Our focus (research areas) → Services → Case studies → contact call to action. (The short mid-page call-to-action box was removed as repetitive.)

Removed from the homepage: pricing, "Challenges we can overcome", research output/impact stats, "What sets us apart", tech stack, testimonials, trusted brands, and the research team (on the homepage 2026-12-10 to 2026-12-14, then moved to About at the user's request).

### Research carousel (`src/components/research/`)
- Directly under the hero, with no heading text. Its background stays light (a dark section behind the cards was tried and rejected).
- Layout copied from DeepMind:
  - cards **400 × 600 (2:3)**, **48px gap**
  - first card aligned to a centred 3-card row (1296px), row bleeds off the right edge
  - native scroll-snap (no Swiper)
  - round arrows float centred at the left/right edges and hide at either end and on touch screens
- Card (`ResearchCard.jsx`):
  - The image fills the whole card. Like DeepMind's cards, only a few items sit on top: a 2–3 word `shortTitle` (22px, one line; two allowed on phones), a `blurb` description of up to 2 lines, and a small teal "LEARN MORE" pill (14px, the theme's mono font). Unpublished papers also get a small "UNDER REVIEW" tag above the title. Journal names, years and the DFKI note are not on cards; they're on each paper page.
  - The whole card links to `/research/<id>`.
  - Light images use dark text over a white fade. Images marked `imgTone: "dark"` use white text over a dark fade.
- Card images: see "Card images are real photos" below.
- **Card images are real photos (all 11 done):** free Unsplash/Pexels photos as `research/<id>-photo*.webp` with `imgTone: "dark"`; credits are in comments in `publications.js` and in the status table in `docs/IMAGE_GUIDE.md` (shareable with the team). The old AI images (`research/<id>-dark.webp` and `<id>.webp`) are unused. When replacing a file, give it a new name: the image cache keeps serving the old version under the same name.
- The same carousel shows "More research" (all other papers, same topic first) on each paper page.

### Paper pages (`src/app/research/[paperId]/page.jsx`)
- Statically generated for every paper; unknown ids return 404.
- Hero (`GradientHero`): full width, caption plus full title. **All 11 papers now have their own header photo** (`heroImg`, `research/<id>-hero.webp`, separate from the card image `img`; Unsplash, picked by the user from a contact sheet on 2026-10-26; credits in `publications.js` and `docs/IMAGE_GUIDE.md` §6a), shown behind the title with a dark navy fade (stronger on phones) and a soft text shadow. Optional `heroPosition` sets the crop (used for the fire and Ti6Al4V papers). Without `heroImg` the header falls back to the brand gradient. Caption and title start on the left edge of the 800px text column below (`alignToArticle`, column width `ARTICLE_WIDTH` in `tokens.js`; added 2026-12-03 so header and text line up), title in the same centred 800px column (equal space left and right; changed 2026-12-10), 2px smaller than the theme h1 (26 / 36 / 46px), wrapped with `text-wrap: pretty` so lines fill the column (balanced wrapping left a gap on the right), and hyphens shown as non-breaking (U+2011) so words like "meta-review" never split across lines; the stored title is unchanged.
- Body sections, in order:
  1. Authors (team members in bold)
  2. View paper ↗ / DOI ↗ buttons
  3. Overview
  4. Key findings
  5. The note "This is our summary of the paper…"
  6. Details (Journal, Published, Volume, Pages, DOI)
  7. Topics
  8. Cite (with Copy button)
- Under-review papers show their status, "Submitted to", and no findings or citation.
- Directors per paper and countries involved: requested, then **skipped for now**.

### Publications data (`src/data/publications.js`)
- 11 papers: 5 published and 6 under review. Work-in-progress papers are excluded.
- "Ensemble-Based Solar Irradiance…" is the same paper as "Hybrid Ensemble…", so it's listed once.
- Bibliographic details come from Crossref.
- The overviews and findings for the meta-review, SLM, air-quality and Zn–Co papers were written by Claude from the abstracts. **The authors should review them.** The fatigue paper's text was supplied by the user.
- `shortTitle` is used on cards; the full title is used elsewhere.

### "Our focus" section (`src/components/research/ResearchAreas.jsx`)
- Layout from a reference site: heading "Our **focus**" (no intro line, removed at the user's request) and a large photo on the left; a numbered accordion (01–04) of the research areas on the right. One row open at a time (first by default); the open row shows the area's description, then "Open to collaboration on" with 3 future directions per area (`directions` in `researchAreas`, rendered with the shared `DashList`). **No paper links and no paper count** (user's choice, 2026-10-26).
- The directions are future work, not track record, so keep the "Open to collaboration on" label. They were drafted by Claude from the team's methods (forecasting, explainable ML, computer vision); **the researchers should confirm** each one.
- **Areas are sectors (2026-10-26):** Energy (4 papers: 3 solar forecasting + Zn–Co hydrogen catalysts), Materials (4: Ti6Al4V properties, fatigue, SPS, TEM imaging), Environment (2: air quality, fire safety), Agriculture (1, under review: abamectin nanoparticles; described as "our newest research area"). Each paper's `topic` (`energy` / `materials` / `environment` / `agriculture`) maps it to an area; the paper page caption shows the area name.
- **Order is fixed by hand** in `researchAreas` in `data.js` (currently most papers first). Don't sort it automatically; the user reorders it when needed.
- Alignment (desktop): the list's first divider lines up with the top of the heading's letters (10px offset). The photo keeps a fixed 3:2 shape (a stretch-to-list version squashed it when rows were closed, so the user rejected it); bottoms may differ slightly depending on the open row.
- Photo: `public/media/focus-microscope.webp`, an Unsplash photo by Yassine Khalfalli (free for commercial use, no attribution required), used as the original colours. A navy-to-teal duotone version was discussed as an option.

### Case studies
- There is no case-studies listing page or services page any more: `/services` and `/case-studies` permanently redirect (in `next.config.mjs`) to `/#services` and `/#case-studies`. The case-study detail pages `/case-studies/<id>` are kept; homepage case cards link to them. Service cards are plain (not links), and the services section has no "Explore services" button.
- No dates on case studies (the "1st January 2024" placeholders were removed).
- Both case studies use `layout: "article"` (layout copied from a DeepMind blog post, in the site's own style, light background, solid white navbar): `CaseHeader` (centred "Case study · <industry>" meta line, centred title, **SEE THE ARCHITECTURE** (`ScrollToButton`, smooth-scrolls to the pipeline section `#architecture`) + `ShareButton`, a large rounded cover, then the subtitle as a centred lead) → `CaseArticle` (Project details, The challenge + cost callout, Our approach, Results if any, Key features, Technology chips) → pipeline diagram → More case studies → call to action. A LET'S CONNECT header button was removed because it duplicated the navbar. AI Find Sites has real photos (Unsplash, free licence): cover `cases/find-sites-cover.webp` (aerial suburb, 21:9) and card `cases/find-sites-card.webp` (skyscrapers). AI Admission Counselor: cover `cases/admission-cover.webp` (university campus, Zhanhui Li) and card `cases/admission-card.webp` (graduation cap, Dragos Blaga), both Unsplash. The old `case1.png`/`case2.png` are no longer used.
- **Title animation (2026-10-26):** the case-study title (`CaseHeader`) reveals letter by letter, each letter sharpening from a soft blur (motion copied from a reference recording; our own font and colours). `src/components/general/AnimatedText.jsx`, CSS only: 25 ms per letter, 0.4 s each, so about 1.2–1.3 s for our titles; plays once per load. The `h1` carries the full title as `aria-label` (letters are `aria-hidden`); reduced-motion visitors see it instantly. **Case-study titles only:** not on paper pages (long academic titles, sober tone), the homepage hero (already has the slideshow) or paragraphs.
- Shared article pieces: `src/components/general/GradientHero.jsx` and `ArticleParts.jsx` (`SectionTitle`, `DetailsList`, `DashList`), used by both paper pages and the case-study article.

### Services
4 services: Applied ML & forecasting, Research & academic collaboration, Multi-agent systems, Custom AI solutions.
- Homepage service cards always show number, title, description and up to 3 tag chips (nothing is hidden behind hover); the whole card links to `/services`, and hover only adds the teal→navy gradient. An "Explore services" button sits under the intro on the left.
- Both the homepage service cards and the case-study challenge cards use the shared `src/components/general/NumberedCard.jsx` (number + divider, title, description always visible; hover only adds the teal→navy gradient).

### Light / dark theme
- **Light is the default for everyone** (even if their device is in dark mode); dark mode is opt-in via the sun/moon button in the navbar (`ThemeToggle.jsx`, next to "Let's connect"; beside the menu icon on phones) and remembered by MUI (`localStorage` key `mui-mode`). Chosen so every visitor, e.g. a university contact, first sees the same official look.
- Built on MUI CSS-variable colour schemes (`src/contexts/ThemeContext.jsx`: `colorSchemes.light/dark`, class on `<html>`); `InitColorSchemeScript` in `layout.jsx` applies the saved choice before first paint (no flash).
- Dark palette: background `#071521`, cards `#0D2131`, text `#E6EDF3`, grey `#93A4B3`, teal unchanged. `palette.brand.navy/teal` stay fixed in both modes: use `brand.navy` for labels on teal buttons and white tiles. The hero, research cards, paper headers and the call-to-action box look the same in both modes.
- Rules for new code: use palette names (`text.primary`, `background.paper`, `divider`, `SOFT_GRADIENT` from tokens) instead of hex values; for scheme-specific elements use `showInScheme()` (`src/theme/colorScheme.js`) or `theme.applyStyles("dark", …)`; check new UI in both modes. Logos: `ThemedLogo` (colour / `logo-dark.svg` / `logo-white.svg` over the hero).

### Fonts
- Instrument Sans (text and headings) and IBM Plex Mono (buttons, labels, navbar) are self-hosted with `next/font` in `layout.jsx` with real weights (sans 400–700, mono 400–600), so bold text isn't faked by the browser and visitors make no request to Google. Use `FONT_SANS` / `FONT_MONO` from `tokens.js`; never write the font names in components. Inter was removed (unused).

### Writing style
- All headings, labels and tags use **sentence case** ("Our services", "Key features", "Contact us"). Keep names (case-study titles, people), acronyms (AI, ML, QA) and brands as they are. The hero tagline and the 2–3 word research card titles stay title case.

### About page (`src/app/about-us/page.jsx`)
Sections in order:
1. Vision as the headline: "Machine learning research that solves humanity's real problems", then one paragraph (the four research-area tags were removed as repetitive)
2. Mission
3. Four values from the "14Labs Research – Main Document"
4. Research team (`TeamSection`, anchor `/about-us#team`), after the values with the same thin divider

Layout (polished 2026-10-26): mission and values share one two-column layout ("Our **mission**" / "Our **values**" heading on the left, content on the right, a thin divider between); the mission is plain large navy text (no box). The intro paragraph names the four focus areas. All copy (`vision`, `visionHighlight`, `intro`, `mission`) lives in `about` in `data.js`.
5. Contact call to action

The research stats were removed at the user's request ("for now"). The old large-card `ResearchTeam.jsx` is unused.

### Research team (`team` in `data.js`)
- **About page section (moved from the homepage on 2026-12-14 at the user's request; it was on the homepage from 2026-12-10 because few visitors open About):** `src/components/research/TeamSection.jsx`, after "Our values", anchor `/about-us#team`. Heading/intro from `teamSection` in `data.js`; people in `team` order (Faisal, Mehmood, Ilyas). Compact on purpose (user found big photo cards too large): heading with the intro under it, then one row of three from laptop width up, each a 96px photo with name, role, `education` and only portfolio/LinkedIn links beside it and a thin line above (like "Our focus"); stacked rows on phones and tablets. Newsletter issue bylines and the Research menu's "Research team →" link to `/about-us#team`. Design mockup: `design/research-team-mockup.html`.
- Faisal Ali, Mehmood Ul Haq and Muhammad Ilyas. Photos come from the research doc's Drive links.
- Ilyas's role and bio were drafted from his portfolio and need confirming.
- `aliases` and `otherTeamAuthors` (Muhammad Baqir) control the bold names in author lists.

### Contact call to action (`src/components/general/CallSection.jsx`)
- Used at the bottom of every page. Brand gradient box; content aligned to the page edge: headline, subline (85% white) and a small "Start a conversation →" pill on the left; email and phone as grouped, clickable rows with icons (`mailto:` / `tel:`) on the right. Only the contact version exists now; the `contact` prop is accepted but ignored.

### Newsletter — built 2026-12-03 on `feature/newsletter`, not yet released
- Plan and status: `docs/NEWSLETTER_PLAN.md` (RESEARCHTE-5); design mockup `docs/mockups/newsletter-mockup.html`.
- Name **"Newsletter"** (renamed from "Research letter" on 2026-12-10 at the user's request; the `/newsletter` page caption is "Weekly · Agriculture" so the word isn't repeated), topic agriculture first. Issues live in `src/data/newsletter.js` (one entry builds both the web page and the email); a developer adds each issue. `draft: true` issues show only in `npm run dev` and can only be test-sent. Issue text uses a small block format (`src/lib/richText.js`: paragraphs with bold/italic/links, notes, lists, tables, figures); figures and covers must be PNG/JPG because mail apps don't show WebP. Issue 1 (China wheat, by "the Research Team", 2026-12-10) is the first real issue; the letter is weekly.
- Pages: `/newsletter` (list + signup), `/newsletter/<id>` (issue, paper-page style), `/newsletter/confirm` and `/newsletter/unsubscribe` (button pages, noindex). Links: the News menu (latest issues), "Newsletter" in the footer News column. **No signup in the footer** (removed 2026-12-15 at the user's request; a dedicated newsletter signup is planned). Signup boxes are only on `/newsletter` and at the bottom of each issue page. **All of it stays hidden until a non-draft issue exists** (`hasNewsletter()`).
- Issue page layout (2026-12-03): header aligned to the text column, "← All issues" link, optional byline (`authors`, plus `checkedByAuthors` only once the paper's authors have read it), date + Share on one line, key points as an "In short" box under the summary, previous/next links only when those issues exist.
- Signup is double opt-in (confirm link valid 48 h, confirmed by a button click, same reply for every address, honeypot + rate limits). Subscribers are stored in SQLite via Node's built-in `node:sqlite` at `DATA_DIR/newsletter.sqlite` (`/app/data` in Docker; needs a volume). Only emails are stored.
- Sending is by hand from the developer's own computer: `npm run newsletter -- list [status]` and `npm run newsletter -- send <issue-id> [--dry-run | --test <email>]` (`scripts/newsletter.mjs`; reads `SITE_URL` + `NEWSLETTER_ADMIN_TOKEN` from `.env.local`; `--local`, `--live` with `NEWSLETTER_LIVE_ADMIN_TOKEN`). It calls `GET /api/newsletter/subscribers` and `POST /api/newsletter/send` (`dryRun`, `testTo`, `limit`; real sends go in batches of 50 for Cloudflare's 100 s limit; repeats are safe). **These endpoints are not blocked in nginx** (decided 2026-12-15, so the user can manage the newsletter without SSH); they need the admin token, and 5 wrong tokens lock an IP out for 15 minutes (`adminGuard` in `src/lib/adminAuth.js`). One email per subscriber with a personal unsubscribe link and one-click `List-Unsubscribe` headers. Mail uses the shared `src/lib/mailer.js` (contact form uses it too). Settings: `.env.example`.
- Open: Baqir's review; server setup by Abdullah (in progress 2026-12-15: volume, `.env`, SPF/DKIM/DMARC, backups, optional `newsletter@14labs.co`; no nginx block); real issues written and reviewed by the authors; automatic weekly sending later.

### Blog — "coming soon" since 2026-12-15
- `/blog` (`src/app/blog/page.jsx`, `src/components/blog/BlogComingSoon.jsx`): "Our blog is coming soon", the planned topics, and "Read now" links (newsletter, case studies, papers). **noindex** while there are no posts. Navbar is transparent over its dark header (`hasDarkHero`).
- Data: `blog` and `blogPosts` in `src/data/blog.js` (empty); `hasBlog()` in `dataService.js`. The blog covers paper explainers, how we build things, and team news; the newsletter stays the weekly research summary by topic.
- Not built yet: the post list and post pages. Build them with the first post (reuse the newsletter's issue layout and `richText` blocks), then drop the noindex and the "Coming soon" tags (they follow `hasBlog()`).

### Footer
Five columns: brand/tagline/location, Explore, Research (Publications, Our focus, Research team), News (Newsletter, Blog with a "Coming soon" tag until the first post; `soonUnless` in `footerColumns`), Contact (email, phone, LinkedIn, X). "© {year} 14Labs Research and Technology (Private) Limited · 283-B, GECHS Phase 3, Lahore, Pakistan. All rights reserved." (one line on desktop; on phones the company name and the address each get their own line) **No privacy policy page** (the user doesn't want one). Contact details come from `contactInfo` in `data.js`.

## Open items

- **Logo permissions:**
  - UET, ITU, Yonsei and Udine logos are marked "fair use" on Wikipedia, so permission is needed before going live.
  - DFKI, Osaka and Pittsburgh are public domain, but they're still trademarks.
- **Unused files to delete** (deleting was blocked earlier):
  - `src/components/home/`: `PricingSection.jsx`, `ChallengesSection.jsx`, `SuccessStories.jsx` (the only remaining lint errors), `TrustedBrands.jsx`, `ImpactSection.jsx`, `WhyChooseUs.jsx`, `ToolsSection.jsx`
  - `src/components/research/ResearchTeam.jsx` (old large-card team section, replaced by `TeamSection.jsx`)
  - Old images in `public/media`: `trustedBrand1–6.png`, `person.png`, `challangeIcon1–4.png`, `feature1–3.png`, `service1.png`, `hero.png`, `hero-research.webp`
  - Unused partner logos: `partners/rptu*`, `partners/gazi*`
  - Unused tech logos: `tech_stacks/pytorch|tensorflow|scikitlearn|jupyter-original.svg`
  - After those deletions, the `swiper` package can be uninstalled.
- The X and LinkedIn footer links haven't been verified.

## Deployment

- **Official flow:** merge on GitHub, then pull on the VM. Server: `14labs-new` (SSH alias), behind Cloudflare and nginx.
  - **14labs.co** = `/opt/services/website` → `src/` tracks branch **`main`**, port 3000.
  - **staging.14labs.co** = `/opt/services/website-staging` → `src/` tracks branch **`staging`** (preview of upcoming changes), port 3007.
  - **Old versions are archive tags, not branches** (2026-11-24): `archive/previous-live` (site just before the 2026-10-26 release; staging's old fallback), `archive/previous-site` (pre-redesign site, `b505e41`), `archive/old-main` (the old TypeScript `main`, last change 2026-05-05; it was GitHub's default and Vercel's production branch while 14labs.co ran `new-project`), `archive/site-revamp` (hadiscript's unmerged work, Sept 2026), `archive/use-cases`. Restore one with `git switch -c <name> archive/<tag>`. `new-project` was renamed to `main` (GitHub redirects the old name).
  - Deploy: `cd /opt/services/<site>/src && sudo -u abdullah git pull --ff-only origin <branch> && cd .. && sudo docker compose up -d --build`. Folders belong to `abdullah`, who maintains the infra repo `/opt/services` (14labs-infra); tell him when the branch mapping changes.
  - Rollback for 14labs.co: check out a known good commit or tag in `website/src` (e.g. `git checkout <sha>` or `archive/previous-live`), rebuild, then fix forward on `main`.
- **Runtime: Node 22** (`FROM node:22-alpine` in both Dockerfile stages; moved from end-of-life Node 20 on 2026-10-26 for the October 2026 Node.js security release, PR #11). Keep the floating `22-alpine` tag so rebuilds pick up patches.
- First research-redesign deploy: PR #5 (`feature/next-changes` → `new-project`, now `main`), merge commit `3be6f48`, on 2026-10-24.
- The repo's **Cloudflare Pages** check fails on every commit, including ones before the redesign; it is not what serves the site. Vercel previews succeed.
- **Contact form email:** `/api/contact` sends via the self-hosted Stalwart server on the same VM (`mail.14labs.co:465`, TLS) as **`noreply@14labs.co`** (a sending-only user account created 2026-10-24) to `contact@14labs.co`, a Stalwart mailing list that forwards to baqir@ and abdullah@. The SMTP settings and password live only in each site's server `.env` (backups `.env.bak-20261024`); recreate the container after changing them. Stalwart 0.16 is managed via JMAP (`x:Account/set` etc. at `https://mail.14labs.co/jmap/`) or its web admin; there is no `/api` REST endpoint.

## Tools and accounts

- **Second Google Drive:** a local MCP server `gdrive-separate` connected to **baqir@14labs.co**. It uses Google Cloud project `claude-drive-14labs-261020` (Drive and Docs APIs enabled; Sheets is not).
- **Research main doc:** `1HPJdYAN_imZ1t7ZvxCINLB1U1nMpfAbajHjvaCzJZ04`. It holds the vision, mission, values, team and the contacts sheet link.
- **Figma** (for image generation): the connector is signed in as baqir@14labs.co (View seat). Website images are in the file "14Labs – Website images".
- **Browser checks:** `playwright-core` is installed in `/tmp/pw`, driving `/usr/bin/google-chrome`.

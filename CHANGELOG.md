# Changelog

User-visible changes to the 14Labs website.

## [Unreleased]

### Added
- Newsletter section on the homepage, after "Our focus": a short description, the email signup, and the latest issue as a card with a link to the one before it. It only shows once an issue is published.
- Newsletter issue 2, "What AI gets right, and wrong, about India's wheat: can it see a bad year coming?" (`/newsletter/india-wheat-2026`), with 6 figures.
- "News" menu in the navbar, after Case studies: the latest newsletter issues and the blog. The newsletter row moves there from the Research menu.
- `/blog` page saying the blog is coming soon, with what it will cover and links to read now. "Blog · Coming soon" also appears in the News menu and the footer.
- "News" column in the footer with Newsletter and Blog.
- "Research team" section on the About page, after "Our values": Faisal Ali, Mehmood Ul Haq and Muhammad Ilyas in one compact row, each with a small photo, role, degree and portfolio/LinkedIn links.
- Team roles: Faisal Ali is Director of Research, Mehmood Ul Haq is Lead AI/ML Researcher.
- "Research team" link in the Research menu (desktop and phone), next to "All research".
- "Research team" link in the footer's Research column, after "Newsletter".
- The "By …" line on newsletter issues links to the team section.
- The photo in "Our focus" changes with the open area (Energy, Materials, Environment, Agriculture).
- Newsletter: a `/newsletter` page listing issues, one page per issue, and a signup box on those pages. The footer has a "Newsletter" link but no signup box.
- Signup with email confirmation: subscribers are only added after they click the link in the confirmation email and confirm on the site.
- Unsubscribe page, and a one-click unsubscribe link in every newsletter email.
- The latest issue appears in the Research menu in the navbar, and "Newsletter" in the footer's Research column.
- Until the first issue is published, the footer shows "Newsletter · Coming soon" and `/newsletter` is a short "coming soon" page with no signup. The Research menu shows "Newsletter · Coming soon". Signup boxes stay hidden.
- Issue pages show the key points first in an "In short" box, an optional "By …" line, and an "All issues" link at the top.
- First newsletter issue: "China is the world's biggest wheat grower. Is its farming ready for a hotter, drier world?", by the Research Team. This also turns on the newsletter signup across the site.
- Issues can now hold links, bold and italic text, tables, lists and charts, in both the web page and the email. Charts open full size when clicked.
- Private `GET /api/newsletter/subscribers` endpoint to list newsletter subscribers and counts per status. It needs the newsletter admin token and never returns tokens.
- `npm run newsletter` command to list subscribers and send an issue from your own computer (dry run, test email, real send in batches).
- The private newsletter endpoints lock an IP out for 15 minutes after 5 wrong admin tokens.

### Removed
- The sample newsletter issue.

### Changed
- Issue titles on the `/newsletter` page now fill the width of their card, instead of being wrapped into short, even lines that left a gap on the right.
- On paper and newsletter-issue pages, the caption and title in the header now sit in the same centred column as the text below, with equal space on both sides. The title is 2px smaller and its lines fill the column.

import {
  about,
  caseDetails,
  caseStudies,
  collaborators,
  contactInfo,
  footerColumns,
  heroSlides,
  navItems,
  otherTeamAuthors,
  researchAreas,
  services,
  socialLinks,
  team,
  teamSection,
  values,
} from "@/data/data";
import { publications } from "@/data/publications";
import { newsletter, newsletterIssues } from "@/data/newsletter";
import { blog, blogPosts } from "@/data/blog";
import { blockTexts, plainText } from "@/lib/richText";

// Research figures are derived from the publication list so they can't drift
// out of sync with the papers shown on the site.
const countByStatus = (status) => publications.filter((p) => p.status === status).length;

const stats = [
  { value: countByStatus("published"), label: "Peer-reviewed publications" },
  { value: countByStatus("review"), label: "Papers under review" },
  { value: researchAreas.length, label: "Research areas" },
];

export const getNavItems = () => navItems;
export const getcaseStudies = () => caseStudies;
export const getStats = () => stats;
export const getServices = () => services;
export const getCaseDetails = () => caseDetails;
export const getAbout = () => about;
export const getValues = () => values;
export const getPublications = () => publications;
export const getResearchAreas = () => researchAreas;
export const getTeam = () => team;
export const getTeamSection = () => teamSection;
export const getHeroSlides = () => heroSlides;
export const getCollaborators = () => collaborators;
export const getContactInfo = () => contactInfo;
export const getSocialLinks = () => socialLinks;

export const getPublication = (id) => publications.find((p) => p.id === id);

// Same research topic first, then everything else, keeping the list's order
// (published newest first, then under review). Omit `count` to get all of them.
export const getRelatedPublications = (id, count) => {
  const paper = getPublication(id);
  const others = publications.filter((p) => p.id !== id);
  const sameTopic = others.filter((p) => p.topic === paper?.topic);
  return [...sameTopic, ...others.filter((p) => p.topic !== paper?.topic)].slice(0, count);
};

export const getResearchArea = (topic) => researchAreas.find((area) => area.topics.includes(topic));

const teamAuthorNames = new Set([...team.flatMap((m) => m.aliases ?? [m.name]), ...otherTeamAuthors]);
export const isTeamAuthor = (name) => teamAuthorNames.has(name);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2026-03-13" -> "13 Mar 2026", "2025-12" -> "Dec 2025"
export const formatPublishedDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return [day, MONTHS[month - 1], year].filter(Boolean).join(" ");
};

// Authors (year). Title. Journal, volume(issue), pages. https://doi.org/...
export const formatCitation = (paper) => {
  const volume = paper.issue ? `${paper.volume}(${paper.issue})` : paper.volume;
  return `${paper.authors.join(", ")} (${paper.year}). ${paper.title}. ${paper.venue}, ${volume}, ${paper.pages}. https://doi.org/${paper.doi}`;
};

// Pages whose top is the dark full-width gradient header; the navbar is
// transparent over them.
// (Newsletter list and issue pages, but not its confirm/unsubscribe pages.)
const NEWSLETTER_STATUS_PAGES = ["/newsletter/confirm", "/newsletter/unsubscribe"];
export const hasDarkHero = (pathname) =>
  pathname === "/" ||
  pathname.startsWith("/research/") ||
  pathname === "/newsletter" ||
  pathname === "/blog" ||
  pathname.startsWith("/blog/") ||
  (pathname.startsWith("/newsletter/") && !NEWSLETTER_STATUS_PAGES.includes(pathname));

// ---- Newsletter ----

// Drafts show only in local development (`npm run dev`), never in a production build.
const showDrafts = process.env.NODE_ENV === "development";
const byDateDesc = (a, b) => b.date.localeCompare(a.date);
const visibleIssues = newsletterIssues.filter((issue) => showDrafts || !issue.draft).sort(byDateDesc);

export const getNewsletter = () => newsletter;
export const getNewsletterIssues = () => visibleIssues;
export const getNewsletterIssue = (id) => visibleIssues.find((issue) => issue.id === id);
// True once an issue is published (not a draft). Until then the site shows "Coming soon"
// in the footer and on /newsletter, and the signup boxes and nav row stay hidden.
// Drafts stay reachable by URL in `npm run dev`.
export const hasNewsletter = () => newsletterIssues.some((issue) => !issue.draft);
// Used by the send endpoint: drafts included, so they can be test-sent.
export const getNewsletterIssueForSending = (id) => newsletterIssues.find((issue) => issue.id === id);

export const formatIssueNumber = (issue) => `Issue ${String(issue.number).padStart(2, "0")}`;

// ---- Blog ----
// No posts yet: /blog is a "coming soon" page (see src/data/blog.js).
export const getBlog = () => blog;
export const hasBlog = () => blogPosts.length > 0;

// Neighbours in date order: `older` is the previous issue, `newer` the next one.
export const getAdjacentIssues = (id) => {
  const i = visibleIssues.findIndex((issue) => issue.id === id);
  return { newer: visibleIssues[i - 1], older: visibleIssues[i + 1] };
};

// About 220 words a minute, rounded up, at least 1.
export const getReadingMinutes = (issue) => {
  const text = [
    issue.summary,
    ...issue.sections.flatMap((s) => [s.heading ?? "", ...s.blocks.flatMap(blockTexts).map((t) => plainText(t))]),
    ...(issue.keyPoints ?? []),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 220));
};

// Footer columns: "Newsletter" is added to Research once an issue is published;
// before that, the same link marked "Coming soon".
// `soonUnless` names what must exist before a footer link loses its "Coming soon" tag.
const isLive = { newsletter: hasNewsletter, blog: hasBlog };
export const getFooterColumns = () =>
  footerColumns.map((column) => ({
    ...column,
    links: column.links.map(({ soonUnless, ...link }) =>
      soonUnless && !isLive[soonUnless]() ? { ...link, soon: true } : link
    ),
  }));

// Hover-panel contents for the navbar (see `menu` in navItems). Built from the
// existing data, so new papers and case studies appear automatically.
const latestPapers = publications
  .filter((p) => p.status === "published" && p.published)
  .sort((a, b) => b.published.localeCompare(a.published))
  .slice(0, 3);

// The two newest published issues, for the News menu (drafts never count).
const latestIssues = newsletterIssues.filter((issue) => !issue.draft).sort(byDateDesc).slice(0, 2);

const navMenus = {
  research: {
    columns: [
      {
        title: "Focus areas",
        links: researchAreas.map((area) => ({ label: area.title, href: `/#focus-${area.topics[0]}`, icon: area.icon, plain: true })),
      },
      {
        title: "Latest papers",
        links: latestPapers.map((p) => ({ label: p.shortTitle, meta: formatPublishedDate(p.published), href: `/research/${p.id}` })),
      },
    ],
    footer: [
      { label: "All research", href: "/#research" },
      { label: "Research team", href: "/about-us#team" },
    ],
  },
  news: {
    columns: [
      {
        title: newsletter.name,
        links: latestIssues.length
          ? latestIssues.map((issue) => ({ label: issue.title, meta: `${formatIssueNumber(issue)} · ${formatPublishedDate(issue.date)}`, href: `/newsletter/${issue.id}` }))
          : [{ label: "Coming soon", meta: `Weekly · ${newsletter.topic}`, href: "/newsletter" }],
      },
      {
        title: blog.name,
        links: [{ label: "Coming soon", meta: blog.plannedTopics.join(" · "), href: "/blog" }],
      },
    ],
    footer: [
      { label: "All issues", href: "/newsletter" },
      { label: "Blog", href: "/blog" },
    ],
  },
};

export const getNavMenus = () => navMenus;


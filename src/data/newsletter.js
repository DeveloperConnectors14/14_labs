// The research letter: a weekly email newsletter whose issues also appear on
// the website (/newsletter). A developer adds each issue here; the same entry
// builds the web page and the email, so the two never differ.
// Read only through src/services/dataService.js.

export const newsletter = {
  name: "Research letter",
  topic: "Agriculture",
  description:
    "A short weekly letter on our agriculture research: what we are working on, what we found, and what it means in the field.",
  heroImg: "hero/agriculture.webp",
  signup: {
    eyebrow: "Weekly · Free",
    title: "Get the research letter in your inbox",
    text: "One email a week. No other emails, and you can unsubscribe at any time.",
    consent: "We only use your email to send the newsletter. We'll ask you to confirm first.",
  },
};

// Issue format (newest first is not required; the site sorts by date):
//   id            used in the URL (/newsletter/<id>) and to record who received it.
//                 Never change it after the issue is sent. Must not be "confirm" or "unsubscribe".
//   number        issue number shown as "Issue 03".
//   date          publication date, "YYYY-MM-DD".
//   topic         research-area key (energy / materials / environment / agriculture).
//   title, summary  summary is the lead paragraph, the list-page text and the email preview line.
//   cover         { img, position?, credit?, url? } — img is under public/media/.
//   sections      [{ heading, paragraphs: [] }]
//   authors       optional list of writers' names, shown as "By …" under the header.
//   checkedByAuthors  true adds "· checked by the paper's authors" to that line.
//                 Only set it once the paper's authors have actually read the issue.
//   keyPoints     optional list of short points, shown as "In short" under the summary.
//   relatedPapers optional list of paper ids from publications.js.
//   sources       optional [{ label, href, note? }].
//   draft         true = visible only in local development (`npm run dev`), never
//                 on staging or the live site, and never sent to subscribers.
//                 Remove it when the issue is approved.
export const newsletterIssues = [
  {
    id: "sample-issue",
    draft: true,
    number: 1,
    date: "2026-12-10",
    topic: "agriculture",
    title: "Sample issue: why particle size matters in crop protection",
    summary:
      "Placeholder text that shows the layout. The real first issue will be written by the team and reviewed by the authors before it is published.",
    cover: { img: "research/pvp-abamectin-nanoparticles-hero.webp" },
    sections: [
      {
        heading: "What we looked at",
        paragraphs: [
          "Sample paragraph. This part explains the research question in two or three short paragraphs, written for readers outside the field. Every claim links to the paper or a cited source.",
          "Sample paragraph. A second paragraph adds context: why the question matters for farmers and crop protection, and what was known before.",
        ],
      },
      {
        heading: "What comes next",
        paragraphs: [
          "Sample paragraph. What is still open, and what we want to test next.",
        ],
      },
    ],
    keyPoints: [
      "Sample point one, taken from the paper's findings.",
      "Sample point two, with the number or result it is based on.",
      "Sample point three: what is still open.",
    ],
    relatedPapers: ["pvp-abamectin-nanoparticles"],
    sources: [],
  },
];

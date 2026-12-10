import { escapeHtml, siteUrl } from "@/lib/mailer";
import { parseInline, plainText } from "@/lib/richText";
import {
  formatIssueNumber,
  formatPublishedDate,
  getContactInfo,
  getNewsletter,
  getPublication,
  getResearchArea,
} from "@/services/dataService";

// Builds the newsletter emails (HTML and plain text). Mail apps ignore web
// fonts and most CSS, so this uses simple tables, inline styles and PNG images.

const NAVY = "#0A3B60";
const TEAL = "#00D3B1";
const GREY = "#6b7280";
const FONT = "Helvetica, Arial, sans-serif";
const MONO = "'Courier New', Courier, monospace";

const newsletter = getNewsletter();

function legalLine() {
  const { legalName, registeredAddress: a } = getContactInfo();
  return `${legalName} · ${a.street}, ${a.city}, ${a.country}`;
}

const button = (href, label) =>
  `<a href="${escapeHtml(href)}" style="display:inline-block;background:${TEAL};color:${NAVY};font-family:${MONO};font-weight:700;font-size:14px;letter-spacing:0.04em;text-transform:uppercase;text-decoration:none;padding:12px 22px;border-radius:60px;">${escapeHtml(label)}</a>`;

// Shared frame: logo header, content, footer with the legal name and address.
function layout({ preview, eyebrow, body, footer }) {
  const site = siteUrl();
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>14Labs</title></head>
<body style="margin:0;padding:0;background:#eef1f4;">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef1f4;"><tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:8px;overflow:hidden;">
<tr><td style="padding:24px 32px;border-bottom:3px solid ${TEAL};">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td><a href="${site}"><img src="${site}/logo.png" width="110" alt="14Labs" style="display:block;border:0;height:auto;"></a></td>
    <td align="right" style="font-family:${MONO};font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${NAVY};">${escapeHtml(eyebrow)}</td>
  </tr></table>
</td></tr>
${body}
<tr><td style="padding:24px 32px;border-top:1px solid #e4e5eb;font-family:${FONT};font-size:12px;line-height:1.6;color:${GREY};">
  ${footer ? `${footer}<br>` : ""}${escapeHtml(legalLine())}
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}

export function confirmationEmail({ confirmUrl }) {
  const subject = `Confirm your subscription to the 14Labs ${newsletter.name.toLowerCase()}`;
  const html = layout({
    preview: "Please confirm your subscription.",
    eyebrow: newsletter.name,
    body: `<tr><td style="padding:32px;font-family:${FONT};color:${NAVY};">
  <h1 style="margin:0 0 14px;font-size:24px;line-height:1.3;">Please confirm your subscription</h1>
  <p style="margin:0 0 24px;font-size:16px;line-height:1.6;">Someone, hopefully you, asked to receive the 14Labs ${escapeHtml(newsletter.name.toLowerCase())} at this address. Click the button to confirm.</p>
  <p style="margin:0 0 24px;">${button(confirmUrl, "Confirm subscription")}</p>
  <p style="margin:0;font-size:14px;line-height:1.6;color:${GREY};">This link expires in 48 hours. If you didn't ask for this, ignore this email and you won't hear from us again.</p>
</td></tr>`,
  });
  const text = `Please confirm your subscription

Someone, hopefully you, asked to receive the 14Labs ${newsletter.name.toLowerCase()} at this address. Open this link to confirm:

${confirmUrl}

This link expires in 48 hours. If you didn't ask for this, ignore this email and you won't hear from us again.

${legalLine()}
`;
  return { subject, html, text };
}

// ---- Issue blocks (format in src/lib/richText.js) ----

const inlineHtml = (text) =>
  parseInline(text)
    .map((n) => {
      const t = escapeHtml(n.text);
      if (n.type === "strong") return `<strong>${t}</strong>`;
      if (n.type === "em") return `<em>${t}</em>`;
      if (n.type === "link") return `<a href="${escapeHtml(n.href)}" style="color:${NAVY};">${t}</a>`;
      return t;
    })
    .join("");

const cell = (tag, text, extra = "") =>
  `<${tag} style="padding:8px 10px 8px 0;border-bottom:1px solid #e4e5eb;text-align:left;vertical-align:top;font-size:14px;line-height:1.45;${extra}">${inlineHtml(text)}</${tag}>`;

function blockHtml(block, site) {
  if (typeof block === "string") return `<p style="margin:0 0 14px;font-size:16px;line-height:1.6;">${inlineHtml(block)}</p>`;
  switch (block.type) {
    case "note":
      return `<p style="margin:0 0 14px;font-size:14px;line-height:1.55;color:${GREY};">${inlineHtml(block.text)}</p>`;
    case "list":
      return block.items
        .map((item, i) => `<p style="margin:0 0 8px;font-size:16px;line-height:1.6;"><span style="color:${TEAL};">${block.ordered ? `${i + 1}.` : "—"}</span>&nbsp;${inlineHtml(item)}</p>`)
        .join("") + `<div style="height:6px;"></div>`;
    case "table":
      return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px;border-collapse:collapse;color:${NAVY};">
<tr>${block.head.map((h) => cell("th", h, `font-weight:700;border-bottom:2px solid ${NAVY};`)).join("")}</tr>
${block.rows.map((row) => `<tr>${row.map((c, i) => cell("td", c, i === 0 ? "font-weight:700;" : "")).join("")}</tr>`).join("\n")}
</table>`;
    case "figure":
      return `<p style="margin:0 0 14px;"><img src="${site}/media/${escapeHtml(block.src)}" width="536" alt="${escapeHtml(block.alt)}" style="display:block;width:100%;max-width:536px;height:auto;border:1px solid #e4e5eb;border-radius:6px;"></p>`;
    default:
      return "";
  }
}

function blockText(block, site) {
  const t = (text) => plainText(text, { withUrls: true });
  if (typeof block === "string") return t(block);
  switch (block.type) {
    case "note":
      return t(block.text);
    case "list":
      return block.items.map((item, i) => `${block.ordered ? `${i + 1}.` : "-"} ${t(item)}`).join("\n");
    case "table":
      return [block.head, ...block.rows].map((row) => row.map(t).join(" | ")).join("\n");
    case "figure":
      return `[Chart: ${block.alt}]\n${site}/media/${block.src}`;
    default:
      return "";
  }
}

export function issueEmail(issue, { unsubscribeUrl }) {
  const site = siteUrl();
  const issueUrl = `${site}/newsletter/${issue.id}`;
  const area = getResearchArea(issue.topic)?.title;
  const papers = (issue.relatedPapers ?? []).map(getPublication).filter(Boolean);
  const eyebrow = `${formatIssueNumber(issue)} · ${formatPublishedDate(issue.date)}`;

  const sections = issue.sections
    .map((s) => `${s.heading ? `<h2 style="margin:24px 0 10px;font-size:19px;line-height:1.3;">${escapeHtml(s.heading)}</h2>` : ""}${s.blocks.map((b) => blockHtml(b, site)).join("")}`)
    .join("");
  const keyPoints = issue.keyPoints?.length
    ? `<h2 style="margin:24px 0 10px;font-size:19px;line-height:1.3;">Key points</h2>${issue.keyPoints
        .map((k) => `<p style="margin:0 0 8px;font-size:16px;line-height:1.6;"><span style="color:${TEAL};">—</span>&nbsp;${escapeHtml(k)}</p>`)
        .join("")}`
    : "";
  const related = papers.length
    ? `<h2 style="margin:24px 0 10px;font-size:19px;line-height:1.3;">Related research</h2>${papers
        .map((paper) => `<p style="margin:0 0 8px;font-size:16px;line-height:1.6;"><a href="${site}/research/${paper.id}" style="color:${NAVY};">${escapeHtml(paper.title)}</a></p>`)
        .join("")}`
    : "";
  const cover = issue.cover
    ? `<tr><td><img src="${site}/media/${escapeHtml(issue.cover.img)}" width="600" alt="" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>`
    : "";

  const html = layout({
    preview: issue.summary,
    eyebrow,
    body: `${cover}<tr><td style="padding:32px;font-family:${FONT};color:${NAVY};">
  ${area ? `<p style="margin:0 0 8px;font-family:${MONO};font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#0186b2;">${escapeHtml(area)}</p>` : ""}
  <h1 style="margin:0 0 14px;font-size:26px;line-height:1.25;">${escapeHtml(issue.title)}</h1>
  <p style="margin:0 0 14px;font-size:18px;line-height:1.5;">${escapeHtml(issue.summary)}</p>
  ${sections}${keyPoints}${related}
  <p style="margin:28px 0 0;">${button(issueUrl, "Read on the website →")}</p>
</td></tr>`,
    footer: `You get this email because you subscribed to the 14Labs ${escapeHtml(newsletter.name.toLowerCase())}. <a href="${escapeHtml(unsubscribeUrl)}" style="color:${NAVY};">Unsubscribe</a>`,
  });

  const text = [
    `14Labs ${newsletter.name} · ${eyebrow}`,
    "",
    issue.title.toUpperCase(),
    "",
    issue.summary,
    ...issue.sections.flatMap((s) => [...(s.heading ? ["", s.heading.toUpperCase()] : []), "", ...s.blocks.flatMap((b) => [blockText(b, site), ""])]),
    ...(issue.keyPoints?.length ? ["Key points", "", ...issue.keyPoints.map((k) => `- ${k}`), ""] : []),
    ...(papers.length ? ["Related research", "", ...papers.map((paper) => `${paper.title}\n${site}/research/${paper.id}`), ""] : []),
    `Read on the website: ${issueUrl}`,
    "",
    "---",
    `Unsubscribe: ${unsubscribeUrl}`,
    legalLine(),
  ].join("\n");

  return { subject: issue.title, html, text, issueUrl };
}

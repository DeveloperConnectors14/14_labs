import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getTransporter, siteUrl } from "@/lib/mailer";
import { newsletterMailOptions } from "@/lib/newsletterSender";
import { issueEmail } from "@/lib/newsletterEmail";
import { countSent, isValidEmail, listRecipients, normalizeEmail, recordSend } from "@/lib/subscribers";
import { getNewsletterIssueForSending } from "@/services/dataService";

// Sends a newsletter issue. Private: needs `Authorization: Bearer <NEWSLETTER_ADMIN_TOKEN>`,
// and nginx blocks this path for outside traffic, so it is called from the server itself:
//
//   POST /api/newsletter/send  { "issueId": "…", "dryRun": true }   count recipients only
//   POST /api/newsletter/send  { "issueId": "…", "testTo": "you@…" } send one test email
//   POST /api/newsletter/send  { "issueId": "…" }                   send to all subscribers
//
// Every send is recorded, so running it again never sends anyone the same issue
// twice, and a send that stopped halfway continues where it stopped.
// See docs/NEWSLETTER_PLAN.md, section 8.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function authorized(request) {
  const secret = process.env.NEWSLETTER_ADMIN_TOKEN;
  if (!secret || secret.length < 32) return false; // not configured: sending is switched off
  const given = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

const unsubscribeLink = (token) => `${siteUrl()}/newsletter/unsubscribe?token=${token}`;
const oneClickLink = (token) => `${siteUrl()}/api/newsletter/unsubscribe?token=${token}`;

async function sendTo(issue, to, token) {
  const mail = issueEmail(issue, { unsubscribeUrl: unsubscribeLink(token) });
  await getTransporter().sendMail({
    ...newsletterMailOptions(),
    to,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    // Gives Gmail and Outlook their own one-click "Unsubscribe" button.
    list: { unsubscribe: oneClickLink(token) },
    headers: { "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
  });
}

export async function POST(request) {
  if (!authorized(request)) return NextResponse.json({ error: "Not found" }, { status: 404 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Send JSON: { issueId, testTo?, dryRun? }" }, { status: 400 });
  }

  const issue = getNewsletterIssueForSending(body.issueId);
  if (!issue) return NextResponse.json({ error: `No issue with id "${body.issueId}"` }, { status: 404 });

  try {
    if (body.testTo) {
      const to = normalizeEmail(body.testTo);
      if (!isValidEmail(to)) return NextResponse.json({ error: "testTo is not a valid email address" }, { status: 400 });
      // A test email's unsubscribe link deliberately leads nowhere.
      await sendTo(issue, to, "test-email-no-subscriber");
      return NextResponse.json({ issueId: issue.id, test: true, sentTo: to });
    }

    if (issue.draft) {
      return NextResponse.json({ error: "This issue is a draft. Remove `draft: true` and deploy before sending it to subscribers." }, { status: 400 });
    }

    const recipients = listRecipients(issue.id);
    const alreadySent = countSent(issue.id);
    if (body.dryRun) {
      return NextResponse.json({ issueId: issue.id, dryRun: true, toSend: recipients.length, alreadySent });
    }

    const delay = Number(process.env.NEWSLETTER_SEND_DELAY_MS ?? 1000);
    let sent = 0;
    const failed = [];
    for (const [i, subscriber] of recipients.entries()) {
      try {
        await sendTo(issue, subscriber.email, subscriber.unsubscribe_token);
        recordSend(issue.id, subscriber.id);
        sent += 1;
      } catch (err) {
        recordSend(issue.id, subscriber.id, String(err?.message ?? err).slice(0, 500));
        failed.push({ email: subscriber.email, error: String(err?.message ?? err) });
      }
      if (i < recipients.length - 1) await sleep(delay);
    }

    console.log(`Newsletter ${issue.id}: sent ${sent}, failed ${failed.length}, sent before ${alreadySent}`);
    return NextResponse.json({ issueId: issue.id, sent, failed, alreadySent });
  } catch (err) {
    console.error("Newsletter send error:", err);
    return NextResponse.json({ error: String(err?.message ?? err) }, { status: 500 });
  }
}

// Newsletter commands for your own computer. They call the site's private
// newsletter endpoints with the admin token from .env.local.
//
//   npm run newsletter -- list                          everyone, with counts
//   npm run newsletter -- list confirmed                one group (pending, confirmed, unsubscribed)
//   npm run newsletter -- send <issue-id> --dry-run     count who would get it, send nothing
//   npm run newsletter -- send <issue-id> --test <email> send it only to that address
//   npm run newsletter -- send <issue-id>               send to every confirmed subscriber (asks first)
//
// Which site:  default  SITE_URL with NEWSLETTER_ADMIN_TOKEN (from .env.local)
//              --local  http://localhost:3000 with NEWSLETTER_ADMIN_TOKEN
//              --live   https://14labs.co with NEWSLETTER_LIVE_ADMIN_TOKEN

import { existsSync } from "node:fs";
import { createInterface } from "node:readline/promises";

const HELP = `Newsletter commands

See subscribers
  npm run newsletter -- list                    everyone, with counts
  npm run newsletter -- list confirmed          only confirmed (they get the newsletter)
  npm run newsletter -- list pending            only signed up, not confirmed yet
  npm run newsletter -- list unsubscribed       only unsubscribed

Send an issue (example issue id: china-wheat-2026)
  npm run newsletter -- send china-wheat-2026 --dry-run          count who would get it, send nothing
  npm run newsletter -- send china-wheat-2026 --test you@x.com   send it only to that address
  npm run newsletter -- send china-wheat-2026                    send to every confirmed subscriber
                                                                 (shows the count, asks you to type yes)

Choose the site (add to any command above)
  (nothing)   the site in SITE_URL in .env.local   uses NEWSLETTER_ADMIN_TOKEN
  --local     http://localhost:3000 (npm run dev)  uses NEWSLETTER_ADMIN_TOKEN
  --live      https://14labs.co                    uses NEWSLETTER_LIVE_ADMIN_TOKEN

Help
  npm run newsletter                            show this list
  npm run newsletter -- help                    same

Good to know
  - Sending again is safe: nobody gets the same issue twice; failed addresses are retried.
  - 5 wrong tokens lock your IP out for 15 minutes.`;

const BATCH = 50; // emails per request, so each call stays well under Cloudflare's 100 s limit

function fail(message) {
  console.error(`\n${message}\n`);
  process.exit(1);
}

// ---- Settings ----
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return false;
  args.splice(i, 1);
  return true;
};
const option = (name) => {
  const i = args.indexOf(name);
  if (i === -1) return undefined;
  const value = args[i + 1];
  if (!value || value.startsWith("--")) fail(`${name} needs a value.`);
  args.splice(i, 2);
  return value;
};

const live = flag("--live");
const local = flag("--local");
const dryRun = flag("--dry-run");
const testTo = option("--test");
const [command, arg] = args;

if (live && local) fail("Use --live or --local, not both.");
const site = (live ? "https://14labs.co" : local ? "http://localhost:3000" : process.env.SITE_URL ?? "").replace(/\/$/, "");
const token = live ? process.env.NEWSLETTER_LIVE_ADMIN_TOKEN : process.env.NEWSLETTER_ADMIN_TOKEN;
const tokenName = live ? "NEWSLETTER_LIVE_ADMIN_TOKEN" : "NEWSLETTER_ADMIN_TOKEN";

if (!command || command === "help" || flag("--help")) {
  console.log(HELP);
  process.exit(0);
}
if (!site) fail("No site: set SITE_URL in .env.local, or add --local or --live.");
if (!token) fail(`No admin token: set ${tokenName} in .env.local.`);

// ---- Calling the site ----
async function call(path, { method = "GET", body } = {}) {
  let res;
  try {
    res = await fetch(`${site}${path}`, {
      method,
      headers: { Authorization: `Bearer ${token}`, ...(body && { "Content-Type": "application/json" }) },
      body: body && JSON.stringify(body),
    });
  } catch (err) {
    fail(`Could not reach ${site} (${err.cause?.code ?? err.message}).${local ? " Is `npm run dev` running?" : ""}`);
  }
  const text = await res.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    // Not JSON: the reply came from something other than our API (see below).
  }
  if (res.ok && data) return data;
  // Our API always answers in JSON. A non-JSON 403/404 from nginx means the web
  // server blocks the path; any other non-JSON 404 means the site has no such API yet.
  if (!data && (res.status === 403 || res.status === 404)) {
    if (/nginx/i.test(text)) {
      fail(
        `${site}${path} is blocked by the web server in front of the site (nginx ${res.status}).\n` +
          "Ask the server admin to remove the nginx block for this path; the admin token protects it."
      );
    }
    fail(`${site} doesn't have this newsletter feature yet (deploy the latest code there first).`);
  }
  if (res.status === 404 && data?.error === "Not found") {
    fail(`${site} said "not found": the token is wrong, or the site doesn't have this feature yet.`);
  }
  if (res.status === 429) fail("Locked out after too many wrong tokens. Wait 15 minutes.");
  if (res.status === 524 || res.status === 504) {
    fail("The site took too long to answer. Run the same command again: nobody gets an issue twice.");
  }
  fail(`${site} answered ${res.status}: ${data?.error ?? "no details"}`);
}

const date = (value) => (value ? value.slice(0, 16).replace("T", " ") : "");

// ---- list ----
async function list(status) {
  const query = status ? `?status=${encodeURIComponent(status)}` : "";
  const data = await call(`/api/newsletter/subscribers${query}`);
  console.log(`\n${site}`);
  console.log(`${data.total} total · ${data.confirmed} confirmed · ${data.pending} pending · ${data.unsubscribed} unsubscribed\n`);
  if (!data.subscribers.length) {
    console.log(status ? `Nobody is ${status}.` : "No subscribers yet.");
    return;
  }
  const width = Math.max(5, ...data.subscribers.map((s) => s.email.length));
  console.log(`${"Email".padEnd(width)}  ${"Status".padEnd(12)}  Signed up`);
  for (const s of data.subscribers) {
    console.log(`${s.email.padEnd(width)}  ${s.status.padEnd(12)}  ${date(s.createdAt)}`);
  }
  console.log("");
}

// ---- send ----
async function send(issueId) {
  if (!issueId) fail("Which issue? Example: npm run newsletter -- send china-wheat-2026");

  if (testTo) {
    const data = await call("/api/newsletter/send", { method: "POST", body: { issueId, testTo } });
    console.log(`\nTest email of "${data.issueId}" sent to ${data.sentTo}.\n`);
    return;
  }

  const count = await call("/api/newsletter/send", { method: "POST", body: { issueId, dryRun: true } });
  console.log(`\n${site}`);
  console.log(`"${count.issueId}": ${count.toSend} to send, ${count.alreadySent} already sent.\n`);
  if (dryRun) return;
  if (count.toSend === 0) {
    console.log("Nothing to send.\n");
    return;
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question(`Send "${count.issueId}" to ${count.toSend} subscriber(s) on ${site}? Type yes: `);
  rl.close();
  if (answer.trim().toLowerCase() !== "yes") {
    console.log("\nCancelled. Nothing was sent.\n");
    return;
  }

  let sent = 0;
  const failed = new Map(); // email → error (a failed address can be retried in a later batch)
  for (;;) {
    const data = await call("/api/newsletter/send", { method: "POST", body: { issueId, limit: BATCH } });
    sent += data.sent;
    for (const f of data.failed) failed.set(f.email, f.error);
    console.log(`  sent ${sent}, failed ${failed.size}, ${data.remaining} to go`);
    // Stop when done, or when a whole batch failed (the next round would only retry them).
    if (data.remaining === 0 || data.sent === 0) break;
  }

  console.log(`\nDone: ${sent} sent, ${failed.size} failed.`);
  for (const [email, error] of failed) console.log(`  ${email}: ${error}`);
  if (failed.size) console.log("Failed addresses are retried the next time you run this command.");
  console.log("");
}

if (command === "list") await list(arg);
else if (command === "send") await send(arg);
else fail(`Unknown command "${command}".\n\n${HELP}`);

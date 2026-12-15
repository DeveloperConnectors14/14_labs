import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// Newsletter subscribers, stored in one SQLite file (Node's built-in node:sqlite,
// so there is no extra package to install). The file lives in DATA_DIR, which on
// the server is a Docker volume, so it survives rebuilds. Server-side only.
//
// Only email addresses are stored: no names, IP addresses or tracking data.

const CONFIRM_HOURS = 48; // a confirmation link works this long
const RESEND_AFTER_MS = 2 * 60 * 1000; // don't send a second confirmation email sooner than this
const PURGE_AFTER_DAYS = 7; // unconfirmed signups are deleted this long after the link expired

let db;

function open() {
  if (db) return db;
  // Loaded at run time, so the bundler leaves Node's built-in module alone.
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite");
  const dir = process.env.DATA_DIR || path.join(process.cwd(), "data");
  fs.mkdirSync(dir, { recursive: true });
  const conn = new DatabaseSync(path.join(dir, "newsletter.sqlite"));
  conn.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS subscribers (
      id                 INTEGER PRIMARY KEY,
      email              TEXT NOT NULL UNIQUE,
      status             TEXT NOT NULL CHECK (status IN ('pending', 'confirmed', 'unsubscribed')),
      confirm_token      TEXT UNIQUE,
      confirm_expires_at TEXT,
      confirm_sent_at    TEXT,
      unsubscribe_token  TEXT NOT NULL UNIQUE,
      created_at         TEXT NOT NULL,
      confirmed_at       TEXT,
      unsubscribed_at    TEXT
    );
    CREATE TABLE IF NOT EXISTS sends (
      issue_id      TEXT NOT NULL,
      subscriber_id INTEGER NOT NULL,
      sent_at       TEXT NOT NULL,
      error         TEXT,
      PRIMARY KEY (issue_id, subscriber_id)
    );
  `);
  db = conn;
  return db;
}

const now = () => new Date().toISOString();
const newToken = () => crypto.randomBytes(32).toString("base64url");
const isToken = (token) => typeof token === "string" && /^[A-Za-z0-9_-]{20,100}$/.test(token);

export const normalizeEmail = (email) => String(email ?? "").trim().toLowerCase();
export const isValidEmail = (email) => email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

// Starts (or restarts) a subscription. Returns the confirmation token when a
// confirmation email should be sent, or null when nothing should be sent
// (already subscribed, or a confirmation email went out moments ago).
export function requestSubscription(email) {
  const conn = open();
  const time = now();
  const expires = new Date(Date.now() + CONFIRM_HOURS * 3600 * 1000).toISOString();

  // Housekeeping: forget unconfirmed signups whose link expired long ago.
  const purgeBefore = new Date(Date.now() - PURGE_AFTER_DAYS * 86400 * 1000).toISOString();
  conn.prepare("DELETE FROM subscribers WHERE status = 'pending' AND confirm_expires_at < ?").run(purgeBefore);

  const row = conn.prepare("SELECT * FROM subscribers WHERE email = ?").get(email);
  const token = newToken();

  if (!row) {
    conn
      .prepare(
        `INSERT INTO subscribers (email, status, confirm_token, confirm_expires_at, confirm_sent_at, unsubscribe_token, created_at)
         VALUES (?, 'pending', ?, ?, ?, ?, ?)`
      )
      .run(email, token, expires, time, newToken(), time);
    return token;
  }

  if (row.status === "confirmed") return null;
  if (row.status === "pending" && row.confirm_sent_at && Date.now() - Date.parse(row.confirm_sent_at) < RESEND_AFTER_MS) return null;

  // Pending (resend) or unsubscribed (subscribing again): a fresh link each time.
  conn
    .prepare(
      `UPDATE subscribers SET status = 'pending', confirm_token = ?, confirm_expires_at = ?, confirm_sent_at = ?, unsubscribed_at = NULL
       WHERE id = ?`
    )
    .run(token, expires, time, row.id);
  return token;
}

// The pending subscriber a confirmation link belongs to, if the link is still valid.
export function findPendingByToken(token) {
  if (!isToken(token)) return null;
  const row = open().prepare("SELECT * FROM subscribers WHERE confirm_token = ? AND status = 'pending'").get(token);
  if (!row || Date.parse(row.confirm_expires_at) < Date.now()) return null;
  return row;
}

// Confirms a subscription. Returns the email address, or null if the link is invalid or expired.
export function confirmSubscription(token) {
  const row = findPendingByToken(token);
  if (!row) return null;
  open()
    .prepare("UPDATE subscribers SET status = 'confirmed', confirmed_at = ?, confirm_token = NULL, confirm_expires_at = NULL WHERE id = ?")
    .run(now(), row.id);
  return row.email;
}

// The subscriber an unsubscribe link belongs to (any status).
export function findByUnsubscribeToken(token) {
  if (!isToken(token)) return null;
  return open().prepare("SELECT * FROM subscribers WHERE unsubscribe_token = ?").get(token) ?? null;
}

// Unsubscribes. Returns true if the link is valid (also when already unsubscribed).
export function unsubscribe(token) {
  const row = findByUnsubscribeToken(token);
  if (!row) return false;
  if (row.status !== "unsubscribed") {
    open()
      .prepare("UPDATE subscribers SET status = 'unsubscribed', unsubscribed_at = ?, confirm_token = NULL, confirm_expires_at = NULL WHERE id = ?")
      .run(now(), row.id);
  }
  return true;
}

// All subscribers for the private admin list, newest first. Tokens are left out on
// purpose: anyone holding one could confirm or unsubscribe that address.
export function listSubscribers(status) {
  const columns = "email, status, created_at AS createdAt, confirmed_at AS confirmedAt, unsubscribed_at AS unsubscribedAt";
  const conn = open();
  const subscribers = status
    ? conn.prepare(`SELECT ${columns} FROM subscribers WHERE status = ? ORDER BY id DESC`).all(status)
    : conn.prepare(`SELECT ${columns} FROM subscribers ORDER BY id DESC`).all();
  const counts = { total: 0, confirmed: 0, pending: 0, unsubscribed: 0 };
  for (const row of conn.prepare("SELECT status, COUNT(*) AS n FROM subscribers GROUP BY status").all()) {
    counts[row.status] = row.n;
    counts.total += row.n;
  }
  return { ...counts, subscribers };
}

// Confirmed subscribers who have not yet received this issue (failed sends are retried).
export function listRecipients(issueId) {
  return open()
    .prepare(
      `SELECT s.id, s.email, s.unsubscribe_token FROM subscribers s
       WHERE s.status = 'confirmed'
         AND NOT EXISTS (SELECT 1 FROM sends d WHERE d.issue_id = ? AND d.subscriber_id = s.id AND d.error IS NULL)
       ORDER BY s.id`
    )
    .all(issueId);
}

export function countSent(issueId) {
  return open().prepare("SELECT COUNT(*) AS n FROM sends WHERE issue_id = ? AND error IS NULL").get(issueId).n;
}

export function recordSend(issueId, subscriberId, error = null) {
  open()
    .prepare(
      `INSERT INTO sends (issue_id, subscriber_id, sent_at, error) VALUES (?, ?, ?, ?)
       ON CONFLICT (issue_id, subscriber_id) DO UPDATE SET sent_at = excluded.sent_at, error = excluded.error`
    )
    .run(issueId, subscriberId, now(), error);
}

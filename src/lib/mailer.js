import nodemailer from "nodemailer";

// Shared mail setup for the contact form and the newsletter. Sends through our
// own mail server (mail.14labs.co) with the SMTP_* settings from the server's .env.
// Server-side only.

let transporter;

export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }
  return transporter;
}

// The address mail is sent from: SMTP_FROM, or the login account itself.
export const defaultSender = () => process.env.SMTP_FROM || process.env.SMTP_USER;

// Public address of this site, for links in emails (https://14labs.co or the staging address).
export const siteUrl = () => (process.env.SITE_URL || "https://14labs.co").replace(/\/+$/, "");

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

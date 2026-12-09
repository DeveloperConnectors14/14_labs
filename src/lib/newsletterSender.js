import { defaultSender } from "@/lib/mailer";
import { getContactInfo } from "@/services/dataService";

// From and Reply-To for newsletter emails. NEWSLETTER_FROM can name a dedicated
// sender (e.g. newsletter@14labs.co); otherwise the site's usual sender is used.
// Replies go to the contact address. Server-side only.
export function newsletterMailOptions() {
  return {
    from: `"14Labs" <${process.env.NEWSLETTER_FROM || defaultSender()}>`,
    replyTo: process.env.NEWSLETTER_REPLY_TO || getContactInfo().email,
  };
}

import { LinkButton, StatusCard, SubscriptionAction } from "@/components/newsletter/SubscriptionStatus";
import { findByUnsubscribeToken } from "@/lib/subscribers";
import { getNewsletter } from "@/services/dataService";

const newsletter = getNewsletter();

export const metadata = {
  title: "Unsubscribe",
  robots: { index: false, follow: false },
};

// Opened from the unsubscribe link in a newsletter email. Shows a button; the
// subscriber is only removed when it is clicked. (Mail apps' own one-click
// "Unsubscribe" button goes straight to the API instead.)
async function UnsubscribePage({ searchParams }) {
  const { token } = await searchParams;
  let subscriber = null;
  try {
    subscriber = findByUnsubscribeToken(token);
  } catch (err) {
    console.error("Newsletter storage error:", err);
  }

  if (!subscriber) {
    return (
      <StatusCard title="This link doesn't work" action={<LinkButton href="/">Back to 14labs.co</LinkButton>}>
        Please use the unsubscribe link from the most recent newsletter email, or reply to any newsletter and we&apos;ll remove you.
      </StatusCard>
    );
  }

  if (subscriber.status === "unsubscribed") {
    return (
      <StatusCard done title="You're already unsubscribed" action={<LinkButton href="/">Back to 14labs.co</LinkButton>}>
        You won&apos;t receive any more newsletters. You can subscribe again at any time.
      </StatusCard>
    );
  }

  return <SubscriptionAction kind="unsubscribe" token={token} email={subscriber.email} newsletterName={newsletter.name} />;
}

export default UnsubscribePage;

import { LinkButton, StatusCard, SubscriptionAction } from "@/components/newsletter/SubscriptionStatus";
import { findPendingByToken } from "@/lib/subscribers";
import { getNewsletter } from "@/services/dataService";

const newsletter = getNewsletter();

export const metadata = {
  title: "Confirm your subscription",
  robots: { index: false, follow: false },
};

// Opened from the link in the confirmation email. Shows a button; the
// subscription is only confirmed when it is clicked.
async function ConfirmPage({ searchParams }) {
  const { token } = await searchParams;
  let pending = null;
  try {
    pending = findPendingByToken(token);
  } catch (err) {
    console.error("Newsletter storage error:", err);
  }

  if (!pending) {
    return (
      <StatusCard title="This link has expired" action={<LinkButton href="/newsletter">Subscribe again</LinkButton>}>
        Confirmation links work for 48 hours and only once. If you already confirmed, you&apos;re subscribed. Otherwise, please subscribe again.
      </StatusCard>
    );
  }

  return <SubscriptionAction kind="confirm" token={token} email={pending.email} newsletterName={newsletter.name} />;
}

export default ConfirmPage;

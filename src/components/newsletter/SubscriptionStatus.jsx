"use client";

import { useState } from "react";
import Link from "next/link";
import { Box, Button, Typography } from "@mui/material";
import { Check, MailOutline } from "@mui/icons-material";
import { tealButtonSx } from "@/components/newsletter/NewsletterSignup";
import { BUTTON_RADIUS, CARD_RADIUS, SECTION_PX } from "@/theme/tokens";

const outlineButtonSx = { borderRadius: BUTTON_RADIUS, px: 2.5, py: 1.1, fontSize: { xs: "15px", md: "15px" }, color: "text.primary", borderColor: "text.primary" };

// Centred card used by the confirm and unsubscribe pages.
export function StatusCard({ done, title, children, action }) {
  return (
    <Box sx={{ px: SECTION_PX, py: { xs: 6, md: 12 }, display: "flex", justifyContent: "center" }}>
      <Box role="status" sx={{ maxWidth: 560, width: "100%", textAlign: "center", backgroundColor: "background.paper", borderRadius: CARD_RADIUS, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", p: { xs: 4, md: 6 } }}>
        <Box sx={{ width: 64, height: 64, mx: "auto", mb: 3, borderRadius: "50%", display: "grid", placeItems: "center", backgroundColor: done ? "secondary.main" : "chip.background", color: done ? "brand.navy" : "text.primary" }}>
          {done ? <Check /> : <MailOutline />}
        </Box>
        <Typography variant="h4" component="h1" sx={{ color: "text.primary", mb: 1.5 }}>{title}</Typography>
        <Typography variant="body2" color="text.grey" sx={{ mb: 3.5, textWrap: "balance" }}>{children}</Typography>
        {action}
      </Box>
    </Box>
  );
}

export function LinkButton({ href, children }) {
  return (
    <Button component={Link} href={href} variant="outlined" sx={outlineButtonSx}>
      {children}
    </Button>
  );
}

// `kind` "confirm" or "unsubscribe": shows the question and a button; the
// button calls the API, then the card shows the result. Nothing changes until
// the button is clicked, so mail scanners that open links can't trigger it.
export function SubscriptionAction({ kind, token, email, newsletterName }) {
  const [state, setState] = useState("idle"); // idle | working | done | error
  const confirm = kind === "confirm";
  const name = newsletterName.toLowerCase();

  const run = async () => {
    setState("working");
    try {
      const res = await fetch(`/api/newsletter/${kind}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "done") {
    return confirm ? (
      <StatusCard done title="You're subscribed" action={<LinkButton href="/newsletter">Read past issues →</LinkButton>}>
        The next issue will arrive in your inbox. Until then, read past issues.
      </StatusCard>
    ) : (
      <StatusCard done title="You've been unsubscribed" action={<LinkButton href="/">Back to 14labs.co</LinkButton>}>
        You won&apos;t receive any more newsletters. You can subscribe again at any time.
      </StatusCard>
    );
  }

  if (state === "error") {
    return (
      <StatusCard title="Something went wrong" action={<LinkButton href="/newsletter">Go to the {name}</LinkButton>}>
        This link may have expired. Please try again, or subscribe again from the {name} page.
      </StatusCard>
    );
  }

  const strongEmail = <Box component="strong" sx={{ color: "text.primary" }}>{email}</Box>;
  return confirm ? (
    <StatusCard
      title="Confirm your subscription"
      action={<Button variant="contained" onClick={run} disabled={state === "working"} sx={tealButtonSx}>Confirm subscription</Button>}
    >
      Click below to receive the 14Labs {name} at {strongEmail}.
    </StatusCard>
  ) : (
    <StatusCard
      title={`Unsubscribe from the ${name}?`}
      action={<Button variant="outlined" onClick={run} disabled={state === "working"} sx={outlineButtonSx}>Unsubscribe</Button>}
    >
      You will stop receiving the newsletter at {strongEmail}.
    </StatusCard>
  );
}

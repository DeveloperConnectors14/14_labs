"use client";

import { useId, useState } from "react";
import { Box, Button, Grid, OutlinedInput, Typography } from "@mui/material";
import { Check } from "@mui/icons-material";
import { getNewsletter } from "@/services/dataService";
import { BUTTON_RADIUS, CARD_RADIUS, TILE_RADIUS, SOFT_GRADIENT } from "@/theme/tokens";

const newsletter = getNewsletter();
// Same check as the server (src/lib/subscribers.js), so typing mistakes are caught before sending.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Teal pill button, as elsewhere on the site.
export const tealButtonSx = {
  borderRadius: BUTTON_RADIUS,
  px: 2.5,
  py: 1.25,
  fontSize: { xs: "15px", md: "15px" }, // same form as the navbar button, so the theme's per-size button text doesn't win
  whiteSpace: "nowrap",
  backgroundColor: "secondary.main",
  color: "brand.navy",
  "&:hover": { backgroundColor: "primary.contrastText", color: "brand.navy" },
};

// Email field + Subscribe button, then a consent line or an error. After a
// successful signup it is replaced by "Check your inbox".
export function SignupForm({ compact }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle" }); // idle | sending | done | error
  const inputId = useId();
  const messageId = useId();

  const submit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (!EMAIL_PATTERN.test(email.trim())) {
      setState({ status: "error", message: "Please enter a full email address, like name@example.com." });
      return;
    }
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company: form.get("company") }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again later.");
      setState({ status: "done" });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };

  if (state.status === "done") {
    return (
      <Box role="status" sx={{ display: "flex", gap: 1.75, alignItems: "flex-start", backgroundColor: "background.paper", borderRadius: TILE_RADIUS, p: 2.25 }}>
        <Box sx={{ width: 32, height: 32, flexShrink: 0, borderRadius: "50%", backgroundColor: "secondary.main", color: "brand.navy", display: "grid", placeItems: "center" }}>
          <Check fontSize="small" />
        </Box>
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>Check your inbox</Typography>
          <Typography variant="body2" color="text.grey">
            We&apos;ve sent a link to confirm your subscription. It expires in 48 hours.
          </Typography>
        </Box>
      </Box>
    );
  }

  const error = state.status === "error";
  return (
    <Box component="form" onSubmit={submit} noValidate>
      {/* Hidden from people; bots that fill in every field give themselves away. */}
      <Box component="input" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", opacity: 0 }} />
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 1.5 }}>
        <Box component="label" htmlFor={inputId} sx={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" }}>
          Email address
        </Box>
        <OutlinedInput
          id={inputId}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={error}
          inputProps={{ "aria-describedby": messageId, maxLength: 254 }}
          sx={{
            flex: { sm: 1 },
            minWidth: 0,
            height: compact ? 46 : 52,
            borderRadius: BUTTON_RADIUS,
            backgroundColor: "background.paper",
            "& input": { px: 2.75 },
            "& fieldset": { borderColor: "divider" },
          }}
        />
        <Button type="submit" variant="contained" disabled={state.status === "sending"} sx={tealButtonSx}>
          {state.status === "sending" ? "Sending…" : "Subscribe"}
        </Button>
      </Box>
      <Typography id={messageId} role={error ? "alert" : undefined} variant="caption" component="p" sx={{ mt: 1.5, fontFamily: "inherit", color: error ? "error.main" : "text.grey" }}>
        {error ? state.message : newsletter.signup.consent}
      </Typography>
    </Box>
  );
}

// variant "panel": soft box with the pitch on the left and the form on the right (newsletter page).
// variant "stacked": soft box with the heading above the form (end of an issue).
// variant "footer": plain row for the site footer.
function NewsletterSignup({ variant = "panel", title }) {
  const { signup } = newsletter;

  if (variant === "footer") {
    return (
      // Same grid and spacing as the footer columns above, so the form starts
      // under the Research column. The text is centred on the 46px input only.
      <Grid container spacing={{ xs: 2, md: 3 }} sx={{ alignItems: "flex-start" }}>
        <Grid size={{ xs: 12, md: 6 }} sx={{ minHeight: { md: 46 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Typography variant="body2" sx={{ fontWeight: 600, color: "text.primary" }}>{newsletter.name}</Typography>
          <Typography variant="body2" color="text.grey">
            Our {newsletter.topic.toLowerCase()} research, explained. One email a week.
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <SignupForm compact />
        </Grid>
      </Grid>
    );
  }

  const stacked = variant === "stacked";
  return (
    <Box
      sx={{
        background: SOFT_GRADIENT,
        borderRadius: CARD_RADIUS,
        p: { xs: 3, md: stacked ? 4.5 : 6 },
        display: "grid",
        gridTemplateColumns: { xs: "1fr", md: stacked ? "1fr" : "1fr 1fr" },
        gap: { xs: 3, md: stacked ? 2.5 : 6 },
        alignItems: "center",
      }}
    >
      <Box>
        <Typography variant="caption" sx={{ display: "block", textTransform: "uppercase", letterSpacing: "0.08em", color: "text.primary", opacity: 0.75 }}>
          {stacked ? newsletter.name : signup.eyebrow}
        </Typography>
        <Typography variant="h3" component="h2" sx={{ color: "text.primary", mt: 1.25, mb: stacked ? 0 : 1.25 }}>
          {title ?? signup.title}
        </Typography>
        {!stacked && <Typography variant="body2" color="text.grey">{signup.text}</Typography>}
      </Box>
      <SignupForm />
    </Box>
  );
}

export default NewsletterSignup;

"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { SignupForm } from "@/components/newsletter/NewsletterSignup";
import { formatIssueNumber, formatPublishedDate, getNewsletter, getNewsletterIssues, hasNewsletter } from "@/services/dataService";
import { CARD_RADIUS, FONT_MONO, SECTION_PX, SECTION_PY, SOFT_GRADIENT } from "@/theme/tokens";

const newsletter = getNewsletter();
const captionSx = { display: "block", textTransform: "uppercase", letterSpacing: "0.08em" };
const monoLinkSx = { fontFamily: FONT_MONO, fontWeight: 500, fontSize: 14, textTransform: "uppercase", letterSpacing: "0.06em" };

// The newest issue as a white card: cover, issue number and date, title.
function LatestIssue({ issue }) {
  return (
    <Box
      component={Link}
      href={`/newsletter/${issue.id}`}
      sx={{
        display: "block",
        textDecoration: "none",
        color: "text.primary",
        backgroundColor: "background.paper",
        borderRadius: CARD_RADIUS,
        overflow: "hidden",
        "&:hover .cover, &:focus-visible .cover": { transform: "scale(1.03)" },
        "&:hover .title, &:focus-visible .title": { color: "text.secondary" },
        "&:focus-visible": { outline: 2, outlineColor: "secondary.main", outlineOffset: 4 },
      }}
    >
      <Box sx={{ position: "relative", aspectRatio: "2 / 1", overflow: "hidden", backgroundColor: "divider" }}>
        {issue.cover && (
          <Image
            className="cover"
            src={`/media/${issue.cover.img}`}
            alt=""
            fill
            sizes="(min-width: 900px) 45vw, 100vw"
            style={{ objectFit: "cover", objectPosition: issue.cover.position ?? "center", transition: "transform 0.4s ease" }}
          />
        )}
      </Box>
      <Box sx={{ px: { xs: 2.5, md: 3.5 }, pt: { xs: 2.25, md: 3 }, pb: { xs: 2.75, md: 3.5 } }}>
        <Typography variant="caption" sx={{ ...captionSx, color: "text.grey", fontSize: 13 }}>
          Latest · {formatIssueNumber(issue)} · {formatPublishedDate(issue.date)}
        </Typography>
        <Typography className="title" variant="h3" component="h3" sx={{ fontSize: { xs: 19, md: 22 }, fontWeight: 600, textWrap: "pretty", mt: 1.25, mb: 2.25, transition: "color 0.2s" }}>
          {issue.title}
        </Typography>
        <Typography component="span" sx={monoLinkSx}>Read the issue →</Typography>
      </Box>
    </Box>
  );
}

// Homepage newsletter block (layout idea from deeplearning.ai's The Batch box):
// pitch and signup on the left, the latest issue on the right. Hidden until an
// issue is published, like the rest of the newsletter. No subscriber count.
function NewsletterSection() {
  if (!hasNewsletter()) return null;
  const [latest, previous] = getNewsletterIssues();

  return (
    <Box component="section" id="newsletter" aria-labelledby="home-newsletter-title" sx={{ px: SECTION_PX, py: SECTION_PY }}>
      <Box
        sx={{
          background: SOFT_GRADIENT,
          borderRadius: CARD_RADIUS,
          p: { xs: 2.5, sm: 4, md: 7 },
          display: "grid",
          // minmax(0, …) so the one-line previous-issue link can't widen the column on phones.
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1.1fr) minmax(0, 1fr)" },
          gap: { xs: 4, md: 8 },
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="caption" sx={{ ...captionSx, color: "text.primary" }}>
            {newsletter.signup.eyebrow}
          </Typography>
          <Typography id="home-newsletter-title" variant="h2" sx={{ color: "text.primary", mt: 1.5, mb: 2 }}>
            Our{" "}
            <Box component="span" sx={{ color: "text.secondary" }}>
              {newsletter.name.toLowerCase()}
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: "text.primary", mb: 3.5, maxWidth: 520 }}>
            {newsletter.description}
          </Typography>
          <Box sx={{ maxWidth: 520 }}>
            <SignupForm />
          </Box>
        </Box>

        {latest && (
          <Box>
            <LatestIssue issue={latest} />
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 2, mt: 1.75, px: 0.5 }}>
              {previous ? (
                <Typography
                  component={Link}
                  href={`/newsletter/${previous.id}`}
                  variant="body2"
                  sx={{ color: "text.grey", textDecoration: "none", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", "&:hover": { color: "text.primary" } }}
                >
                  {formatIssueNumber(previous)} · {previous.title}
                </Typography>
              ) : (
                <span />
              )}
              <Typography
                component={Link}
                href="/newsletter"
                variant="body2"
                sx={{ color: "text.primary", flexShrink: 0, textDecoration: "underline", textUnderlineOffset: 3, "&:hover": { color: "text.secondary" } }}
              >
                All issues →
              </Typography>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default NewsletterSection;

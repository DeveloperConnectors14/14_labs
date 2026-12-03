"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { formatIssueNumber, formatPublishedDate, getReadingMinutes } from "@/services/dataService";
import { BUTTON_RADIUS, CARD_RADIUS, FONT_MONO } from "@/theme/tokens";

const captionSx = { display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" };

function Cover({ issue, sizes, ratio }) {
  return (
    <Box sx={{ position: "relative", aspectRatio: ratio, borderRadius: CARD_RADIUS, overflow: "hidden", backgroundColor: "divider" }}>
      {issue.cover && (
        <Image
          className="cover"
          src={`/media/${issue.cover.img}`}
          alt=""
          fill
          sizes={sizes}
          style={{ objectFit: "cover", objectPosition: issue.cover.position ?? "center", transition: "transform 0.4s ease" }}
        />
      )}
    </Box>
  );
}

const hoverSx = {
  display: "block",
  textDecoration: "none",
  color: "text.primary",
  "&:hover .cover, &:focus-visible .cover": { transform: "scale(1.03)" },
  "&:hover .title, &:focus-visible .title": { color: "text.secondary" },
  "&:focus-visible": { outline: 2, outlineColor: "secondary.main", outlineOffset: 4, borderRadius: CARD_RADIUS },
};

// The newest issue, large: photo on the left, text on the right.
export function FeaturedIssue({ issue }) {
  return (
    <Box
      component={Link}
      href={`/newsletter/${issue.id}`}
      sx={{ ...hoverSx, display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.25fr 1fr" }, gap: { xs: 3, md: 6 }, alignItems: "center" }}
    >
      <Cover issue={issue} ratio="3 / 2" sizes="(min-width: 1024px) 55vw, 100vw" />
      <Box>
        <Typography variant="caption" sx={captionSx}>
          {formatIssueNumber(issue)} · {formatPublishedDate(issue.date)} · {getReadingMinutes(issue)} min read
        </Typography>
        <Typography className="title" variant="h2" sx={{ fontSize: { xs: 24, sm: 30, md: 36 }, mt: 1.75, mb: 2, textWrap: "balance", transition: "color 0.2s" }}>
          {issue.title}
        </Typography>
        <Typography variant="body1" color="text.grey">{issue.summary}</Typography>
        <Box
          component="span"
          sx={{ display: "inline-flex", alignItems: "center", gap: 1, mt: 3.5, px: 2.5, py: 1.1, border: 1, borderColor: "text.primary", borderRadius: BUTTON_RADIUS, fontFamily: FONT_MONO, fontWeight: 600, fontSize: 15, textTransform: "uppercase" }}
        >
          Read issue <ArrowForward sx={{ fontSize: 16 }} />
        </Box>
      </Box>
    </Box>
  );
}

// Grid card: photo, issue number and date, title, two-line summary.
export function IssueCard({ issue }) {
  return (
    <Box component={Link} href={`/newsletter/${issue.id}`} sx={hoverSx}>
      <Cover issue={issue} ratio="16 / 10" sizes="(min-width: 1024px) 30vw, 100vw" />
      <Typography variant="caption" sx={{ ...captionSx, mt: 2.25, mb: 1 }}>
        {formatIssueNumber(issue)} · {formatPublishedDate(issue.date)}
      </Typography>
      <Typography className="title" variant="h3" component="h3" sx={{ fontSize: { xs: 20, md: 22 }, textWrap: "balance", transition: "color 0.2s" }}>
        {issue.title}
      </Typography>
      <Typography
        variant="body2"
        color="text.grey"
        sx={{ mt: 1, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
      >
        {issue.summary}
      </Typography>
    </Box>
  );
}

// Thin rule with a small label on the left and optional text on the right.
export function ListHeading({ label, aside }) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderTop: 1, borderColor: "divider", pt: 2.5, mb: 4 }}>
      <Typography variant="caption" component="h2" sx={captionSx}>{label}</Typography>
      {aside && <Typography variant="body2" color="text.grey">{aside}</Typography>}
    </Box>
  );
}

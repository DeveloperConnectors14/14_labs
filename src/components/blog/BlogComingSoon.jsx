"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import GradientHero from "@/components/general/GradientHero";
import CallSection from "@/components/general/CallSection";
import { getBlog, hasNewsletter } from "@/services/dataService";
import { ARTICLE_WIDTH, BUTTON_RADIUS, FONT_MONO, SECTION_PX } from "@/theme/tokens";

const blog = getBlog();
const captionSx = { display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" };
const linkSx = {
  display: "inline-flex",
  alignItems: "center",
  gap: 1,
  color: "text.primary",
  textDecoration: "underline",
  fontFamily: FONT_MONO,
  fontWeight: 500,
  fontSize: 15,
  "&:hover": { color: "text.secondary" },
};

// Shown at /blog until the first post is published: what the blog will cover,
// and links to what visitors can read now.
function BlogComingSoon() {
  const readNow = [
    hasNewsletter() && { label: "Read the newsletter", href: "/newsletter" },
    { label: "See our case studies", href: "/#case-studies" },
    { label: "Read our research papers", href: "/#research" },
  ].filter(Boolean);

  return (
    <>
      <GradientHero alignToArticle caption={`${blog.name} · Coming soon`} title="Our blog is coming soon" />

      <Box component="section" sx={{ px: SECTION_PX, py: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: ARTICLE_WIDTH, mx: "auto" }}>
          <Typography variant="body1" sx={{ fontSize: { xs: 18, md: 20 }, lineHeight: 1.6 }}>
            {blog.description} The first posts are being written.
          </Typography>

          <Typography variant="caption" sx={{ ...captionSx, mt: 5, mb: 1.5 }}>
            What you will find here
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {blog.plannedTopics.map((topic) => (
              <Box key={topic} component="span" sx={{ px: 2, py: 0.75, border: 1, borderColor: "divider", borderRadius: BUTTON_RADIUS, fontSize: 14 }}>
                {topic}
              </Box>
            ))}
          </Box>

          <Typography variant="caption" sx={{ ...captionSx, mt: 5, mb: 1.5 }}>
            Read now
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 1.5 }}>
            {readNow.map((link) => (
              <Box key={link.href} component={Link} href={link.href} sx={linkSx}>
                {link.label} <ArrowForward sx={{ fontSize: 16 }} />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      <CallSection contact={true} />
    </>
  );
}

export default BlogComingSoon;

"use client";

import Link from "next/link";
import { Box, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import GradientHero from "@/components/general/GradientHero";
import CallSection from "@/components/general/CallSection";
import { getNewsletter, getResearchAreas } from "@/services/dataService";
import { ARTICLE_WIDTH, BUTTON_RADIUS, CARD_RADIUS, FONT_MONO, SECTION_PX } from "@/theme/tokens";

const newsletter = getNewsletter();
const captionSx = { display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" };

// Shown at /newsletter until the first issue is published. No signup form and
// no issue list: we collect no emails before we can send anything.
function ComingSoon() {
  const areas = getResearchAreas();

  return (
    <>
      <GradientHero
        alignToArticle
        caption={newsletter.name}
        title="Our research letter is coming soon"
        image={`/media/${newsletter.heroImg}`}
      />

      <Box component="section" sx={{ px: SECTION_PX, py: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: ARTICLE_WIDTH, mx: "auto" }}>
          <Typography variant="body1" sx={{ fontSize: { xs: 18, md: 20 }, lineHeight: 1.6 }}>
            We are preparing the first issue. It will explain one recent paper from our team in plain language: what we asked, what we found and why it matters.
          </Typography>

          <Box sx={{ mt: 4, p: 3, border: 1, borderColor: "divider", borderRadius: CARD_RADIUS, display: "flex", gap: 2.5, alignItems: "center", backgroundColor: "background.paper" }}>
            <Box aria-hidden sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "secondary.main", flex: "none" }} />
            <Box>
              <Typography variant="h6" component="p" sx={{ mb: 0.5 }}>
                First issue: {newsletter.topic.toLowerCase()}
              </Typography>
              <Typography variant="body2" color="text.grey">
                No date yet. Every issue will be checked by the paper&apos;s authors before it goes out.
              </Typography>
            </Box>
          </Box>

          <Typography variant="caption" sx={{ ...captionSx, mt: 5, mb: 1.5 }}>
            Planned topics
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {areas.map((area) => (
              <Box
                key={area.title}
                component="span"
                sx={{
                  px: 2,
                  py: 0.75,
                  border: 1,
                  borderColor: area.title === newsletter.topic ? "secondary.main" : "divider",
                  borderRadius: BUTTON_RADIUS,
                  fontSize: 14,
                }}
              >
                {area.title}
              </Box>
            ))}
          </Box>

          <Box
            component={Link}
            href="/#research"
            sx={{ display: "inline-flex", alignItems: "center", gap: 1, mt: 5, color: "text.primary", textDecoration: "underline", fontFamily: FONT_MONO, fontWeight: 500, fontSize: 15, "&:hover": { color: "text.secondary" } }}
          >
            Read our research papers <ArrowForward sx={{ fontSize: 16 }} />
          </Box>
        </Box>
      </Box>

      <CallSection contact={true} />
    </>
  );
}

export default ComingSoon;

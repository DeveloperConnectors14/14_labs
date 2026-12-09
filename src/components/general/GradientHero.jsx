import { Box, Typography } from "@mui/material";
import Image from "next/image";
import { ARTICLE_WIDTH, BRAND_GRADIENT, SECTION_PX } from "@/theme/tokens";
import { keepHyphenatedWords } from "@/components/general/ArticleParts";

// Full-width header for research paper pages. Shows `image` (the paper's own
// header photo) when given, otherwise the brand gradient. `imagePosition` picks
// which part of the photo stays in view when it's cropped (CSS object-position).
// `subtitle` adds a short line under the title (used by the newsletter page).
// `alignToArticle` starts the caption and title on the left edge of the reading
// column below (ARTICLE_WIDTH, centred), so header and text line up; the title
// may run a little wider than the column so long paper titles don't wrap more.
// The transparent navbar sits on top of it.
function GradientHero({ caption, title, subtitle, image, imagePosition = "center", alignToArticle = false }) {
  const textBoxSx = alignToArticle
    ? { width: "100%", px: SECTION_PX }
    : { px: { xs: 3, md: 6 }, maxWidth: 1300 };
  const innerSx = alignToArticle ? { maxWidth: 1000, ml: `max(0px, (100% - ${ARTICLE_WIDTH}px) / 2)` } : undefined;

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        // Taller by the navbar's height, since the transparent navbar sits on top.
        minHeight: { xs: 444, md: 632 },
        display: "flex",
        alignItems: "flex-end",
        background: BRAND_GRADIENT,
      }}
    >
      {image && (
        <Image src={image} alt="" fill priority sizes="100vw" style={{ objectFit: "cover", objectPosition: imagePosition }} />
      )}
      {/* Darkens the lower part (and the top, under the navbar) so text stays readable on any image. */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: image
            ? {
                // On phones the title fills most of the header, so the fade is stronger.
                xs: "linear-gradient(to top, rgba(4,20,36,0.95) 0%, rgba(4,20,36,0.82) 55%, rgba(4,20,36,0.5) 80%, rgba(4,20,36,0.6) 100%)",
                md: "linear-gradient(to top, rgba(4,20,36,0.95) 0%, rgba(4,20,36,0.7) 45%, rgba(4,20,36,0.25) 75%, rgba(4,20,36,0.55) 100%)",
              }
            : "linear-gradient(to top, rgba(4,20,36,0.92) 0%, rgba(4,20,36,0.75) 50%, rgba(4,20,36,0.35) 100%)",
        }}
      />
      <Box sx={{ position: "relative", py: { xs: 4, md: 6 }, ...textBoxSx }}>
        <Box sx={innerSx}>
          {caption && (
            <Typography variant="caption" sx={{ display: "block", color: "secondary.main", textTransform: "uppercase", letterSpacing: "0.08em", mb: 2, textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}>
              {caption}
            </Typography>
          )}
          <Typography variant="h1" sx={{ color: "secondary.contrastText", textWrap: "balance", textShadow: "0 2px 24px rgba(0,0,0,0.5)" }}>
            {keepHyphenatedWords(title)}
          </Typography>
          {subtitle && (
            <Typography variant="body1" sx={{ mt: 2, maxWidth: 640, color: "rgba(255,255,255,0.85)", textShadow: "0 1px 12px rgba(0,0,0,0.5)" }}>
              {subtitle}
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default GradientHero;

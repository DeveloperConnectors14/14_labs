import { Box, Button, Chip, Typography } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import Link from "next/link";
import { SectionTitle, DetailsList, DashList } from "@/components/general/ArticleParts";
import { SECTION_PX, SECTION_PY, TILE_RADIUS, CARD_RADIUS, BUTTON_RADIUS, SOFT_GRADIENT, BRAND_GRADIENT, FONT_MONO } from "@/theme/tokens";

const calloutSx = {
  mt: 3,
  p: { xs: 2, md: 3 },
  borderRadius: TILE_RADIUS,
  background: SOFT_GRADIENT,
};

// A case study in the same reading-column layout as the research paper pages.
// Every section is built from the case study's existing data in `caseDetails`.
function CaseArticle({ data }) {
  const { hero, overview, challenges, cost, approach, key_features: features, techStack, results } = data;
  const tech = techStack?.stacks.flatMap((stack) => stack.values.map((v) => v.name)) ?? [];

  return (
    <Box component="article" sx={{ px: SECTION_PX, py: SECTION_PY }}>
      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        {overview ? (
          <>
            <SectionTitle sx={{ mt: { xs: 1.5, md: 2.5 } }}>Overview</SectionTitle>
            <Typography variant="body1" color="text.primary">{overview}</Typography>
          </>
        ) : (
          <>
            <SectionTitle>Project</SectionTitle>
            <DetailsList rows={hero.stats.map((stat) => [stat.label, stat.value])} />
          </>
        )}

        {challenges && (
          <>
            <SectionTitle>The challenge</SectionTitle>
            {challenges.text && (
              <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>{challenges.text}</Typography>
            )}
            <DashList items={challenges.items} />
            {cost?.text && (
              <Box sx={calloutSx}>
                <Typography variant="body1" color="text.primary">{cost.text}</Typography>
              </Box>
            )}
          </>
        )}

        {approach && (
          <>
            <SectionTitle>Our approach</SectionTitle>
            {approach.text && (
              <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>{approach.text}</Typography>
            )}
            <Box component="ol" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 2 }}>
              {approach.steps.map((step, i) => (
                <Box component="li" key={step.title} sx={{ display: "flex", gap: 2 }}>
                  <Typography variant="caption" sx={{ color: "secondary.main", pt: 0.5, flexShrink: 0 }}>
                    {String(i + 1).padStart(2, "0")}
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    <Box component="strong" sx={{ fontWeight: 600 }}>{step.title}: </Box>
                    {step.desc}
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        )}

        {results?.items?.length > 0 && (
          <>
            <SectionTitle>Results</SectionTitle>
            {results.text && (
              <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>{results.text}</Typography>
            )}
            {/* Pull-stats: a large numeral per result, with its label and detail beneath. */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: results.compact
                  ? { xs: "repeat(2, minmax(0, 1fr))", md: `repeat(${results.items.length}, minmax(0, 1fr))` }
                  : {
                    xs: "1fr",
                    sm: `repeat(${Math.min(results.items.length, results.items.length > 3 ? 2 : 3)}, minmax(0, 1fr))`,
                  },
                gap: results.compact ? { xs: 2, sm: 3 } : { xs: 3.5, sm: 4 },
                mt: 3,
              }}
            >
              {results.items.map((r) => (
                <Box key={r.label}>
                  <Typography component="p" sx={{
                    fontFamily: FONT_MONO,
                    fontSize: results.compact ? { xs: 20, sm: 23, md: 26 } : { xs: 42, md: 52 },
                    lineHeight: 1.1,
                    fontWeight: 600,
                    color: "text.primary",
                    ...(results.compact && { whiteSpace: "nowrap" }),
                  }}>
                    {r.value}
                  </Typography>
                  <Typography variant="caption" sx={{
                    display: "block",
                    mt: 1,
                    color: "secondary.main",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    ...(results.compact && { whiteSpace: "nowrap" }),
                  }}>
                    {r.label}
                  </Typography>
                  <Typography variant="body2" color="text.grey" sx={{
                    mt: 0.5,
                    ...(results.compact && {
                      display: "-webkit-box",
                      WebkitBoxOrient: "vertical",
                      WebkitLineClamp: 4,
                      overflow: "hidden",
                    }),
                  }}>
                    {r.desc}
                  </Typography>
                </Box>
              ))}
            </Box>
          </>
        )}

        {features?.list?.length > 0 && (
          <>
            <SectionTitle>{features.title || "Key features"}</SectionTitle>
            {features.text && (
              <Typography variant="body1" color="text.primary" sx={{ mb: 2 }}>{features.text}</Typography>
            )}
            <DashList items={features.list} />
          </>
        )}

        {tech.length > 0 && (
          <>
            <SectionTitle>Technology</SectionTitle>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {tech.map((name) => <Chip key={name} label={name} />)}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
}

export default CaseArticle;

export function CaseAudience({ audience }) {
  return (
    <Box component="section" sx={{ px: SECTION_PX, pt: 0, pb: SECTION_PY }}>
      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        <SectionTitle sx={{ mt: 0 }}>Who is it for?</SectionTitle>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: { xs: 3, sm: 5 } }}>
          {[
            ["Good fit", audience.goodFit],
            ["Not a fit", audience.notFit],
          ].map(([title, items]) => (
            <Box key={title}>
              <Typography component="h3" variant="h6" sx={{ mb: 2, color: "text.primary" }}>{title}</Typography>
              <DashList items={items} />
            </Box>
          ))}
        </Box>
        {audience.cta && (
          <Box
            sx={{
              mt: { xs: 4, md: 5 },
              p: { xs: 3, md: 4 },
              borderRadius: CARD_RADIUS,
              background: BRAND_GRADIENT,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Box sx={{ maxWidth: 520 }}>
              <Typography variant="h5" component="h3" sx={{ color: "common.white", textWrap: "balance" }}>
                {audience.cta.text}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1, color: "rgba(255,255,255,0.85)" }}>
                {audience.cta.description}
              </Typography>
            </Box>
            <Button
              component={Link}
              href={audience.cta.href}
              variant="contained"
              endIcon={<ArrowForward fontSize="small" />}
              sx={{
                borderRadius: BUTTON_RADIUS,
                px: 2.75,
                py: 1.25,
                color: "brand.navy",
                backgroundColor: "common.white",
                whiteSpace: "nowrap",
                boxShadow: "none",
                "&:hover": { color: "brand.navy", backgroundColor: "primary.contrastText", boxShadow: "none" },
              }}
            >
              {audience.cta.label}
            </Button>
          </Box>
        )}
      </Box>
    </Box>
  );
}

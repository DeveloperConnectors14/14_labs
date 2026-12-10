import Image from "next/image";
import { Box, Grid, Typography } from "@mui/material";
import { getTeam, getTeamSection } from "@/services/dataService";
import { CARD_RADIUS, FONT_MONO, NAV_SCROLL_MARGIN, SECTION_PX, SECTION_PY, TILE_RADIUS } from "@/theme/tokens";

// "Research team" on the homepage (/#team): heading and intro on the left,
// one card per person on the right. Phones show compact rows (small photo,
// text beside it) so the section stays short.

const LINK_LABELS = { scholar: "Google Scholar", linkedin: "LinkedIn" };

function MemberCard({ member }) {
  const links = member.links.filter((link) => LINK_LABELS[link.type]);
  return (
    <Box
      component="article"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "104px 1fr", sm: "1fr" },
        gap: { xs: 2, sm: 0 },
        alignItems: "start",
        alignContent: "start",
      }}
    >
      <Box
        sx={{
          position: "relative",
          aspectRatio: "4 / 5",
          borderRadius: { xs: TILE_RADIUS, sm: CARD_RADIUS },
          overflow: "hidden",
          backgroundColor: "divider",
        }}
      >
        <Image
          src={`/media/${member.photo}`}
          alt={member.name}
          fill
          sizes="(min-width: 900px) 20vw, (min-width: 600px) 30vw, 104px"
          style={{ objectFit: "cover" }}
        />
      </Box>
      <Box>
        <Typography variant="h4" component="h3" sx={{ color: "text.primary", fontSize: { xs: 20, md: 22 }, mt: { xs: 0.25, sm: 2.25 }, mb: 0.75 }}>
          {member.name}
        </Typography>
        <Box sx={{ fontFamily: FONT_MONO, fontWeight: 500, fontSize: 12, lineHeight: 1.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "text.primary", opacity: 0.75 }}>
          {member.role}
        </Box>
        {member.education && (
          <Typography variant="body2" color="text.grey" sx={{ mt: 0.75 }}>
            {member.education}
          </Typography>
        )}
        {links.length > 0 && (
          <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2, rowGap: 1, mt: 1.5 }}>
            {links.map((link) => (
              <Box
                key={link.type}
                component="a"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on ${LINK_LABELS[link.type]}`}
                sx={{
                  fontFamily: FONT_MONO,
                  fontWeight: 500,
                  fontSize: 12,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "text.primary",
                  textDecoration: "underline",
                  textDecorationColor: "var(--mui-palette-secondary-main)",
                  textUnderlineOffset: "3px",
                  "&:hover, &:focus-visible": { color: "secondary.main" },
                }}
              >
                {LINK_LABELS[link.type]} ↗
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}

function TeamSection() {
  const { title, highlight, intro } = getTeamSection();
  const team = getTeam();

  return (
    <Box component="section" id="team" sx={{ px: SECTION_PX, py: SECTION_PY, scrollMarginTop: NAV_SCROLL_MARGIN }}>
      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography variant="h2" sx={{ color: "text.primary" }}>
            {title}{" "}
            <Box component="span" sx={{ color: "text.secondary" }}>
              {highlight}
            </Box>
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 2, maxWidth: 420 }}>
            {intro}
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 7 }}>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" }, gap: { xs: 3, md: 4 } }}>
            {team.map((member) => (
              <MemberCard key={member.name} member={member} />
            ))}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default TeamSection;

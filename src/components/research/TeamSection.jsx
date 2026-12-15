import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { getTeam, getTeamSection } from "@/services/dataService";
import { FONT_MONO, NAV_SCROLL_MARGIN, SECTION_PX, SECTION_PY, TILE_RADIUS } from "@/theme/tokens";

// "Research team" on the About page (/about-us#team), after "Our values" and
// separated from it by the same thin divider as mission and values. Kept compact:
// heading with one intro line, then one row of people from laptop width up (small
// photo, text beside it, a thin line above each like "Our focus"). Phones and
// tablets show the same rows stacked.

// Links shown on the cards, in this order (others in the data are not shown).
const LINK_LABELS = { portfolio: "Portfolio", linkedin: "LinkedIn" };

const linkSx = {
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
};

function MemberCard({ member }) {
  const order = Object.keys(LINK_LABELS);
  const links = member.links.filter((link) => LINK_LABELS[link.type]).sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type));
  return (
    <Box
      component="article"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "104px 1fr", md: "96px 1fr" },
        gap: { xs: 2, md: 2.5 },
        alignItems: "start",
        pt: { md: 3 },
        borderTop: { md: 1 },
        borderColor: { md: "divider" },
      }}
    >
      <Box sx={{ position: "relative", aspectRatio: "4 / 5", borderRadius: TILE_RADIUS, overflow: "hidden", backgroundColor: "divider" }}>
        <Image src={`/media/${member.photo}`} alt={member.name} fill sizes="104px" style={{ objectFit: "cover" }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="h4" component="h3" sx={{ color: "text.primary", fontSize: { xs: 20, md: 22 }, mt: 0.25, mb: 0.75 }}>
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
                sx={linkSx}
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
      <Box sx={{ borderTop: 1, borderColor: "divider", pt: { xs: 4, md: 6 } }}>
        <Typography variant="h2" sx={{ color: "text.primary" }}>
          {title}{" "}
          <Box component="span" sx={{ color: "text.secondary" }}>
            {highlight}
          </Box>
        </Typography>
        <Typography variant="body1" color="text.primary" sx={{ mt: 1.5, maxWidth: 640 }}>
          {intro}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 3, md: 4 },
            mt: { xs: 3, md: 4 },
          }}
        >
          {team.map((member) => (
            <MemberCard key={member.name} member={member} />
          ))}
        </Box>
      </Box>
    </Box>
  );
}

export default TeamSection;

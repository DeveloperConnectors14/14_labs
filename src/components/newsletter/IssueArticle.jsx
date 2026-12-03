"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Chip, Typography } from "@mui/material";
import { SectionTitle, DashList, keepHyphenatedWords } from "@/components/general/ArticleParts";
import ShareButton from "@/components/general/ShareButton";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";
import {
  formatPublishedDate,
  getAdjacentIssues,
  getPublication,
  getReadingMinutes,
  getResearchArea,
} from "@/services/dataService";
import { CARD_RADIUS, FONT_MONO, SECTION_PX, SECTION_PY, TILE_RADIUS } from "@/theme/tokens";

const smallCaptionSx = { display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" };

// Link card to one of our papers: photo, "Under review" tag if unpublished, title.
function RelatedPaper({ paper }) {
  return (
    <Box
      component={Link}
      href={`/research/${paper.id}`}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "200px 1fr" },
        gap: { xs: 2, sm: 3 },
        alignItems: "center",
        p: 2,
        border: 1,
        borderColor: "divider",
        borderRadius: CARD_RADIUS,
        backgroundColor: "background.paper",
        textDecoration: "none",
        "&:hover .paperTitle": { color: "text.secondary" },
        "&:focus-visible": { outline: 2, outlineColor: "secondary.main" },
      }}
    >
      <Box sx={{ position: "relative", aspectRatio: "4 / 3", borderRadius: TILE_RADIUS, overflow: "hidden" }}>
        <Image src={`/media/${paper.img}`} alt="" fill sizes="(min-width: 640px) 200px, 100vw" style={{ objectFit: "cover" }} />
      </Box>
      <Box>
        {paper.status !== "published" && (
          <Box component="span" sx={{ display: "inline-block", fontFamily: FONT_MONO, fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", backgroundColor: "brand.navy", color: "common.white", px: 1, py: 0.4, borderRadius: "4px" }}>
            Under review
          </Box>
        )}
        <Typography className="paperTitle" variant="h4" component="h3" sx={{ fontSize: { xs: 18, md: 20 }, color: "text.primary", mt: 1.25, mb: 0.75, transition: "color 0.2s" }}>
          {keepHyphenatedWords(paper.title)}
        </Typography>
        <Typography variant="caption" sx={{ color: "text.primary", textTransform: "uppercase", letterSpacing: "0.08em" }}>
          Read the paper →
        </Typography>
      </Box>
    </Box>
  );
}

function PagerLink({ href, label, title, align = "left" }) {
  return (
    <Box component={Link} href={href} sx={{ textDecoration: "none", textAlign: { xs: "left", sm: align }, "&:hover .pagerTitle": { color: "text.secondary" } }}>
      <Typography variant="caption" sx={smallCaptionSx}>{label}</Typography>
      <Typography className="pagerTitle" variant="body2" sx={{ mt: 0.75, fontWeight: 600, color: "text.primary", transition: "color 0.2s" }}>
        {title}
      </Typography>
    </Box>
  );
}

function IssueArticle({ issue, newsletterName }) {
  const area = getResearchArea(issue.topic);
  const papers = (issue.relatedPapers ?? []).map(getPublication).filter(Boolean);
  const { newer, older } = getAdjacentIssues(issue.id);

  return (
    <Box component="article" sx={{ px: SECTION_PX, py: SECTION_PY }}>
      <Box sx={{ maxWidth: 800, mx: "auto" }}>
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
          <Typography variant="body2" color="text.grey">
            {formatPublishedDate(issue.date)} · {getReadingMinutes(issue)} min read
          </Typography>
          {area && <Chip label={area.title} size="small" />}
          <Box sx={{ ml: { sm: "auto" } }}>
            <ShareButton title={issue.title} />
          </Box>
        </Box>

        <Typography sx={{ mt: 4, fontSize: { xs: 19, md: 24 }, lineHeight: 1.45, color: "text.primary" }}>{issue.summary}</Typography>

        {issue.sections.map((section) => (
          <Box component="section" key={section.heading}>
            <SectionTitle>{section.heading}</SectionTitle>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {section.paragraphs.map((paragraph) => (
                <Typography key={paragraph.slice(0, 40)} variant="body1" color="text.primary">{paragraph}</Typography>
              ))}
            </Box>
          </Box>
        ))}

        {issue.keyPoints?.length > 0 && (
          <>
            <SectionTitle>Key points</SectionTitle>
            <DashList items={issue.keyPoints} />
          </>
        )}

        {papers.length > 0 && (
          <>
            <SectionTitle>Related research</SectionTitle>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {papers.map((paper) => <RelatedPaper key={paper.id} paper={paper} />)}
            </Box>
          </>
        )}

        {issue.sources?.length > 0 && (
          <>
            <SectionTitle>Sources</SectionTitle>
            <Box component="ol" sx={{ pl: 2.5, m: 0, color: "text.grey", display: "flex", flexDirection: "column", gap: 0.75 }}>
              {issue.sources.map((source) => (
                <Typography component="li" variant="body2" key={source.href}>
                  <Box component="a" href={source.href} target="_blank" rel="noopener noreferrer" sx={{ color: "text.primary" }}>
                    {source.label}
                  </Box>
                  {source.note && `, ${source.note}`}
                </Typography>
              ))}
            </Box>
          </>
        )}

        <Box sx={{ mt: { xs: 6, md: 7 } }}>
          <NewsletterSignup variant="stacked" title="Get the next issue by email" />
        </Box>

        <Box component="nav" aria-label={`${newsletterName} issues`} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3, borderTop: 1, borderColor: "divider", pt: 3, mt: 6 }}>
          <Box>{older && <PagerLink href={`/newsletter/${older.id}`} label="← Previous issue" title={older.title} />}</Box>
          {newer ? (
            <PagerLink href={`/newsletter/${newer.id}`} label="Next issue →" title={newer.title} align="right" />
          ) : (
            <PagerLink href="/newsletter" label="All issues →" title={newsletterName} align="right" />
          )}
        </Box>
      </Box>
    </Box>
  );
}

export default IssueArticle;

"use client";

import Link from "next/link";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { SectionTitle, DashList, keepHyphenatedWords } from "@/components/general/ArticleParts";
import ShareButton from "@/components/general/ShareButton";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";
import { Block } from "@/components/newsletter/IssueBlocks";
import {
  formatPublishedDate,
  getAdjacentIssues,
  getPublication,
  getReadingMinutes,
} from "@/services/dataService";
import { ARTICLE_WIDTH, CARD_RADIUS, FONT_MONO, SECTION_PX, SECTION_PY, SOFT_GRADIENT, TILE_RADIUS } from "@/theme/tokens";

const smallCaptionSx = { display: "block", color: "text.grey", textTransform: "uppercase", letterSpacing: "0.08em" };
const eyebrowSx = { display: "block", color: "text.primary", opacity: 0.75, textTransform: "uppercase", letterSpacing: "0.08em" };

// "A", "A and B", "A, B and C"
const joinNames = (names) => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`);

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
  const papers = (issue.relatedPapers ?? []).map(getPublication).filter(Boolean);
  const { newer, older } = getAdjacentIssues(issue.id);

  return (
    <Box component="article" sx={{ px: SECTION_PX, py: SECTION_PY }}>
      <Box sx={{ maxWidth: ARTICLE_WIDTH, mx: "auto" }}>
        <Typography
          variant="caption"
          component={Link}
          href="/newsletter"
          sx={{ ...smallCaptionSx, width: "fit-content", color: "text.primary", fontWeight: 600, textDecoration: "none", "&:hover": { color: "text.secondary" } }}
        >
          ← All issues
        </Typography>

        {issue.authors?.length > 0 && (
          <Typography variant="body2" color="text.grey" sx={{ mt: 3 }}>
            By{" "}
            {/* Issues are written by our team, so the byline links to the team section. */}
            <Box
              component={Link}
              href="/about-us#team"
              sx={{ color: "text.primary", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline", textDecorationColor: (theme) => theme.palette.secondary.main, textUnderlineOffset: "3px" } }}
            >
              {joinNames(issue.authors)}
            </Box>
            {issue.checkedByAuthors && " · checked by the paper's authors"}
          </Typography>
        )}

        <Box sx={{ display: "flex", alignItems: "center", gap: 2, mt: issue.authors?.length > 0 ? 0.5 : 3 }}>
          <Typography variant="body2" color="text.grey">
            {formatPublishedDate(issue.date)} · {getReadingMinutes(issue)} min read
          </Typography>
          <Box sx={{ ml: "auto", flexShrink: 0 }}>
            <ShareButton title={issue.title} />
          </Box>
        </Box>

        <Typography sx={{ mt: 4, fontSize: { xs: 19, md: 24 }, lineHeight: 1.45, color: "text.primary" }}>{issue.summary}</Typography>

        {issue.keyPoints?.length > 0 && (
          <Box component="aside" aria-label="In short" sx={{ mt: 4, background: SOFT_GRADIENT, borderRadius: CARD_RADIUS, px: { xs: 2.5, md: 4 }, py: { xs: 2.5, md: 3.5 } }}>
            <Typography variant="caption" sx={{ ...eyebrowSx, mb: 2 }}>In short</Typography>
            <DashList items={issue.keyPoints} />
          </Box>
        )}

        {issue.sections.map((section, i) => (
          <Box component="section" key={section.heading ?? i} sx={{ ...(!section.heading && { mt: 4 }) }}>
            {section.heading && <SectionTitle>{section.heading}</SectionTitle>}
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {section.blocks.map((block, j) => <Block key={j} block={block} />)}
            </Box>
          </Box>
        ))}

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

        {(older || newer) && (
          <Box component="nav" aria-label={`${newsletterName} issues`} sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 3, borderTop: 1, borderColor: "divider", pt: 3, mt: 6 }}>
            <Box>{older && <PagerLink href={`/newsletter/${older.id}`} label="← Previous issue" title={older.title} />}</Box>
            <Box>{newer && <PagerLink href={`/newsletter/${newer.id}`} label="Next issue →" title={newer.title} align="right" />}</Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}

export default IssueArticle;

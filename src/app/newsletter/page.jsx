import { notFound } from "next/navigation";
import { Box } from "@mui/material";
import GradientHero from "@/components/general/GradientHero";
import CallSection from "@/components/general/CallSection";
import NewsletterSignup from "@/components/newsletter/NewsletterSignup";
import { FeaturedIssue, IssueCard, ListHeading } from "@/components/newsletter/IssueCards";
import ComingSoon from "@/components/newsletter/ComingSoon";
import { getNewsletter, getNewsletterIssues, hasNewsletter } from "@/services/dataService";
import { SECTION_PX } from "@/theme/tokens";

const newsletter = getNewsletter();

export const metadata = {
  title: newsletter.name,
  description: newsletter.description,
  openGraph: { title: `14Labs ${newsletter.name}`, description: newsletter.description, images: [`/media/${newsletter.heroImg}`] },
};

const sectionSx = { px: SECTION_PX, py: { xs: 4, md: 6 } };
const wrapSx = { maxWidth: 1296, mx: "auto" };

function NewsletterPage() {
  // Until the first issue is published, show the "coming soon" page.
  if (!hasNewsletter()) return <ComingSoon />;
  const issues = getNewsletterIssues();
  if (issues.length === 0) notFound();
  const [latest] = issues;

  return (
    <>
      <GradientHero
        caption={`Newsletter · ${newsletter.topic}`}
        title={newsletter.name}
        subtitle={newsletter.description}
        image={`/media/${newsletter.heroImg}`}
      />

      <Box component="section" aria-label="Subscribe" sx={sectionSx}>
        <Box sx={wrapSx}>
          <NewsletterSignup variant="panel" />
        </Box>
      </Box>

      <Box component="section" sx={{ ...sectionSx, pt: { xs: 2, md: 2 } }}>
        <Box sx={wrapSx}>
          <ListHeading label="Latest issue" />
          <FeaturedIssue issue={latest} />
        </Box>
      </Box>

      <Box component="section" sx={sectionSx}>
        <Box sx={wrapSx}>
          <ListHeading label="All issues" aside={`${issues.length} ${issues.length === 1 ? "issue" : "issues"}`} />
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }, gap: { xs: 5, md: "48px 32px" } }}>
            {issues.map((issue) => <IssueCard key={issue.id} issue={issue} />)}
          </Box>
        </Box>
      </Box>

      <CallSection contact={true} />
    </>
  );
}

export default NewsletterPage;

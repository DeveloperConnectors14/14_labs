import { notFound } from "next/navigation";
import GradientHero from "@/components/general/GradientHero";
import CallSection from "@/components/general/CallSection";
import IssueArticle from "@/components/newsletter/IssueArticle";
import { formatIssueNumber, getNewsletter, getNewsletterIssue, getNewsletterIssues, getResearchArea } from "@/services/dataService";

const newsletter = getNewsletter();

export const dynamicParams = false;

export function generateStaticParams() {
  return getNewsletterIssues().map((issue) => ({ issueId: issue.id }));
}

export async function generateMetadata({ params }) {
  const { issueId } = await params;
  const issue = getNewsletterIssue(issueId);
  if (!issue) return {};
  const description = issue.summary.length > 160 ? `${issue.summary.slice(0, 157)}…` : issue.summary;
  return {
    title: `${issue.title} · ${newsletter.name}`,
    description,
    openGraph: {
      type: "article",
      title: issue.title,
      description,
      publishedTime: issue.date,
      ...(issue.cover && { images: [`/media/${issue.cover.img}`] }),
    },
  };
}

async function IssuePage({ params }) {
  const { issueId } = await params;
  const issue = getNewsletterIssue(issueId);
  if (!issue) notFound();

  const caption = [newsletter.name, formatIssueNumber(issue), getResearchArea(issue.topic)?.title].filter(Boolean).join(" · ");

  return (
    <>
      <GradientHero
        caption={caption}
        title={issue.title}
        image={issue.cover && `/media/${issue.cover.img}`}
        imagePosition={issue.cover?.position}
        alignToArticle
      />
      <IssueArticle issue={issue} newsletterName={newsletter.name} />
      <CallSection contact={true} />
    </>
  );
}

export default IssuePage;

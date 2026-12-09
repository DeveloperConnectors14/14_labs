"use client";

import { notFound } from "next/navigation";
import { Box } from "@mui/material";
import CallSection from "@/components/general/CallSection";
import CaseHeader from "@/components/singleCase/CaseHeader";
import CaseArticle from "@/components/singleCase/CaseArticle";
import MoreCaseStudies from "@/components/singleCase/MoreCaseStudies";
import RealCostDetails from "@/components/singleCase/RealCostDetails";
import SingleCaseApproach from "@/components/singleCase/SingleCaseApproach";
import SingleCaseArchitechture from "@/components/singleCase/SingleCaseArchitechture";
import SingleCaseChallanges from "@/components/singleCase/SingleCaseChallanges";
import SingleCaseHero from "@/components/singleCase/SingleCaseHero";
import SingleCasePipeline from "@/components/singleCase/SingleCasePipeline";
import SingleCaseResults from "@/components/singleCase/SingleCaseResults";
import SingleKeyFeatures from "@/components/singleCase/SingleKeyFeatures";
import SingleTopFeatures from "@/components/singleCase/SingleTopFeatures";
import TechnologyStack from "@/components/singleCase/TechnologyStack";
import FindSiteWorkflow from "@/components/singleCase/FindSiteWorkflow";
import React from "react";
import { getCaseDetails } from "@/services/dataService";


const caseDetails = getCaseDetails();

function SingleCasePage({ params }) {
  const searchParams = React.use(params);
  const data = caseDetails.find(item => item.caseId === searchParams.caseId);
  if (!data) return notFound();

  if (data.layout === "workflow-template") {
    return (
      <>
        <FindSiteWorkflow data={data.template} />
        <Box
          sx={(theme) => ({
            backgroundColor: "color-mix(in srgb, var(--mui-palette-background-default) 96%, black)",
            ...theme.applyStyles("dark", { backgroundColor: theme.vars.palette.background.default }),
          })}
        >
          <MoreCaseStudies moreCases={data.more_cases} />
        </Box>
        <CallSection contact={true} />
      </>
    );
  }

  // Trial: the article layout from the research paper pages. The pipeline
  // diagram is kept as the one visual section.
  if (data.layout === "article") {
    return (
      <>
        <CaseHeader data={data} />
        <CaseArticle data={data} />
        {data.pipeline && <SingleCasePipeline casePipeline={data.pipeline} />}
        <MoreCaseStudies moreCases={data.more_cases} />
        <CallSection contact={true} />
      </>
    );
  }

  return (
    <>
      <SingleCaseHero heroData={data.hero} />
      <SingleCaseChallanges challanges={data.challenges} />
      {data.cost && <RealCostDetails costData={data.cost} />}
      <SingleCaseApproach approaches={data.approach} />
      <SingleCaseArchitechture architectureData={data.architecture_highlights} />
      <SingleCasePipeline casePipeline={data.pipeline} />
      <SingleKeyFeatures keyFeatures={data.key_features} />
      <TechnologyStack technologies={data.techStack} />
      <SingleTopFeatures topFeatures={data.top_features} />
      {data.results && <SingleCaseResults results={data.results} />}
      <CallSection contact={true} />
      <MoreCaseStudies moreCases={data.more_cases} />
    </>
  )
}

export default SingleCasePage;

import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import CaseStudies from "@/components/home/CaseStudies";
import CallSection from "@/components/general/CallSection";
import ResearchSection from "@/components/research/ResearchSection";
import ResearchAreas from "@/components/research/ResearchAreas";
import NewsletterSection from "@/components/home/NewsletterSection";

function Home() {
  return (
    <>
      <HeroSection />
      <ResearchSection />
      <ResearchAreas />
      <NewsletterSection />
      <ServicesSection />
      <CaseStudies />
      <CallSection contact={true} />
    </>
  );
}

export default Home;

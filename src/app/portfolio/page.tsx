import PortfolioHero from "@/components/sections/portfolio/PortfolioHero";
import ProjectsGrid from "@/components/sections/portfolio/ProjectsGrid";
import TrackRecord from "@/components/sections/portfolio/TrackRecord";
import PortfolioCTA from "@/components/sections/portfolio/PortfolioCTA";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <ProjectsGrid />
      <TrackRecord />
      <PortfolioCTA />
    </>
  );
}

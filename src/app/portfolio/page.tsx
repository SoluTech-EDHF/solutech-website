import type { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore SoluTech's recent projects and see how we've helped businesses transform their digital presence with cutting-edge technology solutions.",
};
import PortfolioHero from "@/components/sections/portfolio/PortfolioHero";
import ProjectsGrid from "@/components/sections/portfolio/ProjectsGrid";
import TrackRecord from "@/components/sections/portfolio/TrackRecord";
import PortfolioCTA from "@/components/sections/portfolio/PortfolioCTA";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <AnimateOnScroll><ProjectsGrid /></AnimateOnScroll>
      <AnimateOnScroll><TrackRecord /></AnimateOnScroll>
      <AnimateOnScroll><PortfolioCTA /></AnimateOnScroll>
    </>
  );
}

import type { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SoluTech's story, mission, leadership team and core values. Founded in 2025 to bridge the gap between technology and businesses in Nigeria and beyond.",
};
import AboutHero from "@/components/sections/about/AboutHero";
import OurStory from "@/components/sections/about/OurStory";
import MissionVision from "@/components/sections/about/MissionVision";
import CoreValues from "@/components/sections/about/CoreValues";
import Team from "@/components/sections/about/Team";
import WhyChooseUs from "@/components/sections/about/WhyChooseUs";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AnimateOnScroll><OurStory /></AnimateOnScroll>
      <AnimateOnScroll><MissionVision /></AnimateOnScroll>
      <AnimateOnScroll><CoreValues /></AnimateOnScroll>
      <AnimateOnScroll><Team /></AnimateOnScroll>
      <AnimateOnScroll><WhyChooseUs /></AnimateOnScroll>
    </>
  );
}

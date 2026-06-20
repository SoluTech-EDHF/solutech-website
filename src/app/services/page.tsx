import type { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive technology services including website development, skills training, UI/UX design and digital consulting tailored to accelerate your business growth.",
};
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import OurProcess from "@/components/sections/services/OurProcess";
import TrainingPrograms from "@/components/sections/services/TrainingPrograms";
import ServicesCTA from "@/components/sections/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <AnimateOnScroll><ServicesGrid /></AnimateOnScroll>
      <AnimateOnScroll><OurProcess /></AnimateOnScroll>
      <AnimateOnScroll><TrainingPrograms /></AnimateOnScroll>
      <AnimateOnScroll><ServicesCTA /></AnimateOnScroll>
    </>
  );
}

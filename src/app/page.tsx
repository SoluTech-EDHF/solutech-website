import AnimateOnScroll from "@/components/AnimateOnScroll";
import Hero from "@/components/sections/home/Hero";
import WhatWeOffer from "@/components/sections/home/WhatWeOffer";
import Stats from "@/components/sections/home/Stats";
import TechSolutions from "@/components/sections/home/TechSolutions";
import CTA from "@/components/sections/home/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AnimateOnScroll><WhatWeOffer /></AnimateOnScroll>
      <AnimateOnScroll><Stats /></AnimateOnScroll>
      <AnimateOnScroll><TechSolutions /></AnimateOnScroll>
      <AnimateOnScroll><CTA /></AnimateOnScroll>
    </>
  );
}

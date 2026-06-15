import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesGrid from "@/components/sections/services/ServicesGrid";
import OurProcess from "@/components/sections/services/OurProcess";
import TrainingPrograms from "@/components/sections/services/TrainingPrograms";
import ServicesCTA from "@/components/sections/services/ServicesCTA";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <OurProcess />
      <TrainingPrograms />
      <ServicesCTA />
    </>
  );
}

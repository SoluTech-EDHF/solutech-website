import type { Metadata } from "next";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SoluTech. Have a project in mind or want to learn more about our services? We'd love to hear from you. Located in Lagos, Nigeria.",
};
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactInfo from "@/components/sections/contact/ContactInfo";
import ContactForm from "@/components/sections/contact/ContactForm";
import FAQ from "@/components/sections/contact/FAQ";
import ContactCTA from "@/components/sections/contact/ContactCTA";

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <AnimateOnScroll><ContactInfo /></AnimateOnScroll>
      <AnimateOnScroll><ContactForm /></AnimateOnScroll>
      <AnimateOnScroll><FAQ /></AnimateOnScroll>
      <AnimateOnScroll><ContactCTA /></AnimateOnScroll>
    </>
  );
}

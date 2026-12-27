import type { Metadata } from "next";
import ConsultationForm from "@/components/sections/consultation/ConsultationForm";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule a 1-on-1 strategy consultation with SoluTech's digital experts. Discuss custom web development, UI/UX design, corporate training, or digital transformation for your business in Lagos, Nigeria.",
  keywords: [
    "tech consultation Lagos",
    "software development consultation Nigeria",
    "UI UX design consultation",
    "corporate IT training consultation",
    "business digital transformation",
    "SoluTech consultation",
  ],
  alternates: {
    canonical: "https://solutech-future.vercel.app/consultation",
  },
  openGraph: {
    title: "Book a Consultation | SoluTech",
    description:
      "Schedule a 1-on-1 strategy consultation with SoluTech. Discuss custom web development, UI/UX design, corporate training, or digital transformation.",
    url: "https://solutech-future.vercel.app/consultation",
    siteName: "SoluTech",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "SoluTech Consultation Booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Book a Consultation | SoluTech",
    description:
      "Schedule a 1-on-1 strategy consultation with SoluTech. Discuss web development, UI/UX design, corporate training, or digital transformation.",
    images: ["/images/hero-bg.jpg"],
  },
};

export default function ConsultationPage() {
  return <ConsultationForm />;
}

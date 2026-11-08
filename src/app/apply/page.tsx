import type { Metadata } from "next";
import ApplyForm from "@/components/sections/apply/ApplyForm";

export const metadata: Metadata = {
  title: "Apply for Tech Training Cohort",
  description:
    "Join SoluTech's hands-on tech training cohorts in Nigeria. Master in-demand skills in Frontend Web Development, Backend Development, or UI/UX Design with industry mentors.",
  keywords: [
    "tech training Nigeria",
    "coding cohort Lagos",
    "learn frontend development",
    "learn backend development",
    "UI/UX design training",
    "tech bootcamps Nigeria",
    "SoluTech cohort",
    "software engineering training",
  ],
  alternates: {
    canonical: "https://solutech-future.vercel.app/apply",
  },
  openGraph: {
    title: "Apply for Tech Training Cohort | SoluTech",
    description:
      "Join SoluTech's hands-on tech training cohorts in Nigeria. Master in-demand skills in Frontend Web Development, Backend Development, or UI/UX Design.",
    url: "https://solutech-future.vercel.app/apply",
    siteName: "SoluTech",
    type: "website",
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "SoluTech Tech Training Cohort",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apply for Tech Training Cohort | SoluTech",
    description:
      "Join SoluTech's hands-on tech training cohorts in Nigeria. Master in-demand skills in Frontend Web Development, Backend Development, or UI/UX Design.",
    images: ["/images/hero-bg.jpg"],
  },
};

export default function ApplyPage() {
  return <ApplyForm />;
}

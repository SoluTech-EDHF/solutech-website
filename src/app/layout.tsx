import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "SoluTech | Modern Technology Solutions",
    template: "%s | SoluTech",
  },
  description:
    "SoluTech delivers innovative technology solutions, world-class training programs and digital transformation services to help businesses and individuals thrive in the digital age.",
  keywords: [
    "technology solutions",
    "web development",
    "skills training",
    "UI/UX design",
    "digital consulting",
    "Lagos",
    "Nigeria",
    "software company",
  ],
  metadataBase: new URL("https://solutech-future.vercel.app"),
  icons: { icon: "/images/logo.svg" },
  openGraph: {
    type: "website",
    siteName: "SoluTech",
    title: "SoluTech | Modern Technology Solutions",
    description:
      "Innovative technology solutions, training programs and digital transformation services.",
    url: "https://solutech-future.vercel.app",
    images: [
      { url: "/images/hero-bg.jpg", width: 1200, height: 630, alt: "SoluTech" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SoluTech | Modern Technology Solutions",
    description:
      "Innovative technology solutions, training programs and digital transformation services.",
    images: ["/images/hero-bg.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

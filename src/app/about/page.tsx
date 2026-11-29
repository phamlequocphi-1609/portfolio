import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollProgress } from "@/components/scroll-progress";
import { AboutHero } from "./components";
import { AboutExperience } from "./components/about-experience";

export const metadata: Metadata = {
  title: "About | Pham Le Quoc Phi - Software Developer",
  description:
    "Explore Pham Le Quoc Phi's background, journey, professional work experience, education, and software engineering philosophy.",
  alternates: {
    canonical: "/about",
  },
  keywords: [
    "Pham Le Quoc Phi",
    "Software Developer",
    "About",
    "Background",
    "Tech Stack",
    "Experience",
    "Education",
  ],
};

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-main text-head overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <main className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 py-10 sm:py-16">
        <AboutHero />
        <AboutExperience />
      </main>
      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import TigerNavbar from "@/components/tiger/TigerNavbar";
import TigerHero from "@/components/tiger/TigerHero";
import TigerSpecies from "@/components/tiger/TigerSpecies";
import TigerSpecialFacts from "@/components/tiger/TigerSpecialFacts";
import TigerConservation from "@/components/tiger/TigerConservation";
import BlogSection from "@/components/BlogSection";
import TigerFooter from "@/components/tiger/TigerFooter";

export const metadata: Metadata = {
  title: "Tiger World – All Types of Tigers, Special Facts & Conservation",
  description:
    "Discover all 6 living tiger subspecies, rare white and golden tigers, unique stripe fingerprints, hunting adaptations, habitats, and conservation efforts.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tiger World – All Types of Tigers, Special Facts & Conservation",
    description:
      "Explore Bengal, Siberian, Sumatran, Malayan, Indochinese, and South China tigers plus what makes tigers special.",
    url: "https://tiger365online.com",
  },
};

const tigerFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many types of tigers are alive today?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There are 6 living tiger subspecies: Royal Bengal, Siberian (Amur), Sumatran, Malayan, Indochinese, and South China tigers, plus rare genetic coat variants like White and Golden Tabby tigers.",
      },
    },
    {
      "@type": "Question",
      name: "What makes a tiger's stripes special?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every tiger has a unique stripe pattern—just like human fingerprints—and the stripes are also pigmented on their skin beneath the fur.",
      },
    },
    {
      "@type": "Question",
      name: "Which tiger subspecies is the largest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Siberian (Amur) tiger is the largest living cat on Earth, with adult males capable of reaching over 300 kg.",
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="main-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tigerFaqJsonLd) }}
      />
      <TigerNavbar />
      <main>
        <TigerHero />
        <TigerSpecies />
        <TigerSpecialFacts />
        <TigerConservation />
        <BlogSection />
      </main>
      <TigerFooter />
    </div>
  );
}

/*
===============================================================================
PREVIOUS SITE CODE (COMMENTED OUT FOR FUTURE USE - DO NOT DELETE)
===============================================================================
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import RegistrationSteps from "@/components/RegistrationSteps";
import ImageBanner from "@/components/ImageBanner";
import InfoSection from "@/components/InfoSection";
import Features from "@/components/Features";
import GameLobbies from "@/components/GameLobbies";
import WithdrawalProcess from "@/components/WithdrawalProcess";
import Bonuses from "@/components/Bonuses";
import ComparisonTable from "@/components/ComparisonTable";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import ResponsibleGaming from "@/components/ResponsibleGaming";
import Footer from "@/components/Footer";
import SportsSidebar from "@/components/SportsSidebar";
import LiveExchangeSimulator from "@/components/LiveExchangeSimulator";
import ExchangeCategories from "@/components/ExchangeCategories";
import BlogSection from "@/components/BlogSection";
import { SITE_CONFIG } from "@/config/constants";

export const metadata: Metadata = {
  title: `Tiger365 Pro ID – Ultimate Guide to Online Betting | ${SITE_CONFIG.brand.name}`,
  description: SITE_CONFIG.description,
  alternates: { canonical: '/' },
};

export default function OldHome() { ... }
===============================================================================
*/

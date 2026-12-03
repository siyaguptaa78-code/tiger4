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
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `Tiger365 Pro ID – Ultimate Guide to Online Betting | ${SITE_CONFIG.brand.name}`,
    description: SITE_CONFIG.description,
    url: "https://tiger365online.com",
  },
  twitter: {
    card: 'summary_large_image',
    title: `Tiger365 Pro ID – Ultimate Guide to Online Betting | ${SITE_CONFIG.brand.name}`,
    description: SITE_CONFIG.description,
  },
};

const SECTION_COMPONENTS: Record<string, React.ComponentType> = {
  hero: HeroSection,
  registration: RegistrationSteps,
  features: Features,
  info: InfoSection,
  sports: GameLobbies,
  withdrawal: WithdrawalProcess,
  bonuses: Bonuses,
  comparison: ComparisonTable,
  faq: FAQSection,
  testimonials: Testimonials,
  responsible: ResponsibleGaming,
  live_exchange: LiveExchangeSimulator,
  exchange_categories: ExchangeCategories,
  blog: BlogSection,
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: `What is ${SITE_CONFIG.brand.name}?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: `${SITE_CONFIG.brand.name} is India's leading online betting exchange platform, offering direct access to Tiger365 ID accounts. It provides players with instant ID setup on WhatsApp, live sportsbooks, casino lobbies, and fast withdrawals.`,
      },
    },
    {
      "@type": "Question",
      name: "How do I get a Tiger365 ID?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Click any Get ID or WhatsApp button on our page, enter your nickname, and receive your login credentials via WhatsApp in under 60 seconds. No paperwork or verification files are required for registration.",
      },
    },
    {
      "@type": "Question",
      name: "What is the minimum deposit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The minimum deposit is ₹100 – the lowest starting amount in the Indian online betting market.",
      },
    },
    {
      "@type": "Question",
      name: "How fast are withdrawals?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UPI payouts process in less than 15-30 minutes. Direct bank transfers complete in 1 to 2 hours. Crypto withdrawals take 5 to 15 minutes. Support is available 24/7.",
      },
    },
    {
      "@type": "Question",
      name: "Can I access it on mobile?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Tiger365 is fully optimized for mobile devices. It works directly on any mobile browser (Chrome, Safari, Firefox) without needing any APK or app downloads.",
      },
    },
    {
      "@type": "Question",
      name: "What age is required to use this platform?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You must be 18 years or older. Age verification is mandatory during the WhatsApp onboarding process.",
      },
    },
    {
      "@type": "Question",
      name: "How do I get an Online Cricket ID or Online Betting ID?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can get an official Tiger 365 ID Online (also used as an Online Cricket ID and Online Betting ID) in under 60 seconds by clicking any WhatsApp Get ID button on Tiger365 Online.",
      },
    },
    {
      "@type": "Question",
      name: "How does Tiger 365 ID Online compare to Reddy Book ID or Mahadev Book ID?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Tiger365 Online provides direct WhatsApp onboarding with a ₹100 minimum deposit, 15–30 minute UPI withdrawals, 24/7 support, and browser-based access without needing any APK download.",
      },
    },
  ],
};

export default function Home() {
  return (
    <div className="main-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />

      <SportsSidebar />
      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          {/* Moving Marquee live ticker */}
          <div className="live-ticker-banner">
            <div className="ticker-text">
              🔥 WELCOME TO GAMING UNIVERSE, PLAY HERE ALL YOUR FAVORITE SPORTS BACK & LAY EXCHANGE MARKETS AND INTERNATIONAL CASINO GAMES (247), THANK YOU. GET YOUR INSTANT WHATSAPP ID NOW! 🔥
            </div>
          </div>

          {SITE_CONFIG.layout.sectionOrder.map((sectionId) => {
            // Handle image banners dynamically from constants
            if (sectionId === "banner1") {
              const banner = SITE_CONFIG.images.banners.banner1;
              return (
                <ImageBanner
                  key={sectionId}
                  src={banner.src}
                  alt={banner.alt}
                  width={banner.width}
                  height={banner.height}
                />
              );
            }
            if (sectionId === "banner2") {
              const banner = SITE_CONFIG.images.banners.banner2;
              return (
                <ImageBanner
                  key={sectionId}
                  src={banner.src}
                  alt={banner.alt}
                  width={banner.width}
                  height={banner.height}
                />
              );
            }
            if (sectionId === "banner3") {
              const banner = SITE_CONFIG.images.banners.banner3;
              return (
                <ImageBanner
                  key={sectionId}
                  src={banner.src}
                  alt={banner.alt}
                  width={banner.width}
                  height={banner.height}
                />
              );
            }

            // Render dynamic sections from the map
            const Component = SECTION_COMPONENTS[sectionId];
            if (!Component) return null;

            return <Component key={sectionId} />;
          })}

          <Footer />
        </div>
      </div>
    </div>
  );
}

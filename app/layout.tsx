import type { Metadata, Viewport } from "next";
import { Raleway, Fjalla_One } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/constants";
// PREVIOUS: import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const fjallaOne = Fjalla_One({ weight: "400", subsets: ["latin"], variable: "--font-fjalla" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tiger365online.com"),
  verification: {
    google: "Z0_sy-MwgzhEg2dbTltgSG1LZ5lQgaLH2iQZ6NIAH6I",
  },
  title: {
    default: "Tiger World – All Types of Tigers, Special Facts & Conservation",
    template: "%s | Tiger World",
  },
  description:
    "Explore all living tiger subspecies (Bengal, Siberian, Sumatran, Malayan, Indochinese, South China), rare white & golden tigers, and what makes tigers special.",
  keywords: [
    "Tiger",
    "Types of Tigers",
    "Bengal Tiger",
    "Siberian Tiger",
    "Sumatran Tiger",
    "Malayan Tiger",
    "Indochinese Tiger",
    "South China Tiger",
    "White Tiger",
    "Tiger Facts",
    "Tiger Conservation",
    "Panthera tigris",
  ],
  applicationName: "Tiger World",
  authors: [{ name: "Tiger World", url: "https://tiger365online.com" }],
  creator: "Tiger World",
  publisher: "Tiger World",
  category: "Wildlife & Nature",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Tiger World – All Types of Tigers, Special Facts & Conservation",
    description:
      "Learn about every tiger subspecies, unique stripe fingerprints, habitats, and global tiger conservation.",
    url: "https://tiger365online.com",
    siteName: "Tiger World",
    images: [
      {
        url: "/hero_bg.png",
        width: 1200,
        height: 630,
        alt: "Tiger World Wildlife Guide",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiger World – All Types of Tigers & Special Facts",
    description:
      "Explore all living tiger subspecies, rare genetic variants, and conservation.",
    images: ["/hero_bg.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32 48x48" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Tiger World",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tiger World",
  url: "https://tiger365online.com",
  logo: "https://tiger365online.com/logo.png",
  description:
    "Educational wildlife portal covering all living tiger subspecies, anatomy, habitats, and conservation.",
  knowsAbout: [
    "Bengal Tiger",
    "Siberian Tiger",
    "Sumatran Tiger",
    "Malayan Tiger",
    "Indochinese Tiger",
    "South China Tiger",
    "White Tiger",
    "Tiger Conservation",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tiger World",
  url: "https://tiger365online.com",
  inLanguage: "en-IN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${fjallaOne.variable}`}
        style={{
          "--primary": SITE_CONFIG.theme.primary,
          "--primary-hover": SITE_CONFIG.theme.primaryHover,
          "--primary-rgb": SITE_CONFIG.theme.primaryRgb,
          "--background": SITE_CONFIG.theme.background,
          "--secondary": SITE_CONFIG.theme.secondary,
          "--foreground": SITE_CONFIG.theme.foreground,
          "--text-primary": SITE_CONFIG.theme.textPrimary,
          "--text-secondary": SITE_CONFIG.theme.textSecondary,
          "--text-muted": SITE_CONFIG.theme.textMuted,
          "--border": SITE_CONFIG.theme.border,
        } as React.CSSProperties}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
        {/* PREVIOUS: <FloatingWhatsApp /> */}
      </body>
    </html>
  );
}

/*
===============================================================================
PREVIOUS METADATA & JSON-LD (COMMENTED OUT FOR FUTURE USE - DO NOT DELETE)
===============================================================================
export const oldMetadata: Metadata = {
  title: {
    default: `Tiger365 Online – Official Tiger 365 Pro ID & Exchange Guide | ${SITE_CONFIG.brand.name}`,
    template: `%s | Tiger365 Online`,
  },
  description: SITE_CONFIG.description,
  keywords: ["Tiger", "Tiger365", "Online cricket id", "Online betting id", ...],
};
===============================================================================
*/

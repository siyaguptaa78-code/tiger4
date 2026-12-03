import type { Metadata, Viewport } from "next";
import { Raleway, Fjalla_One } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/config/constants";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const fjallaOne = Fjalla_One({ weight: "400", subsets: ["latin"], variable: "--font-fjalla" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tiger365online.com'),
  verification: {
    google: "Z0_sy-MwgzhEg2dbTltgSG1LZ5lQgaLH2iQZ6NIAH6I",
  },
  title: {
    default: `Tiger365 Online – Official Tiger 365 Pro ID & Exchange Guide | ${SITE_CONFIG.brand.name}`,
    template: `%s | Tiger365 Online`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Tiger",
    "Tiger365",
    "Tiger 365",
    "TigerOnline",
    "Tiger Online",
    "Tiger 365 Online",
    "Tiger365Online",
    "Tiger365 Pro",
    "Tiger 365 Pro",
    "Tiger365 Pro ID",
    "Tiger365 Exchange",
    "Tiger Exchange",
    "Tiger365 ID",
    "Tiger 365 ID",
    "Tiger Online ID",
    "Tiger365 Login",
    "Tiger Online Login",
    "Genuine Betting IDs",
    "Tiger365 Pro ID registration",
    "Online Betting India",
    "Cricket Betting ID",
    "WhatsApp Betting ID",
    "Online cricket id",
    "Online betting id",
    "Online id beting",
    "Cricket id online bet",
    "Tiger 365 id online",
    "Online Mahadev book ID",
    "Online Mahadve book ID",
    "Online Reddyanna book id",
    "Online Reddyanna book ide",
    "Reddy book id official",
    "Reddy Anna Book ID",
    "Mahadev Book ID",
  ],
  applicationName: 'Tiger365 Online',
  authors: [{ name: 'Tiger365 Online', url: 'https://tiger365online.com' }],
  creator: 'Tiger365 Online',
  publisher: 'Tiger365 Online',
  category: 'Sports & Gaming',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `Tiger365 Online – Official Tiger 365 Pro ID & Exchange Guide`,
    description: SITE_CONFIG.description,
    url: "https://tiger365online.com",
    siteName: "Tiger365 Online",
    images: [
      {
        url: "/banners/banner1.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.brand.name} Official`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: 'summary_large_image',
    title: `Tiger365 Online – Official Tiger 365 Pro ID & Exchange Guide | ${SITE_CONFIG.brand.name}`,
    description: SITE_CONFIG.description,
    images: ["/banners/banner1.png"],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32 48x48' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Tiger365 Online',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Tiger365 Online",
  alternateName: [
    "Tiger",
    "Tiger365",
    "Tiger 365",
    "TigerOnline",
    "Tiger Online",
    "Tiger 365 Online",
    "Tiger365Online",
    "Tiger365 Pro",
    "Tiger365 Pro ID",
    "Tiger365 Exchange",
    "Tiger Exchange",
  ],
  url: "https://tiger365online.com",
  logo: "https://tiger365online.com/logo.png",
  description: SITE_CONFIG.description,
  knowsAbout: [
    "Online Cricket ID",
    "Online Betting ID",
    "Tiger 365 ID Online",
    "Cricket ID Online Bet",
    "Reddy Anna Book ID",
    "Reddy Book ID Official",
    "Mahadev Book ID",
    "Live Sports Exchange",
  ],
  sameAs: [SITE_CONFIG.whatsappLink],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: `+${SITE_CONFIG.whatsappNumber}`,
    contactType: "customer support",
    availableLanguage: ["English", "Hindi"],
    areaServed: "IN",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Tiger365 Online",
  alternateName: [
    "Tiger",
    "Tiger365",
    "Tiger 365",
    "TigerOnline",
    "Tiger Online",
    "Tiger 365 Online",
    "Tiger365Online",
    "Tiger365 Pro",
  ],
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
          '--primary': SITE_CONFIG.theme.primary,
          '--primary-hover': SITE_CONFIG.theme.primaryHover,
          '--primary-rgb': SITE_CONFIG.theme.primaryRgb,
          '--background': SITE_CONFIG.theme.background,
          '--secondary': SITE_CONFIG.theme.secondary,
          '--foreground': SITE_CONFIG.theme.foreground,
          '--text-primary': SITE_CONFIG.theme.textPrimary,
          '--text-secondary': SITE_CONFIG.theme.textSecondary,
          '--text-muted': SITE_CONFIG.theme.textMuted,
          '--border': SITE_CONFIG.theme.border,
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
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

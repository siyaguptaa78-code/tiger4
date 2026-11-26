import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";
import { blogs } from "@/data/blogs";

export const metadata: Metadata = {
  title: "Tiger365 Online Blog – Guides, Cricket Schedules & Betting Exchange Tips",
  description:
    "Explore all official Tiger365 Online guides, Tiger 365 ID tutorials, cricket tournament schedules, login security checklists, and sports exchange updates.",
  keywords: [
    "Tiger365 Online Blog",
    "Tiger365 Guide",
    "Tiger 365 Online",
    "TigerOnline",
    "Tiger Online",
    "Tiger365 Pro ID Guide",
    "Tiger365 Cricket",
    "Nepal Premier League 2026",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Tiger365 Online Blog – Guides, Cricket Schedules & Exchange Tips",
    description:
      "Read complete guides on Tiger365 Online, Tiger 365 ID, cricket tournaments, login security, and fast withdrawals.",
    url: "https://tiger365online.com/blog",
    type: "website",
  },
};

export default function BlogIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tiger365 Online Blog & Guides",
    url: "https://tiger365online.com/blog",
    description:
      "Complete directory of guides, cricket tournament previews, and platform tutorials on Tiger365 Online.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: blogs.map((blog, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `https://tiger365online.com/blog/${blog.slug}`,
        name: blog.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://tiger365online.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://tiger365online.com/blog",
      },
    ],
  };

  return (
    <div className="main-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main style={{ paddingTop: "2rem" }}>
        <div className="container" style={{ textAlign: "center", padding: "2rem 1rem 0" }}>
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: "0.75rem" }}>
            Tiger365 Online Guides &amp; Sports Updates
          </h1>
          <p style={{ color: "var(--text-secondary)", maxWidth: "700px", margin: "0 auto" }}>
            Official tutorials, Tiger 365 ID guides, cricket tournament schedules, and security tips.
          </p>
        </div>
        <BlogSection />
      </main>
      <Footer />
    </div>
  );
}

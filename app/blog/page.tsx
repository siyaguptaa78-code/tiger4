import type { Metadata } from "next";
import TigerNavbar from "@/components/tiger/TigerNavbar";
import BlogSection from "@/components/BlogSection";
import TigerFooter from "@/components/tiger/TigerFooter";
import { blogs } from "@/data/blogs";
// PREVIOUS: import Navbar from "@/components/Navbar"; import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Tiger World Articles – Tiger Types, Facts & Conservation",
  description:
    "Read in-depth wildlife guides on all 6 living tiger subspecies, rare white & golden tigers, hunting adaptations, and conservation.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tiger World Articles",
    url: "https://tiger365online.com/blog",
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

  return (
    <div className="main-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <TigerNavbar />
      <main style={{ paddingTop: "5rem" }}>
        <div className="container" style={{ textAlign: "center", padding: "2rem 1rem 0" }}>
          <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: "0.75rem" }}>
            Tiger World Articles &amp; Wildlife Guides
          </h1>
          <p style={{ color: "var(--text-secondary)", maxWidth: "700px", margin: "0 auto" }}>
            Explore all tiger subspecies, biology, special adaptations, and conservation stories.
          </p>
        </div>
        <BlogSection />
      </main>
      <TigerFooter />
    </div>
  );
}

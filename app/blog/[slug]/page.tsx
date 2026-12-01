import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogs } from "@/data/blogs";
import TigerNavbar from "@/components/tiger/TigerNavbar";
import TigerFooter from "@/components/tiger/TigerFooter";
// PREVIOUS: import Navbar from "@/components/Navbar"; import Footer from "@/components/Footer";
import styles from "./page.module.css";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return {};
  }

  return {
    title: `${blog.title}`,
    description: blog.excerpt,
    keywords: [
      blog.title,
      "Tiger365 Online",
      "Tiger 365",
      "TigerOnline",
      "Tiger Online",
      "Tiger365 Pro ID",
      "Tiger365 Exchange",
    ],
    alternates: {
      canonical: `/blog/${blog.slug}`,
    },
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      url: `https://tiger365online.com/blog/${blog.slug}`,
      images: [
        {
          url: blog.image.startsWith("http") ? blog.image : `https://tiger365online.com${blog.image}`,
          alt: blog.title,
        },
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image.startsWith("http") ? blog.image : `https://tiger365online.com${blog.image}`],
    },
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    notFound();
  }

  const isoDate = new Date(blog.date).toISOString().split("T")[0];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image.startsWith("http") ? blog.image : `https://tiger365online.com${blog.image}`,
    author: {
      "@type": "Organization",
      name: "Tiger365 Online Editorial Team",
      url: "https://tiger365online.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Tiger365 Online",
      logo: {
        "@type": "ImageObject",
        url: "https://tiger365online.com/logo.png",
      },
    },
    datePublished: isoDate,
    dateModified: isoDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://tiger365online.com/blog/${blog.slug}`,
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
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: `https://tiger365online.com/blog/${blog.slug}`,
      },
    ],
  };

  return (
    <div className={styles.blogPageWrapper}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <TigerNavbar />

      <div className={styles.blogLayoutBody}>
        {/* Blog Sidebar */}
        <aside className={styles.blogSidebar}>
          <div className={styles.sidebarHeader}>Recent Blogs</div>
          <ul className={styles.sidebarList}>
            {blogs.map((b) => (
              <li key={b.id} className={styles.sidebarItem}>
                <Link
                  href={`/blog/${b.slug}`}
                  className={`${styles.sidebarLink} ${
                    b.slug === slug ? styles.active : ""
                  }`}
                >
                  {b.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content Area */}
        <main className={styles.blogContentArea}>
          <div className={styles.articleContainer}>
            <div className={styles.articleImageWrapper}>
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                priority
                sizes="(max-width: 900px) 100vw, 900px"
                className={styles.articleImage}
              />
            </div>
            
            <h1 className={styles.articleTitle}>{blog.title}</h1>
            <div className={styles.articleMeta}>
              <span>Published on {blog.date}</span>
            </div>

            <div
              className={styles.articleBody}
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>
          
          <TigerFooter />
        </main>
      </div>
    </div>
  );
}

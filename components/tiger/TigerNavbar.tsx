"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./TigerNavbar.module.css";

export default function TigerNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`container ${styles.navContainer}`}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon} aria-hidden="true">🐅</span>
            <div className={styles.logoText}>
              <span className={styles.brandMain}>TIGER</span>
              <span className={styles.brandAccent}>WORLD</span>
            </div>
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary Navigation">
            <Link href="/#home">Home</Link>
            <Link href="/#species">All Tiger Types</Link>
            <Link href="/#special">What&apos;s Special</Link>
            <Link href="/#conservation">Conservation</Link>
            <Link href="/blog">Articles</Link>
          </nav>

          <div className={styles.actions}>
            <Link href="/#species" className={styles.ctaBtn}>
              Explore Species
            </Link>
            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open Menu"
              aria-expanded={drawerOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className={styles.drawerRoot} role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div className={styles.backdrop} onClick={() => setDrawerOpen(false)} />
          <aside className={styles.drawer}>
            <div className={styles.drawerHeader}>
              <span className={styles.drawerTitle}>TIGER WORLD</span>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close Menu"
              >
                ×
              </button>
            </div>
            <nav className={styles.drawerLinks}>
              <Link href="/#home" onClick={() => setDrawerOpen(false)}>Home</Link>
              <Link href="/#species" onClick={() => setDrawerOpen(false)}>All Tiger Types</Link>
              <Link href="/#special" onClick={() => setDrawerOpen(false)}>What&apos;s Special</Link>
              <Link href="/#conservation" onClick={() => setDrawerOpen(false)}>Conservation</Link>
              <Link href="/blog" onClick={() => setDrawerOpen(false)}>Articles</Link>
            </nav>
          </aside>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className={styles.bottomNav} aria-label="Mobile Bottom Navigation">
        <Link href="/#home" className={styles.bottomItem}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10.5L12 3l9 7.5" />
            <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
          </svg>
          <span>Home</span>
        </Link>
        <Link href="/#species" className={styles.bottomItem}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span>Types</span>
        </Link>
        <Link href="/#special" className={`${styles.bottomItem} ${styles.bottomHighlight}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>Special</span>
        </Link>
        <Link href="/#conservation" className={styles.bottomItem}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          </svg>
          <span>Save</span>
        </Link>
        <Link href="/blog" className={styles.bottomItem}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
            <path d="M18 14h-8" />
            <path d="M15 18h-5" />
            <path d="M10 6h8v4h-8V6Z" />
          </svg>
          <span>Articles</span>
        </Link>
      </nav>
    </>
  );
}

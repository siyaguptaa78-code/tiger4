import Link from "next/link";
import Image from "next/image";
import styles from "./TigerHero.module.css";

export default function TigerHero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bgOverlay} />
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.heroContent}>
          <span className={styles.badge}>Panthera tigris · Wildlife Encyclopedia</span>
          <h1 className={styles.title}>
            Discover the World of <span className={styles.accent}>Tigers</span>
          </h1>
          <p className={styles.subtitle}>
            Explore every living tiger subspecies, their unique stripe fingerprints, extraordinary hunting adaptations, natural habitats, and global conservation efforts.
          </p>

          <div className={styles.ctaGroup}>
            <Link href="/#species" className="btn-primary">
              Explore All Tiger Types
            </Link>
            <Link href="/#special" className="btn-outline">
              What Makes Tigers Special
            </Link>
          </div>

          <div className={styles.stats}>
            <div className={styles.statCard}>
              <strong>6</strong>
              <span>Living Subspecies</span>
            </div>
            <div className={styles.statCard}>
              <strong>~5,574</strong>
              <span>Wild Tigers Worldwide</span>
            </div>
            <div className={styles.statCard}>
              <strong>65 km/h</strong>
              <span>Top Sprint Speed</span>
            </div>
            <div className={styles.statCard}>
              <strong>300+ kg</strong>
              <span>Max Siberian Weight</span>
            </div>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.imageFrame}>
            <Image
              src="/hero_bg.png"
              alt="Royal Tiger in its natural habitat"
              width={900}
              height={550}
              priority
              className={styles.heroImg}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

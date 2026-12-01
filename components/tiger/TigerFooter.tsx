import Link from "next/link";
import styles from "./TigerFooter.module.css";

export default function TigerFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h3 className={styles.brand}>TIGER WORLD</h3>
          <p className={styles.desc}>
            An educational wildlife portal dedicated to all living tiger subspecies, rare genetic variants, anatomy, and global tiger conservation.
          </p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link href="/#home">Home</Link></li>
            <li><Link href="/#species">All Tiger Types</Link></li>
            <li><Link href="/#special">What&apos;s Special</Link></li>
            <li><Link href="/#conservation">Conservation</Link></li>
            <li><Link href="/blog">Articles</Link></li>
          </ul>
        </div>

        <div>
          <h4>Subspecies</h4>
          <ul>
            <li><Link href="/#species">Royal Bengal Tiger</Link></li>
            <li><Link href="/#species">Siberian (Amur) Tiger</Link></li>
            <li><Link href="/#species">Sumatran Tiger</Link></li>
            <li><Link href="/#species">Malayan &amp; Indochinese</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 Tiger World (tiger365online.com) · Wildlife &amp; Conservation Information Portal</p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import styles from "./TigerConservation.module.css";

const PILLARS = [
  {
    title: "Habitat Corridors",
    text: "Protecting connected forest corridors allows tigers to roam safely, find mates, and maintain healthy genetic diversity.",
  },
  {
    title: "Anti-Poaching Patrols",
    text: "AI camera traps, ranger patrols, and strict wildlife laws have helped India's tiger population double over the last 15 years.",
  },
  {
    title: "Human-Wildlife Coexistence",
    text: "Community-led conservation programs support local villages with livestock protection and sustainable eco-tourism.",
  },
];

export default function TigerConservation() {
  return (
    <section id="conservation" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.box}>
          <div className={styles.left}>
            <span className={styles.tag}>Global Conservation</span>
            <h2 className="section-title">
              Protecting the <span>Wild Tiger</span>
            </h2>
            <p className={styles.lead}>
              A century ago, over 100,000 tigers roamed Asia. Habitat loss and poaching reduced wild numbers to ~3,200 by 2010—but dedicated conservation has sparked a hopeful recovery to over 5,500 tigers today.
            </p>
            <Link href="/blog" className="btn-primary">
              Read Tiger Articles
            </Link>
          </div>

          <div className={styles.right}>
            {PILLARS.map((p) => (
              <div key={p.title} className={styles.pillar}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

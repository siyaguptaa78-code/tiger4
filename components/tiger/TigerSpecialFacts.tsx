import styles from "./TigerSpecialFacts.module.css";

const SPECIAL_TRAITS = [
  {
    title: "Unique Stripe Fingerprints",
    metric: "100+ Stripes",
    detail:
      "No two tigers have the exact same stripe pattern. Even if a tiger's fur were shaved, the dark stripes remain visible directly on its skin.",
  },
  {
    title: "6× Better Night Vision",
    metric: "Tapetum Lucidum",
    detail:
      "Tigers have a reflective layer behind the retina and more rod cells than humans, giving them razor-sharp vision in near-total darkness.",
  },
  {
    title: "Master Swimmers",
    metric: "Up to 29 km",
    detail:
      "Unlike most cats, tigers love water. They cool off in rivers during hot afternoons and can swim several kilometers across lakes and estuaries.",
  },
  {
    title: "Infrasound Roar",
    metric: "3 km Range",
    detail:
      "A tiger's roar includes low-frequency infrasound below human hearing that can paralyze prey momentarily and carry over 3 kilometers.",
  },
  {
    title: "10-Meter Power Leap",
    metric: "1,050 PSI Bite",
    detail:
      "Powerful hind legs allow tigers to leap up to 10 meters in a single bound, while retractable 10 cm claws and massive canines secure large prey.",
  },
  {
    title: "Antiseptic Saliva & Whiskers",
    metric: "Sensory Radar",
    detail:
      "Their long facial whiskers detect subtle air vibrations in dense tall grass, and grooming keeps their coat clean and wounds protected.",
  },
];

export default function TigerSpecialFacts() {
  return (
    <section id="special" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-title text-center">
            What Makes Tigers <span>Special</span>
          </h2>
          <p className={styles.subtitle}>
            As the largest wild cats on Earth, tigers combine unmatched stealth, aquatic agility, and sensory precision.
          </p>
        </div>

        <div className={styles.grid}>
          {SPECIAL_TRAITS.map((item) => (
            <article key={item.title} className={styles.card}>
              <span className={styles.metric}>{item.metric}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

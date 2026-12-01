"use client";
import { useState } from "react";
import styles from "./TigerSpecies.module.css";

interface TigerType {
  id: string;
  name: string;
  scientific: string;
  category: "subspecies" | "variant";
  status: string;
  region: string;
  weight: string;
  population: string;
  highlight: string;
  description: string;
}

const TIGER_TYPES: TigerType[] = [
  {
    id: "bengal",
    name: "Royal Bengal Tiger",
    scientific: "Panthera tigris tigris",
    category: "subspecies",
    status: "Endangered",
    region: "India, Nepal, Bhutan, Bangladesh",
    weight: "180 – 260 kg",
    population: "~3,680+ in wild",
    highlight: "Most numerous wild tiger",
    description:
      "The national animal of India and Bangladesh. Known for its rich orange coat with bold dark stripes, powerful build, and mastery of mangrove swamps like the Sundarbans.",
  },
  {
    id: "siberian",
    name: "Siberian (Amur) Tiger",
    scientific: "Panthera tigris altaica",
    category: "subspecies",
    status: "Endangered",
    region: "Russian Far East & Northeast China",
    weight: "200 – 300+ kg",
    population: "~500 – 600 in wild",
    highlight: "Largest cat on Earth",
    description:
      "Adapted to freezing taiga winters with a thick, pale-golden winter coat, extra body fat, and fur-lined paws that act like snowshoes.",
  },
  {
    id: "sumatran",
    name: "Sumatran Tiger",
    scientific: "Panthera tigris sumatrae",
    category: "subspecies",
    status: "Critically Endangered",
    region: "Sumatra Island, Indonesia",
    weight: "85 – 140 kg",
    population: "< 400 in wild",
    highlight: "Smallest living tiger & webbed paws",
    description:
      "The smallest surviving tiger subspecies, with closely spaced dark stripes for dense rainforest camouflage and partially webbed toes for strong swimming.",
  },
  {
    id: "malayan",
    name: "Malayan Tiger",
    scientific: "Panthera tigris jacksoni",
    category: "subspecies",
    status: "Critically Endangered",
    region: "Peninsular Malaysia",
    weight: "100 – 140 kg",
    population: "~150 in wild",
    highlight: "National symbol of Malaysia",
    description:
      "Recognized as a distinct subspecies in 2004, it inhabits tropical rainforests and relies on sambar deer, barking deer, and wild boar.",
  },
  {
    id: "indochinese",
    name: "Indochinese Tiger",
    scientific: "Panthera tigris corbetti",
    category: "subspecies",
    status: "Endangered",
    region: "Thailand, Myanmar, Laos, Cambodia",
    weight: "130 – 195 kg",
    population: "~220 in wild",
    highlight: "Elusive mountain-forest hunter",
    description:
      "Darker orange with narrower, more frequent stripes. Thrives in remote hilly forests and rugged borderlands across mainland Southeast Asia.",
  },
  {
    id: "south-china",
    name: "South China Tiger",
    scientific: "Panthera tigris amoyensis",
    category: "subspecies",
    status: "Critically Endangered",
    region: "Southern China (Captive/Conservation)",
    weight: "130 – 175 kg",
    population: "Functionally extinct in wild",
    highlight: "Evolutionary ancestor of modern tigers",
    description:
      "Historically native to southern China with shorter, broader stripes. Today survives in managed conservation breeding reserves.",
  },
  {
    id: "white-tiger",
    name: "White Tiger (Bengal Morph)",
    scientific: "Recessive SLC45A2 gene variant",
    category: "variant",
    status: "Genetic Color Morph",
    region: "Rare genetic trait in Bengal lineage",
    weight: "180 – 250 kg",
    population: "Found primarily in sanctuaries",
    highlight: "Ice-blue eyes & chalk-white fur",
    description:
      "Not a separate species—a rare recessive gene in Bengal tigers suppresses orange pigment, creating white fur with dark chocolate stripes and blue eyes.",
  },
  {
    id: "golden-tiger",
    name: "Golden Tabby Tiger",
    scientific: "Wide-band recessive gene variant",
    category: "variant",
    status: "Rare Color Morph",
    region: "Recorded in Assam, India & reserves",
    weight: "180 – 250 kg",
    population: "Extremely rare",
    highlight: "Blonde-gold coat with amber stripes",
    description:
      "Also called the Strawberry Tiger, this rare coat variation produces pale golden fur with reddish-brown stripes and extra-soft texture.",
  },
];

export default function TigerSpecies() {
  const [filter, setFilter] = useState<"all" | "subspecies" | "variant" | "critical">("all");

  const filtered = TIGER_TYPES.filter((t) => {
    if (filter === "subspecies") return t.category === "subspecies";
    if (filter === "variant") return t.category === "variant";
    if (filter === "critical") return t.status === "Critically Endangered";
    return true;
  });

  return (
    <section id="species" className={`section-padding ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-title text-center">
            All Types of <span>Tigers</span>
          </h2>
          <p className={styles.subtitle}>
            From the giant Siberian tiger of snowy forests to the nimble Sumatran tiger of tropical islands—explore every tiger type and rare genetic coat variant.
          </p>

          <div className={styles.filters} role="tablist" aria-label="Filter tiger types">
            <button
              type="button"
              className={`${styles.filterBtn} ${filter === "all" ? styles.active : ""}`}
              onClick={() => setFilter("all")}
            >
              All Types ({TIGER_TYPES.length})
            </button>
            <button
              type="button"
              className={`${styles.filterBtn} ${filter === "subspecies" ? styles.active : ""}`}
              onClick={() => setFilter("subspecies")}
            >
              6 Living Subspecies
            </button>
            <button
              type="button"
              className={`${styles.filterBtn} ${filter === "variant" ? styles.active : ""}`}
              onClick={() => setFilter("variant")}
            >
              Rare Coat Variants
            </button>
            <button
              type="button"
              className={`${styles.filterBtn} ${filter === "critical" ? styles.active : ""}`}
              onClick={() => setFilter("critical")}
            >
              Critically Endangered
            </button>
          </div>
        </div>

        <div className={styles.grid}>
          {filtered.map((tiger) => (
            <article key={tiger.id} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.statusBadge}>{tiger.status}</span>
                <span className={styles.highlight}>{tiger.highlight}</span>
              </div>
              <h3 className={styles.cardTitle}>{tiger.name}</h3>
              <p className={styles.scientific}>{tiger.scientific}</p>
              <p className={styles.desc}>{tiger.description}</p>

              <dl className={styles.specs}>
                <div>
                  <dt>Habitat</dt>
                  <dd>{tiger.region}</dd>
                </div>
                <div>
                  <dt>Weight</dt>
                  <dd>{tiger.weight}</dd>
                </div>
                <div>
                  <dt>Population</dt>
                  <dd>{tiger.population}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

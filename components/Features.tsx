import WhatsAppButton from "./WhatsAppButton";
import styles from "./Features.module.css";
import { SITE_CONFIG } from "@/config/constants";

const featuredBenefits = [
  {
    title: "Official Exchange",
    description: "Your Tiger365 ID is your official exchange account that keeps all your bets, deposits, and sportsbooks secure, organized & verified.",
    icon: "🐯"
  },
  {
    title: "Instant ID Creation",
    description: "Get your personal Tiger365 exchange ID created instantly on WhatsApp in under a minute.",
    icon: "⚡"
  },
  {
    title: "Multi-Market Betting",
    description: "Access premium Sportsbook markets and exclusive International Casino Lobbies with a single unified wallet.",
    icon: "🎯"
  }
];

const compactBenefits = [
  {
    title: "Fast Withdrawals",
    description: "Fast Processing via UPI/Bank",
    icon: "💸"
  },
  {
    title: "Encrypted & Secured",
    description: "End-to-End Protection",
    icon: "🔒"
  },
  {
    title: "Real-time Records",
    description: "Live Odds and Balances",
    icon: "📊"
  },
  {
    title: "24/7 VIP Helpdesk",
    description: "WhatsApp Support",
    icon: "🤝"
  }
];

export default function Features() {
  return (
    <section className={`section-padding ${styles.featuresSection}`} id="services">
      <div className="container">
        <h2 className="section-title text-center">
          Why Choose <span>{SITE_CONFIG.brand.name}</span>
        </h2>
        <p className={`text-center ${styles.subtitle}`}>
          Experience the ultimate and most secure online betting exchange platform.
        </p>

        <div className={styles.featuredGrid}>
          {featuredBenefits.map((feature, index) => (
            <div key={`featured-${index}`} className={styles.featuredCard}>
              <div className={styles.featuredIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.compactGrid}>
          {compactBenefits.map((feature, index) => (
            <div key={`compact-${index}`} className={styles.compactCard}>
              <div className={styles.compactIcon}>{feature.icon}</div>
              <div className={styles.compactContent}>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrapper}>
          <WhatsAppButton className={styles.largeCta}>
            Get Your Official Tiger365 ID Instantly
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

import WhatsAppButton from "./WhatsAppButton";
import styles from "./HeroSection.module.css";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/constants";

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.heroBackground}>
        <div className={styles.overlay}></div>
      </div>
      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>Live Sports Exchange</div>
        <h1 className={`${styles.title} animate-fade-in`}>
          TIGER365 <span className={styles.accent}>EXCHANGE</span>
        </h1>
        
        <p className={`${styles.subtitle} animate-fade-in animate-delay-1`}>
          Experience a premium online sports and casino betting platform. Access live exchange betting and comprehensive bookmaker markets with fast withdrawals. Get your instant Tiger365 ID to start betting today.
        </p>
        
        <div className={`${styles.ctaGroup} animate-fade-in animate-delay-2`}>
          <WhatsAppButton className={styles.mainCta}>
            Get Your Tiger365 ID
          </WhatsAppButton>
          <WhatsAppButton variant="outline" className={styles.secondaryCta}>
            Login to Exchange
          </WhatsAppButton>
        </div>
        
        <div className={`${styles.stats} animate-fade-in animate-delay-3`}>
          <div className={styles.statItem}>
            <h3>Live</h3>
            <p>Sports Markets</p>
          </div>
          <div className={styles.statItem}>
            <h3>24/7</h3>
            <p>Exchange Access</p>
          </div>
          <div className={styles.statItem}>
            <h3>Instant</h3>
            <p>ID Generation</p>
          </div>
        </div>
        
        <div className={`${styles.bannerWrapper} animate-fade-in animate-delay-3`}>
          <Image 
            src={SITE_CONFIG.images.heroBanner} 
            alt="Tiger365 Official Betting Banner" 
            width={1000}
            height={400}
            priority
            className={styles.mainBanner}
          />
        </div>
      </div>
    </section>
  );
}

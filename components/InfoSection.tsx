"use client";
import React from "react";
import Image from "next/image";
import WhatsAppButton from "./WhatsAppButton";
import { SITE_CONFIG } from "@/config/constants";
import styles from "./InfoSection.module.css";

export default function InfoSection() {
  return (
    <section className={`section-padding ${styles.infoSection}`} id="about">
      <div className="container">
        
        {/* ==========================================
            SECTION 1: INTRODUCTION TO TIGER365
            ========================================== */}
        <div className={styles.introContainer}>
          <div className={styles.introContent}>
            <h2 className={styles.introTitle}>
              Welcome to Tiger365
            </h2>
            <div className={styles.introTextWrapper}>
              <p className={styles.introParagraph}>
                Experience a secure, reliable, and verified online betting exchange. Tiger365 offers a premium platform designed for both sports enthusiasts and casino players.
              </p>
              <ul className={styles.highlightList}>
                <li><span className={styles.check}>✓</span> Verified WhatsApp Registration</li>
                <li><span className={styles.check}>✓</span> Single Wallet System</li>
                <li><span className={styles.check}>✓</span> Live Video Feeds & Fair Play</li>
              </ul>
              <div className={styles.btnRowOne}>
                <WhatsAppButton className="btn-primary">
                  Create Tiger365 ID
                </WhatsAppButton>
              </div>
            </div>
          </div>
          <div className={styles.introVisual}>
             <Image
                src={SITE_CONFIG.images.heroBanner}
                alt="Tiger365 Platform Overview"
                width={800}
                height={500}
                className={styles.introImg}
              />
          </div>
        </div>

        {/* ==========================================
            SECTION 2: INSIDE TIGER365 EXCHANGE
            ========================================== */}
        <div className={styles.insideExchangeBox}>
          <div className={styles.headerHighlight}>
            <h2 className="section-title text-center">Inside <span>Tiger365</span> Exchange</h2>
            <p className="text-center" style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Explore our comprehensive range of betting markets and games.</p>
          </div>
          
          <div className={styles.exchangeLayout}>
            {/* Large Feature */}
            <div className={`${styles.productFeature} ${styles.featureLarge}`}>
              <div className={styles.productContent}>
                <h3>Sports Betting Exchange</h3>
                <p>Live betting odds on Cricket, Tennis, Football, Kabaddi, Esports, and more with real-time updates.</p>
              </div>
              <div className={styles.productVisual}>
                <Image
                  src={SITE_CONFIG.images.banners.banner1.src}
                  alt="Sports Betting"
                  width={800}
                  height={400}
                  className={styles.productImg}
                />
              </div>
            </div>

            <div className={styles.featureColumn}>
              {/* Secondary Feature 1 */}
              <div className={`${styles.productFeature} ${styles.featureSecondary}`}>
                <div className={styles.productContent}>
                  <h3>Live Casino</h3>
                  <p>Blackjack, Roulette, Baccarat, Teen Patti, and Andar Bahar with live dealers.</p>
                </div>
              </div>

              {/* Secondary Feature 2 */}
              <div className={`${styles.productFeature} ${styles.featureSecondary}`}>
                <div className={styles.productContent}>
                  <h3>Slots & Crash Games</h3>
                  <p>Play premium slot games and test your skill on Aviator and Mines.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ==========================================
            SECTION 3: GET STARTED TODAY
            ========================================== */}
        <div className={styles.getStartedBox}>
          <h3 className={styles.introTitle}>
            Join Tiger365 Today
          </h3>
          <p className={styles.introParagraph} style={{ maxWidth: '800px', margin: '0 auto 2rem auto', color: 'var(--text-secondary)' }}>
            Tiger365 provides the best online betting exchange experience to its customers with personal support, fast deposits, and instant withdrawals.
          </p>
          <div className={styles.btnRowTwo}>
            <WhatsAppButton className={styles.largeChatBtn}>
              Chat on WhatsApp to Start
            </WhatsAppButton>
          </div>
        </div>

      </div>
    </section>
  );
}

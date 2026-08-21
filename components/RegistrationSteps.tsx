import styles from "./RegistrationSteps.module.css";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/constants";
import WhatsAppButton from "./WhatsAppButton";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Start on WhatsApp",
    desc: "Click on any \"Get ID\" button to initiate a chat with our official support.",
    icon: "💬"
  },
  {
    num: "02",
    title: "Setup Your ID",
    desc: "Share your preferred username and receive your login credentials instantly.",
    icon: "👤"
  },
  {
    num: "03",
    title: "Fund Your Account",
    desc: "Deposit funds securely using UPI, Bank Transfer, or Crypto.",
    icon: "₹"
  },
  {
    num: "04",
    title: "Login & Play",
    desc: "Use your credentials to access the live exchange and casino lobbies.",
    icon: "🎲"
  },
  {
    num: "05",
    title: "Fast Withdrawal",
    desc: "Request withdrawals 24/7 directly through WhatsApp support.",
    icon: "⚡"
  }
];

export default function RegistrationSteps() {
  return (
    <section className={`section-padding ${styles.section}`} id="steps">
      <div className="container">
        <div className={styles.header}>
          <h2 className="section-title text-center">
            How <span>Tiger365</span> Works
          </h2>
          <p className={styles.intro}>
            Join the platform in minutes. No complex forms, just a simple 5-step process through our official WhatsApp support.
          </p>
        </div>

        <div className={styles.processContainer}>
          <div className={styles.connectingLine}></div>
          <div className={styles.stepsGrid}>
            {PROCESS_STEPS.map((step, index) => (
              <div key={index} className={styles.processStep}>
                <div className={styles.stepHeader}>
                  <div className={styles.stepNum}>{step.num}</div>
                  <div className={styles.stepIcon}>{step.icon}</div>
                </div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.ctaWrapper}>
          <WhatsAppButton className={styles.processCta}>
            Start Your Journey Now
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

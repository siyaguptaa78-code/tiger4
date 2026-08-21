import styles from "./WithdrawalProcess.module.css";
import { SITE_CONFIG } from "@/config/constants";

export default function WithdrawalProcess() {
  return (
    <section className={`section-padding ${styles.section}`}>
      <div className="container">
        <h2 className="section-title text-center">
          Payment & Withdrawal Information
        </h2>
        <p className={`text-center ${styles.subtitle}`}>
          Tiger365 Exchange offers a streamlined, secure, and reliable payment and withdrawal system to all players. Here are the supported payment gateways:
        </p>

        <div className={styles.methodsGrid}>
          <div className={styles.methodCard}>
            <div className={styles.icon}>📱</div>
            <h3>UPI</h3>
            <p>GPay, PhonePe, Paytm</p>
            <p className={styles.methodDetails}>Fast, secure, and available to all smartphone users.</p>
          </div>
          
          <div className={styles.methodCard}>
            <div className={styles.icon}>🏦</div>
            <h3>Bank Transfer</h3>
            <p>NEFT / IMPS</p>
            <p className={styles.methodDetails}>Recommended for larger withdrawals directly to your account.</p>
          </div>

          <div className={styles.methodCard}>
            <div className={styles.icon}>₿</div>
            <h3>Crypto</h3>
            <p>USDT, Bitcoin</p>
            <p className={styles.methodDetails}>Secure digital currency support for international players.</p>
          </div>
        </div>

        <div className={styles.recordsBox}>
          <p className={styles.recordSub}>Secure Payments & 24/7 Support</p>
          <p style={{ color: "var(--text-secondary)", textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
            All transactions are processed securely through verified payment gateways. If you have any questions about your deposits or withdrawals, our support team is available on WhatsApp 24/7.
          </p>
        </div>
      </div>
    </section>
  );
}

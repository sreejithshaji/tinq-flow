import Link from "next/link";
import styles from "./dashboard.module.css";

export default function Dashboard() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Analytics</h1>
        <div></div>
      </header>

      <main className={styles.main}>
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>248</div>
            <div className={styles.statLabel}>Total Items</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>$125K</div>
            <div className={styles.statLabel}>Inventory Value</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>15</div>
            <div className={styles.statLabel}>Low Stock Items</div>
          </div>
        </div>

        <div className={styles.activities}>
          <h2>Inventory Alerts</h2>
          <div className={styles.activityList}>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>⚠️</div>
              <div className={styles.activityContent}>
                <div className={styles.activityTitle}>Critical: A4 Paper Reams (2 units left)</div>
                <div className={styles.activityTime}>5 minutes ago</div>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>📦</div>
              <div className={styles.activityContent}>
                <div className={styles.activityTitle}>Delivery scheduled: Electronics batch</div>
                <div className={styles.activityTime}>2 hours ago</div>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={styles.activityIcon}>✅</div>
              <div className={styles.activityContent}>
                <div className={styles.activityTitle}>Stock updated: Office Chairs received</div>
                <div className={styles.activityTime}>4 hours ago</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
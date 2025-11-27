import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header className={styles.header}>
          <h1>StockFlow</h1>
          <p>Inventory & Procurement Management</p>
        </header>

        <div className={styles.quickActions}>
          <h2>Quick Actions</h2>
          <div className={styles.actionGrid}>
            <Link href="/inventory" className={styles.actionItem}>
              <span className={styles.actionIcon}>📦</span>
              <span>Check Stock</span>
            </Link>
            
            <Link href="/procurement" className={styles.actionItem}>
              <span className={styles.actionIcon}>🛒</span>
              <span>New Order</span>
            </Link>
            
            <Link href="/camera" className={styles.actionItem}>
              <span className={styles.actionIcon}>📷</span>
              <span>Scan Barcode</span>
            </Link>
            
            <button className={`${styles.actionItem} ${styles.installButton}`} id="pwa-install-btn">
              <span className={styles.actionIcon}>📱</span>
              <span>Install App</span>
            </button>
          </div>
        </div>

        <div className={styles.recentActivity}>
          <h2>Recent Activity</h2>
          <div className={styles.activityList}>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>⚠️</span>
              <div className={styles.activityContent}>
                <p className={styles.activityTitle}>Low stock alert: Office Supplies</p>
                <p className={styles.activityTime}>5 minutes ago</p>
              </div>
            </div>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>✅</span>
              <div className={styles.activityContent}>
                <p className={styles.activityTitle}>Purchase order #PO-2024-156 approved</p>
                <p className={styles.activityTime}>1 hour ago</p>
              </div>
            </div>
            <div className={styles.activityItem}>
              <span className={styles.activityIcon}>📥</span>
              <div className={styles.activityContent}>
                <p className={styles.activityTitle}>Delivery received: Electronics batch</p>
                <p className={styles.activityTime}>3 hours ago</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

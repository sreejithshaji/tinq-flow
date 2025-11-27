import Link from "next/link";
import styles from "./profile.module.css";

export default function Profile() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Profile</h1>
        <button className={styles.editButton}>Edit</button>
      </header>

      <main className={styles.main}>
        <div className={styles.profileSection}>
          <div className={styles.avatar}>
            <span className={styles.avatarText}>JD</span>
          </div>
          <h2 className={styles.userName}>John Doe</h2>
          <p className={styles.userEmail}>john.doe@example.com</p>
        </div>

        <div className={styles.infoSection}>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Phone</span>
            <span className={styles.infoValue}>+1 (555) 123-4567</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Location</span>
            <span className={styles.infoValue}>San Francisco, CA</span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoLabel}>Joined</span>
            <span className={styles.infoValue}>January 2024</span>
          </div>
        </div>

        <div className={styles.actionSection}>
          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>🔒</span>
            <span>Change Password</span>
          </button>
          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>📧</span>
            <span>Email Preferences</span>
          </button>
          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>🌙</span>
            <span>Dark Mode</span>
          </button>
        </div>
      </main>
    </div>
  );
}
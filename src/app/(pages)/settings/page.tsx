import Link from "next/link";
import styles from "./settings.module.css";

export default function Settings() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Settings</h1>
        <div></div>
      </header>

      <main className={styles.main}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Account</h2>
          <div className={styles.settingsList}>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>👤</span>
              <span className={styles.settingLabel}>Profile Information</span>
              <span className={styles.settingArrow}>›</span>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>🔒</span>
              <span className={styles.settingLabel}>Privacy & Security</span>
              <span className={styles.settingArrow}>›</span>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>📱</span>
              <span className={styles.settingLabel}>Two-Factor Authentication</span>
              <span className={styles.settingArrow}>›</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Preferences</h2>
          <div className={styles.settingsList}>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>🔔</span>
              <span className={styles.settingLabel}>Notifications</span>
              <label className={styles.toggle}>
                <input type="checkbox" defaultChecked />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>🌙</span>
              <span className={styles.settingLabel}>Dark Mode</span>
              <label className={styles.toggle}>
                <input type="checkbox" />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>🔊</span>
              <span className={styles.settingLabel}>Sound Effects</span>
              <label className={styles.toggle}>
                <input type="checkbox" defaultChecked />
                <span className={styles.slider}></span>
              </label>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Support</h2>
          <div className={styles.settingsList}>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>❓</span>
              <span className={styles.settingLabel}>Help & FAQ</span>
              <span className={styles.settingArrow}>›</span>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>📧</span>
              <span className={styles.settingLabel}>Contact Support</span>
              <span className={styles.settingArrow}>›</span>
            </div>
            <div className={styles.settingItem}>
              <span className={styles.settingIcon}>📜</span>
              <span className={styles.settingLabel}>Terms & Privacy</span>
              <span className={styles.settingArrow}>›</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
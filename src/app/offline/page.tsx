import styles from './offline.module.css';

export default function Offline() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.content}>
          <div className={styles.icon}>📡</div>
          <h1>You're Offline</h1>
          <p>It looks like you've lost your internet connection. Don't worry, you can still use some features of the app.</p>
          
          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📱</span>
              <span>Basic navigation works</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>💾</span>
              <span>Previously viewed content available</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🔄</span>
              <span>App will sync when you're back online</span>
            </div>
          </div>
          
          <button 
            className={styles.retryButton}
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </main>
    </div>
  );
}
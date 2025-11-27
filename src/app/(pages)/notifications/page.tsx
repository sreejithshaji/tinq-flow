import Link from "next/link";
import styles from "./notifications.module.css";

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      type: "message",
      title: "New message from Sarah",
      content: "Hey! Are we still on for lunch today?",
      time: "2 min ago",
      read: false,
      icon: "💬"
    },
    {
      id: 2,
      type: "system",
      title: "App Update Available",
      content: "Version 2.1.0 is now available with new features.",
      time: "1 hour ago",
      read: false,
      icon: "🔄"
    },
    {
      id: 3,
      type: "reminder",
      title: "Meeting Reminder",
      content: "Team standup meeting in 30 minutes.",
      time: "3 hours ago",
      read: true,
      icon: "⏰"
    },
    {
      id: 4,
      type: "achievement",
      title: "Achievement Unlocked!",
      content: "You've completed 7 days in a row!",
      time: "1 day ago",
      read: true,
      icon: "🏆"
    }
  ];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Notifications</h1>
        <button className={styles.clearButton}>Clear</button>
      </header>

      <main className={styles.main}>
        <div className={styles.notificationsList}>
          {notifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`${styles.notificationItem} ${!notification.read ? styles.unread : ''}`}
            >
              <div className={styles.notificationIcon}>
                {notification.icon}
              </div>
              <div className={styles.notificationContent}>
                <div className={styles.notificationTitle}>
                  {notification.title}
                </div>
                <div className={styles.notificationText}>
                  {notification.content}
                </div>
                <div className={styles.notificationTime}>
                  {notification.time}
                </div>
              </div>
              {!notification.read && (
                <div className={styles.unreadDot}></div>
              )}
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🔔</div>
            <h3>No notifications</h3>
            <p>You're all caught up!</p>
          </div>
        )}
      </main>
    </div>
  );
}
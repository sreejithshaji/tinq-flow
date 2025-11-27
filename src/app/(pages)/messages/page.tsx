'use client';

import Link from "next/link";
import { useState } from "react";
import styles from "./messages.module.css";

export default function Messages() {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  
  const chats = [
    {
      id: 1,
      name: "Sarah Johnson",
      lastMessage: "Hey! Are we still on for lunch?",
      time: "2m",
      unread: 2,
      avatar: "SJ",
      online: true
    },
    {
      id: 2,
      name: "Team Chat",
      lastMessage: "Meeting moved to 3 PM",
      time: "15m",
      unread: 0,
      avatar: "TC",
      online: false
    },
    {
      id: 3,
      name: "Mike Chen",
      lastMessage: "Thanks for the help!",
      time: "1h",
      unread: 0,
      avatar: "MC",
      online: true
    },
    {
      id: 4,
      name: "Emma Wilson",
      lastMessage: "Can you review my code?",
      time: "3h",
      unread: 1,
      avatar: "EW",
      online: false
    }
  ];

  const messages = [
    {
      id: 1,
      text: "Hey! How's the project going?",
      sent: false,
      time: "2:30 PM"
    },
    {
      id: 2,
      text: "Going well! Just finished the mobile layouts.",
      sent: true,
      time: "2:32 PM"
    },
    {
      id: 3,
      text: "That's awesome! Can't wait to see them.",
      sent: false,
      time: "2:33 PM"
    },
    {
      id: 4,
      text: "I'll send you a preview link shortly 📱",
      sent: true,
      time: "2:35 PM"
    }
  ];

  if (selectedChat) {
    return (
      <div className={styles.page}>
        <header className={styles.chatHeader}>
          <button 
            className={styles.backButton}
            onClick={() => setSelectedChat(null)}
          >
            ←
          </button>
          <div className={styles.chatInfo}>
            <div className={styles.chatAvatar}>
              {chats.find(c => c.id === selectedChat)?.avatar}
            </div>
            <div>
              <h2 className={styles.chatName}>
                {chats.find(c => c.id === selectedChat)?.name}
              </h2>
              <p className={styles.chatStatus}>Online</p>
            </div>
          </div>
          <button className={styles.moreButton}>⋮</button>
        </header>

        <main className={styles.chatMain}>
          <div className={styles.messagesList}>
            {messages.map((message) => (
              <div 
                key={message.id}
                className={`${styles.message} ${message.sent ? styles.sent : styles.received}`}
              >
                <div className={styles.messageBubble}>
                  <p>{message.text}</p>
                  <span className={styles.messageTime}>{message.time}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className={styles.messageInput}>
            <button className={styles.attachButton}>📎</button>
            <input 
              type="text" 
              placeholder="Type a message..."
              className={styles.textInput}
            />
            <button className={styles.sendButton}>➤</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Messages</h1>
        <button className={styles.composeButton}>✏️</button>
      </header>

      <main className={styles.main}>
        <div className={styles.chatsList}>
          {chats.map((chat) => (
            <div 
              key={chat.id}
              className={styles.chatItem}
              onClick={() => setSelectedChat(chat.id)}
            >
              <div className={styles.avatarContainer}>
                <div className={styles.avatar}>
                  {chat.avatar}
                </div>
                {chat.online && <div className={styles.onlineIndicator}></div>}
              </div>
              
              <div className={styles.chatContent}>
                <div className={styles.chatTop}>
                  <span className={styles.chatName}>{chat.name}</span>
                  <span className={styles.chatTime}>{chat.time}</span>
                </div>
                <div className={styles.chatBottom}>
                  <span className={styles.lastMessage}>{chat.lastMessage}</span>
                  {chat.unread > 0 && (
                    <span className={styles.unreadBadge}>{chat.unread}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
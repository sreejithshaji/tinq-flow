'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './BottomNavbar.module.css';

export default function BottomNavbar() {
  const pathname = usePathname();

  const navItems = [
    {
      href: '/',
      icon: '🏠',
      label: 'Home',
      active: pathname === '/'
    },
    {
      href: '/dashboard',
      icon: '📊',
      label: 'Analytics',
      active: pathname === '/dashboard'
    },
    {
      href: '/inventory',
      icon: '📦',
      label: 'Inventory',
      active: pathname === '/inventory'
    },
    {
      href: '/procurement',
      icon: '🛒',
      label: 'Procurement',
      active: pathname === '/procurement'
    },
    {
      href: '/profile',
      icon: '👤',
      label: 'Profile',
      active: pathname === '/profile'
    }
  ];

  return (
    <nav className={styles.bottomNav}>
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={`${styles.navItem} ${item.active ? styles.active : ''}`}
        >
          <span className={styles.icon}>{item.icon}</span>
          <span className={styles.label}>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
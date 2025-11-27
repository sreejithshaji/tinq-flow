'use client';

import { useEffect, useState, useCallback } from 'react';
import styles from './PWAInstaller.module.css';

interface BeforeInstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

declare global {
  interface Window {
    deferredPrompt?: BeforeInstallPromptEvent;
  }
}

export default function PWAInstaller() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  const handleInstallClick = useCallback(async () => {
    if (!deferredPrompt) {
      console.log('No install prompt available');
      return;
    }

    try {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
        setIsInstalled(true);
      } else {
        console.log('User dismissed the install prompt');
      }
      
      setDeferredPrompt(null);
      setShowInstallBanner(false);
      window.deferredPrompt = undefined;
    } catch (error) {
      console.error('Error during installation:', error);
    }
  }, [deferredPrompt]);

  useEffect(() => {
    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Check if app is already installed
    const checkInstalled = () => {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
      }
    };

    checkInstalled();

    // Listen for beforeinstallprompt event
    const handleBeforeInstallPrompt = (e: Event) => {
      console.log('Before install prompt event fired');
      e.preventDefault();
      const installEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(installEvent);
      setShowInstallBanner(true);
      window.deferredPrompt = installEvent;
    };

    // Listen for appinstalled event
    const handleAppInstalled = () => {
      console.log('App installed');
      setIsInstalled(true);
      setShowInstallBanner(false);
      setDeferredPrompt(null);
      window.deferredPrompt = undefined;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // Set up manual install button
  useEffect(() => {
    const installButton = document.getElementById('pwa-install-btn');
    
    if (installButton) {
      const handleManualInstall = (e: Event) => {
        e.preventDefault();
        console.log('Manual install clicked, deferredPrompt:', !!deferredPrompt || !!window.deferredPrompt);
        
        if (deferredPrompt || window.deferredPrompt) {
          handleInstallClick();
        } else {
          // Fallback: Show instructions for manual installation
          const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
          const isAndroid = /Android/.test(navigator.userAgent);
          
          let message = 'To install this app:\n\n';
          
          if (isIOS) {
            message += '1. Tap the Share button (□↑)\n2. Select "Add to Home Screen"\n3. Tap "Add" to install';
          } else if (isAndroid) {
            message += '1. Tap the menu (⋮) in your browser\n2. Select "Add to Home screen" or "Install app"\n3. Tap "Add" to install';
          } else {
            message += '1. Look for an install button in your browser\'s address bar\n2. Or check your browser menu for "Install" or "Add to Home Screen"\n3. For best experience, use Chrome or Edge browser';
          }
          
          alert(message);
        }
      };

      installButton.addEventListener('click', handleManualInstall);
      
      // Show/hide button based on install availability
      if (isInstalled) {
        installButton.style.display = 'none';
      } else {
        installButton.style.display = 'flex';
      }
      
      return () => {
        installButton.removeEventListener('click', handleManualInstall);
      };
    }
  }, [deferredPrompt, isInstalled, handleInstallClick]);

  const handleBannerInstallClick = async () => {
    handleInstallClick();
  };

  const handleDismiss = () => {
    setShowInstallBanner(false);
  };

  if (isInstalled || !showInstallBanner) {
    return null;
  }

  return (
    <div className={styles.installBanner}>
      <div className={styles.bannerContent}>
        <div className={styles.bannerText}>
          <span className={styles.bannerIcon}>📱</span>
          <div>
            <h3>Install Mobile App</h3>
            <p>Add to your home screen for a better experience</p>
          </div>
        </div>
        <div className={styles.bannerActions}>
          <button 
            className={styles.dismissButton} 
            onClick={handleDismiss}
          >
            ✕
          </button>
          <button 
            className={styles.installButton} 
            onClick={handleBannerInstallClick}
          >
            Install
          </button>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import styles from './InstallInstructions.module.css';

export default function InstallInstructions() {
  const [showInstructions, setShowInstructions] = useState(false);
  const [browser, setBrowser] = useState<string>('');

  useEffect(() => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome')) setBrowser('Chrome');
    else if (userAgent.includes('Firefox')) setBrowser('Firefox');
    else if (userAgent.includes('Safari')) setBrowser('Safari');
    else if (userAgent.includes('Edge')) setBrowser('Edge');
    else setBrowser('Other');
  }, []);

  const getInstructions = () => {
    switch (browser) {
      case 'Chrome':
        return {
          steps: [
            'Look for the "Install" button in the address bar',
            'Or click the three dots menu → "Install Mobile App"',
            'On mobile: tap "Add to Home Screen" from the browser menu'
          ],
          icon: '🌐'
        };
      case 'Safari':
        return {
          steps: [
            'Tap the Share button (square with arrow)',
            'Scroll down and tap "Add to Home Screen"',
            'Customize the name if needed and tap "Add"'
          ],
          icon: '🧭'
        };
      case 'Edge':
        return {
          steps: [
            'Look for the "Install" button in the address bar',
            'Or click the three dots menu → "Apps" → "Install this site as an app"'
          ],
          icon: '🔷'
        };
      case 'Firefox':
        return {
          steps: [
            'Firefox doesn\'t support PWA installation yet',
            'You can bookmark the site for quick access',
            'Or use Chrome/Edge for the full app experience'
          ],
          icon: '🦊'
        };
      default:
        return {
          steps: [
            'Look for an "Install" or "Add to Home Screen" option',
            'Check your browser\'s menu for app installation',
            'Try using Chrome or Edge for best PWA support'
          ],
          icon: '📱'
        };
    }
  };

  const instructions = getInstructions();

  if (!showInstructions) {
    return (
      <button 
        className={styles.helpButton}
        onClick={() => setShowInstructions(true)}
        title="How to install this app"
      >
        ❓
      </button>
    );
  }

  return (
    <div className={styles.overlay} onClick={() => setShowInstructions(false)}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>How to Install</h3>
          <button 
            className={styles.closeButton}
            onClick={() => setShowInstructions(false)}
          >
            ✕
          </button>
        </div>
        
        <div className={styles.content}>
          <div className={styles.browserInfo}>
            <span className={styles.browserIcon}>{instructions.icon}</span>
            <span>Instructions for {browser}</span>
          </div>
          
          <ol className={styles.stepsList}>
            {instructions.steps.map((step, index) => (
              <li key={index} className={styles.step}>
                {step}
              </li>
            ))}
          </ol>
          
          <div className={styles.note}>
            <strong>Note:</strong> Installing the app gives you faster loading, 
            offline access, and a native app experience!
          </div>
        </div>
      </div>
    </div>
  );
}
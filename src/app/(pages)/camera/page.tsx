'use client';

import Link from "next/link";
import { useState } from "react";
import styles from "./camera.module.css";

export default function Camera() {
  const [isRecording, setIsRecording] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const handleCapture = () => {
    // Simulate photo capture
    setCapturedPhoto('/api/placeholder/400/300');
  };

  const handleRecord = () => {
    setIsRecording(!isRecording);
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.backButton}>←</Link>
        <h1>Barcode Scanner</h1>
        <button className={styles.settingsButton}>⚙️</button>
      </header>

      <main className={styles.main}>
        <div className={styles.cameraView}>
          {capturedPhoto ? (
            <div className={styles.photoPreview}>
              <div className={styles.placeholderImage}>
                📷
                <p>Barcode Scanned</p>
                <div className={styles.barcodeResult}>
                  <strong>SKU: ELC-LAP-003</strong>
                  <p>Dell XPS 13 Laptop</p>
                  <p>Current Stock: 8 units</p>
                </div>
              </div>
              <button 
                className={styles.retakeButton}
                onClick={() => setCapturedPhoto(null)}
              >
                Scan Again
              </button>
            </div>
          ) : (
            <div className={styles.cameraPreview}>
              <div className={styles.cameraPlaceholder}>
                <span className={styles.cameraIcon}>📷</span>
                <p>Barcode Scanner</p>
                <small>Point camera at barcode to scan</small>
                <div className={styles.scanFrame}>
                  <div className={styles.scanLine}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className={styles.controls}>
          <button className={styles.galleryButton}>
            <span className={styles.controlIcon}>🖼️</span>
            <span>Gallery</span>
          </button>
          
          <button 
            className={`${styles.shutterButton} ${isRecording ? styles.recording : ''}`}
            onClick={handleCapture}
          >
            <div className={styles.shutterInner}></div>
          </button>
          
          <button 
            className={`${styles.recordButton} ${isRecording ? styles.recording : ''}`}
            onClick={handleRecord}
          >
            <span className={styles.controlIcon}>🎥</span>
            <span>{isRecording ? 'Stop' : 'Video'}</span>
          </button>
        </div>

        <div className={styles.modes}>
          <button className={styles.modeButton}>Barcode</button>
          <button className={styles.modeButton}>QR Code</button>
          <button className={styles.modeButton}>Manual</button>
        </div>
      </main>
    </div>
  );
}
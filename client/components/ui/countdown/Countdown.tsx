"use client";

import React from "react";
import styles from "./styles/Countdown.module.css";

interface CountdownProps {
  targetDate?: Date;
  label?: string;
}

export const Countdown: React.FC<CountdownProps> = ({ targetDate, label }) => {
  // Mock data - статичні значення
  const timeLeft = {
    days: 18,
    hours: 15,
    minutes: 11,
  };

  return (
    <div className={styles.countdownContainer}>
      <div className={styles.countdownLabel}>{label || "Next Webinar"}</div>
      <div className={styles.countdownNumbers}>
        <div className={styles.countdownItem}>
          <span className={styles.number}>{String(timeLeft.days).padStart(2, '0')}</span>
          <span className={styles.label}>DAYS</span>
        </div>
        <span className={styles.separator}>:</span>
        <div className={styles.countdownItem}>
          <span className={styles.number}>{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className={styles.label}>HRS</span>
        </div>
        <span className={styles.separator}>:</span>
        <div className={styles.countdownItem}>
          <span className={styles.number}>{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className={styles.label}>MINS</span>
        </div>
      </div>
    </div>
  );
};

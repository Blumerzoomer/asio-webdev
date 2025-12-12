"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./styles/AnimatedProgressBar.module.css";

interface AnimatedProgressBarProps {
  icon?: React.ReactNode;
  label: string;
  value: number;
  maxValue: number;
  duration?: number;
}

export default function AnimatedProgressBar({
  icon,
  label,
  value,
  maxValue,
  duration = 2000,
}: AnimatedProgressBarProps) {
  const [currentValue, setCurrentValue] = useState(0);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateValue();
            animateProgress();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateValue = () => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuad = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(Math.floor(value * easeOutQuad));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  const animateProgress = () => {
    const targetProgress = (value / maxValue) * 100;
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutQuad = 1 - Math.pow(1 - progress, 3);
      setCurrentProgress(targetProgress * easeOutQuad);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  return (
    <div className={styles.progressBar} ref={elementRef}>
      <div className={styles.header}>
        {icon && <div className={styles.icon}>{icon}</div>}
        <span className={styles.label}>{label}</span>
        <span className={styles.value}>${currentValue.toLocaleString()}</span>
      </div>
      <div className={styles.barContainer}>
        <div
          className={styles.barFill}
          style={{ width: `${currentProgress}%` }}
        >
          <span className={styles.percentage}>{Math.round(currentProgress)}%</span>
        </div>
      </div>
    </div>
  );
}


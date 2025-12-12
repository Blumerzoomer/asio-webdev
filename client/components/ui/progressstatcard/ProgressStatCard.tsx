"use client";

import * as React from "react";
import { useEffect, useState, useRef, useCallback } from "react";
import styles from "./styles/ProgressStatCard.module.css";
import { cn } from "@/lib/utils";

export interface ProgressStatCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  label: string;
  progress: number;
  price: number;
  showIconBackground?: boolean;
  className?: string;
  duration?: number;
}

const ProgressStatCard = React.forwardRef<
  HTMLDivElement,
  ProgressStatCardProps
>(
  (
    {
      icon,
      label,
      progress,
      price,
      showIconBackground = true,
      className,
      duration = 2000,
      ...props
    },
    _ref
  ) => {
    const [currentProgress, setCurrentProgress] = useState(0);
    const [currentPrice, setCurrentPrice] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const elementRef = useRef<HTMLDivElement>(null);

    const animateProgress = useCallback(() => {
      const startTime = Date.now();
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const animProgress = Math.min(elapsed / duration, 1);
        const easeOutQuad = 1 - Math.pow(1 - animProgress, 3);
        setCurrentProgress(progress * easeOutQuad);
        setCurrentPrice(Math.floor(price * easeOutQuad));

        if (animProgress < 1) {
          requestAnimationFrame(animate);
        }
      };
      animate();
    }, [duration, progress, price]);

    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated) {
              setHasAnimated(true);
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
    }, [hasAnimated, animateProgress]);

    return (
      <div ref={elementRef} className={cn(styles.card, className)} {...props}>
        <div className={styles.leftSection}>
          {showIconBackground ? (
            <div className={styles.iconContainer}>{icon}</div>
          ) : (
            <div
              className="flex items-center justify-center"
              style={{ width: "32px", height: "32px" }}
            >
              {icon}
            </div>
          )}
          <p className={styles.label}>{label}</p>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.progressContainer}>
            <div
              className={styles.progressBar}
              style={{ width: `${currentProgress}%` }}
            >
              <span className={styles.percentage}>
                {Math.round(currentProgress)}%
              </span>
            </div>
          </div>
          <p className={styles.price}>${currentPrice.toLocaleString()}</p>
        </div>
      </div>
    );
  }
);

ProgressStatCard.displayName = "ProgressStatCard";

export default ProgressStatCard;

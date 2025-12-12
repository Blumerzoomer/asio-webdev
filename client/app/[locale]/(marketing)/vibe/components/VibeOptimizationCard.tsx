'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '../styles/VibePage.module.css';

interface VibeOptimizationCardProps {
  avatar: string;
  title: string;
  subtitle: string;
  progress: number;
  delay?: number;
}

export function VibeOptimizationCard({
  avatar,
  title,
  subtitle,
  progress,
  delay = 0,
}: VibeOptimizationCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
              animateProgress();
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const animateProgress = () => {
    const duration = 1500;
    const startTime = Date.now();
    const startProgress = 0;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const animProgress = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - animProgress, 3);
      const newProgress = startProgress + (progress - startProgress) * easeOutCubic;
      setCurrentProgress(newProgress);

      if (animProgress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.optimizationCard} ${isVisible ? styles.fadeInSlide : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <Image src={avatar} alt={title} width={200} height={200} className={styles.optimizationImage} />
    </div>
  );
}


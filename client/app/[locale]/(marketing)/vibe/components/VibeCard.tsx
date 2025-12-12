'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from '../styles/VibePage.module.css';

interface VibeCardProps {
  icon: string;
  delay?: number;
  className?: string;
}

export function VibeCard({ icon, delay = 0, className = '' }: VibeCardProps) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  const isCenter = className === 'center';
  const width = isCenter ? 180 : 150;
  const height = isCenter ? 150 : 60;

  return (
    <div
      ref={cardRef}
      className={`${styles.vibeCard} ${isVisible ? styles.fadeInSlide : ''} ${className}`}
    >
      <Image 
        src={icon} 
        alt="" 
        width={width} 
        height={height} 
        className={styles.cardIconImage} 
        priority={isCenter} 
      />
    </div>
  );
}


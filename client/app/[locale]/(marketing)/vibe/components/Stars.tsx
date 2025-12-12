'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { useInView } from 'framer-motion';
import styles from '../styles/VibePage.module.css';

interface StarProps {
  src: string;
  alt: string;
  delay: number;
  width: number;
  height: number;
  className?: string;
  isInView: boolean;
}

function Star({ src, alt, delay, width, height, className = '', isInView }: StarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);

      return () => clearTimeout(timer);
    }
  }, [delay, isInView]);

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={`${styles.star} ${isVisible ? styles.starPopIn : ''} ${className}`}
    />
  );
}

export function Stars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className={styles.starsContainer}>
      <Star src="/images/vibe/medium-star.svg" alt="Medium star" delay={0} width={20} height={20} className={`${styles.starTop} ${styles.starResponsive}`} isInView={isInView} />
      <Star src="/images/vibe/big-start.svg" alt="Big star" delay={200} width={36} height={36} className={`${styles.starCenter} ${styles.starResponsive}`} isInView={isInView} />
      <Star src="/images/vibe/small-star.svg" alt="Small star" delay={400} width={11} height={11} className={`${styles.starBottom} ${styles.starResponsive}`} isInView={isInView} />
    </div>
  );
}


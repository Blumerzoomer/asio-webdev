'use client';

import { ReactNode, useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ScrollCardProps {
  children: ReactNode;
  startOffset?: string;
  endOffset?: string;
  opacityRange?: [number, number];
  scaleRange?: [number, number];
  translateRange?: [number, number];
  className?: string;
  mobileEnabled?: boolean;
  staggerDelay?: number;
}

export function ScrollCard({
  children,
  startOffset = 'start end',
  endOffset = 'center center',
  opacityRange = [0, 1],
  scaleRange = [0.85, 1.0],
  translateRange = [80, 0],
  className = '',
  mobileEnabled = false,
  staggerDelay = 0,
}: ScrollCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const clampedStagger = Math.min(0.8, staggerDelay);
  const actualStartOffset = `start ${Math.max(0.5, 1 - clampedStagger).toFixed(2)}`;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [actualStartOffset, endOffset] as any,
  });
  const opacityTransform = useTransform(
    scrollYProgress,
    (latest) => {
      if (latest < 0) return opacityRange[0];
      if (latest > 1) return opacityRange[1];
      return opacityRange[0] + (opacityRange[1] - opacityRange[0]) * latest;
    }
  );

  const scaleTransform = useTransform(
    scrollYProgress,
    (latest) => {
      if (latest < 0) return scaleRange[0];
      if (latest > 1) return scaleRange[1];
      return scaleRange[0] + (scaleRange[1] - scaleRange[0]) * latest;
    }
  );

  const yTransform = useTransform(
    scrollYProgress,
    (latest) => {
      if (latest < 0) return translateRange[0];
      if (latest > 1) return translateRange[1];
      return translateRange[0] + (translateRange[1] - translateRange[0]) * latest;
    }
  );

  const opacity = useSpring(opacityTransform, {
    stiffness: 80,
    damping: 35,
    mass: 0.8,
  });

  const scale = useSpring(scaleTransform, {
    stiffness: 80,
    damping: 35,
    mass: 0.8,
  });

  const y = useSpring(yTransform, {
    stiffness: 80,
    damping: 35,
    mass: 0.8,
  });

  const shouldAnimate = mobileEnabled || !isMobile;

  return (
    <motion.div
      ref={ref}
      style={{
        opacity: shouldAnimate ? opacity : 1,
        scale: shouldAnimate ? scale : 1,
        y: shouldAnimate ? y : 0,
        willChange: shouldAnimate ? 'transform, opacity' : 'auto',
        transform: 'translateZ(0)',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


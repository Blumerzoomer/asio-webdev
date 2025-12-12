"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TimelineCard } from "./TimelineCard";
import { ScrollCard } from "./ScrollCard";
import styles from "../styles/VibePage.module.css";

export interface TimelineStep {
  number: string;
  title: string;
  description: string;
  icon: string;
  position: "left" | "right";
}

interface TimelineProps {
  steps: TimelineStep[];
}

const LINE_ANIMATION_DURATION = 1.2;
const DOT_POP_DURATION = 0.4;
const CARD_SLIDE_DURATION = 0.5;
const STEP_STAGGER = 0.3;

export function Timeline({ steps }: TimelineProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 900);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const STEP_SPACING = 200;
  const verticalLineHeight = (steps.length - 1) * STEP_SPACING;

  const verticalLineVariants = {
    hidden: {
      scaleY: 0,
    },
    visible: {
      scaleY: 1,
        transition: {
          duration: LINE_ANIMATION_DURATION,
          ease: "easeOut" as const,
          delay: 0,
        },
    },
  } as any;

  const getStepDotVariants = (index: number) => {
    const lineProgress = index / (steps.length - 1);
    const dotAppearTime = lineProgress * LINE_ANIMATION_DURATION + STEP_STAGGER * index;

    return {
      hidden: {
        scale: 0,
        opacity: 0,
      },
      visible: {
        scale: 1,
        opacity: 1,
        transition: {
          type: "spring" as const,
          stiffness: 300,
          damping: 20,
          delay: dotAppearTime,
          duration: DOT_POP_DURATION,
        },
      },
    };
  };

  const getCardVariants = (index: number) => {
    const lineProgress = index / (steps.length - 1);
    const dotAppearTime = lineProgress * LINE_ANIMATION_DURATION + STEP_STAGGER * index;
    const cardAppearTime = dotAppearTime + DOT_POP_DURATION + 0.1;

    return {
      hidden: {
        opacity: 0,
        y: 20,
      },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: CARD_SLIDE_DURATION,
          ease: "easeOut",
          delay: cardAppearTime,
        },
      },
    };
  };

  return (
    <>
      <div 
        ref={ref} 
        className={`${styles.timelineDesktop} relative w-full`}
        style={{ minHeight: `${verticalLineHeight + 400}px` }}
      >
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-0.5 origin-center"
          style={{
            height: verticalLineHeight,
            backgroundColor: "#C8C8C8",
          }}
          variants={verticalLineVariants}
          initial="hidden"
          animate={!isMobile && isInView ? "visible" : "hidden"}
        />

        {steps.map((step, index) => {
          const offsetFromCenter = (index - (steps.length - 1) / 2) * STEP_SPACING;
          const isLeft = step.position === "left";
          const staggerDelay = Math.min(0.8, index * 0.25);
          const endOffset = "start 0.4";

          return (
            <div
              key={index}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ transform: `translate(-50%, calc(-50% + ${offsetFromCenter}px))` }}
            >
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 z-10"
                style={{
                  width: "30px",
                  height: "30px",
                  background: "rgba(255, 255, 255, 0.01)",
                  border: "3px solid #A476FF",
                  boxShadow: "0px 0px 10px rgba(128, 90, 213, 0.4)",
                  backdropFilter: "blur(2px)",
                  borderRadius: "15px",
                }}
                variants={getStepDotVariants(index)}
                initial="hidden"
                animate={!isMobile && isInView ? "visible" : "hidden"}
              />

              <div className={`absolute ${isLeft ? "right-full mr-8" : "left-full ml-8"} top-1/2 -translate-y-1/2`}>
                <ScrollCard 
                  mobileEnabled={true}
                  staggerDelay={staggerDelay}
                  startOffset="start end"
                  endOffset={endOffset}
                >
                  <TimelineCard step={step} index={index} />
                </ScrollCard>
              </div>
            </div>
          );
        })}
      </div>

      <div className={`${styles.timelineMobile} flex flex-col items-center gap-[14px]`}>
        {steps.map((step, index) => {
          const staggerDelay = Math.min(0.8, index * 0.25);
          const endOffset = "start 0.4";
          
          return (
            <ScrollCard 
              key={index} 
              mobileEnabled={true}
              staggerDelay={staggerDelay}
              startOffset="start end"
              endOffset={endOffset}
            >
              <TimelineCard step={step} index={index} />
            </ScrollCard>
          );
        })}
      </div>
    </>
  );
}


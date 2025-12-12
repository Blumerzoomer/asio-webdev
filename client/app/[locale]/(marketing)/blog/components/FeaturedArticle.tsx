"use client";

import Image from "next/image";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import styles from "../styles/BlogPageContent.module.css";

interface FeaturedArticleProps {
  date: string;
  category: string;
  title: string;
  description: string;
  buttonText: string;
}

export default function FeaturedArticle({
  date,
  category,
  title,
  description,
  buttonText,
}: FeaturedArticleProps) {
  const { elementRef, isVisible } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
    triggerOnce: true,
  });

  return (
    <article
      ref={elementRef}
      className={`w-full max-w-[1100px] rounded-[29.343px] border border-[#E5E7EB] bg-white flex flex-col md:flex-row overflow-hidden ${styles.articleCard} ${isVisible ? styles.articleCardVisible : ""}`}
    >
      <div className={`w-full md:w-[550px] h-[180px] sm:h-[220px] md:h-[350px] rounded-t-[28px] md:rounded-l-[28px] md:rounded-tr-none opacity-80 shrink-0 ${styles.gradientBackground} ${styles.funnelContainer}`}>
        <div className={styles.funnelBlockLarge}></div>
        <div className={styles.funnelConnector1}></div>
        <div className={styles.funnelBlockMedium}></div>
        <div className={styles.funnelConnector2}></div>
        <div className={styles.funnelBlockSmall}></div>
      </div>
      <div className="flex-1 flex flex-col p-4 sm:p-5 md:p-6 lg:p-8 min-h-[220px] sm:min-h-[260px] md:min-h-[350px]">
        <div className="flex items-center gap-2 flex-wrap shrink-0 mb-2 sm:mb-3">
          <Image
            src="/images/icons/calendar-tick.svg"
            alt="Calendar"
            width={16}
            height={16}
            className="w-4 h-4 shrink-0"
          />
          <p className="text-[#1F2937] font-sf text-[11px] sm:text-[12px] md:text-[12.838px] font-[590] leading-4 md:leading-[18.339px]">
            {date}
          </p>
          <span className="text-[#8B5CF6] font-sf text-[11px] sm:text-[12px] md:text-[12.838px] font-bold leading-4 md:leading-[18.339px]">
            • {category}
          </span>
        </div>

        <hgroup className="flex flex-col gap-2 sm:gap-3 md:gap-[15px] mb-3 sm:mb-4 md:mb-6 flex-1">
          <h4 className="text-[#111827] font-sf text-[18px] sm:text-[20px] md:text-[24px] lg:text-[33.011px] font-[760] leading-5 sm:leading-6 md:leading-7 lg:leading-[36.679px] line-clamp-2">
            {title}
          </h4>
          <p className="text-[#1F2937] font-sf text-[12px] sm:text-[13px] md:text-[14px] lg:text-[16.505px] font-[510] leading-4 sm:leading-5 md:leading-[22px] lg:leading-[26.821px] line-clamp-3">
            {description}
          </p>
        </hgroup>

        <div className="shrink-0 mt-auto">
          <button
            className={`w-full sm:w-auto md:w-[135.712px] h-10 sm:h-[42px] md:h-[44.015px] rounded-[9168.784px] bg-[#D4A8FF] text-white text-center font-sf text-[13px] md:text-[14.672px] font-bold leading-5 md:leading-[22.007px] hover:opacity-90 transition-opacity ${styles.readMoreButton}`}
          >
            {buttonText}
          </button>
        </div>
      </div>
    </article>
  );
}


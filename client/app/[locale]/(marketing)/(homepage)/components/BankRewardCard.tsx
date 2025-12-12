"use client";

import Image from "next/image";
import styles from "../styles/HomePage.module.css";
import { useSlideInAnimation } from "../hooks/useSlideInAnimation";

export interface BankRewardCardProps {
  icon: string;
  title: string;
  description: string[];
}

export default function BankRewardCard({ icon, title, description }: BankRewardCardProps) {
  const [cardRef, isVisible] = useSlideInAnimation<HTMLElement>({
    threshold: 0.1,
    rootMargin: "0px",
  });

  return (
    <article
      ref={cardRef}
      className={`${styles.bankRewardCard} ${isVisible ? styles.bankRewardCardVisible : styles.bankRewardCardHidden}`}
    >
      <div className={styles.bankRewardCardHeader}>
        <div className={styles.bankRewardCardHeaderContent}>
          <div className={styles.bankRewardCardIconWrapper}>
            <Image src={icon} alt={title} width={36} height={36} className={styles.bankRewardCardIcon} />
          </div>
          <h4 className={styles.bankRewardCardTitle}>{title}</h4>
        </div>
        <div className={styles.bankRewardCardChip}>
          <Image src="/images/icons/bank-card-background.svg" alt="" width={78} height={61} className={styles.bankRewardCardChipImage} />
        </div>
      </div>
      <div className={styles.bankRewardCardDescription}>
        {description.map((line, index) => (
          <p key={index} className={styles.bankRewardCardText}>{line}</p>
        ))}
      </div>
    </article>
  );
}

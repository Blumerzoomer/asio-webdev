"use client";

import { useRef } from "react";
import Image from "next/image";
import BankRewardCard from "./BankRewardCard";
import { BankReward } from "../types/types";
import styles from "../styles/HomePage.module.css";
import { useSlideInAnimation } from "../hooks/useSlideInAnimation";

export interface BankRewardsSectionProps {
  rewards: BankReward[];
}

export default function BankRewardsSection({ rewards }: BankRewardsSectionProps) {
  const [bankCardRef, isBankCardVisible] = useSlideInAnimation<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: "0px",
  });

  return (
    <div className={styles.bankRewardsGrid}>
      {rewards.map((reward, index) => (
        <BankRewardCard key={index} icon={reward.icon} title={reward.title} description={reward.description} />
      ))}
      <div
        ref={bankCardRef}
        className={`${styles.bankCardContainer} ${isBankCardVisible ? styles.bankCardVisible : styles.bankCardHidden}`}
      >
        <Image src="/images/icons/bank-card.svg" alt="Bank Card" width={515} height={330} className={styles.bankCardImage} />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import styles from "./BankPage.module.css";
import bgAsio from "./image/bg-asio-card.png";
import asioCard from "./image/asio-card.png";
import bgMore from "./image/bg-more-bank.png";
import cardWrapper from "./image/card-wrapper.svg";
import FAQ from "@/components/faq/FAQ";
import { FAQ_CONTENT } from "@/constants/faq-content";
import HeroSection from "./components/HeroSection/HeroSecton";

type BankTranslations = {
  moreTitlePrefix?: string;
  moreTitleHighlight?: string;
  moreTitleSuffix?: string;
  moreSubtitle?: string;
  cardTitle?: string;
  walletBalanceLabel?: string;
  walletBalanceValue?: string;
  featureThresholdsTitle?: string;
  featureThresholdsText?: string;
  featureGrowthTitle?: string;
  featureGrowthText?: string;
  featureMasteryTitle?: string;
  featureMasteryText?: string;
  bottomText?: string;
  numbersTitle?: string;
  numbersText?: string;
  decisionsTitle?: string;
  decisionsText?: string;
  earnTitle?: string;
  earnText?: string;
  cardSectionTitlePrefix?: string;
  cardSectionTitleHighlight?: string;
  cardSectionSubtitle?: string;
  comingSoon?: string;
  subtitle?: string;
};

type Props = {
  t: BankTranslations;
};

export default function BankPageContent({ t }: Props) {
  useEffect(() => {
    // Ensure we're in the browser and component is mounted
    if (typeof window === "undefined") return;
    
    document.body.classList.add("bank-page");
    document.documentElement.classList.add("bank-page");
    
    return () => {
      document.body.classList.remove("bank-page");
      document.documentElement.classList.remove("bank-page");
    };
  }, []);

  const cardVariants = useMemo(
    () => ({
      hidden: { opacity: 0, x: 60 },
      visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, ease: "easeOut" as const },
      },
    }),
    []
  );

  const barVariants = useMemo(
    () => ({
      hidden: { opacity: 0, scaleX: 0.9 },
      visible: {
        opacity: 1,
        scaleX: 1,
        transition: { duration: 1.0, ease: "easeOut" as const },
      },
    }),
    []
  );

  return (
    <>
      <HeroSection />
      <section
        className={styles.moreSection}
        style={{ backgroundImage: `url(${bgMore.src})` }}
      >
        <hgroup className="flex flex-col gap-[67px]">
          <h2 className={styles.moreTitle}>
            {t.moreTitlePrefix || "More than a"} <span className={styles.moreGradient}>{t.moreTitleHighlight || "Bank"}</span> {t.moreTitleSuffix || "account"}
          </h2>
          <p className={styles.moreSubtitle}>{t.moreSubtitle || "It’s a modern online wallet created for entrepreneurs, freelancers, and business owners."}</p>
        </hgroup>

        <section className="flex flex-row">
          <article className={styles.moreCard}>
            <div className={styles.iconBox}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="20"
                viewBox="0 0 22 20"
                fill="none"
              >
                <path
                  d="M21 10H17L14 19L8 1L5 10H1"
                  stroke="#C084FC"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <h2
                className="
                    text-center 
                    font-sfpro 
                    text-[24px] 
                    font-bold 
                    leading-normal
                    bg-[linear-gradient(90deg,#FFF_0%,#D8B4FE_100%)]
                    bg-clip-text 
                    text-transparent
                "
              >
                {t.cardTitle || "Bank on Growth"}
              </h2>
            </div>

            <motion.div
              className={styles.innerCard}
              style={{ backgroundImage: `url(${cardWrapper.src})` }}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className={styles.innerContent}>
                <div>
                  <p className={styles.label}>{t.walletBalanceLabel || "Wallet Balance"}</p>
                  <p className={styles.innerTitle}>{t.walletBalanceValue || "2,450 ASIO"}</p>
                </div>
                <div style={{ display: "flex", gap: "8px", justifyContent: "space-between" }}>
                  <span className={styles.barLarge}></span>
                  <span className={styles.barSmall}></span>
                </div>
                <div className={styles.barBottom}></div>
              </div>
            </motion.div>

            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureThresholdsTitle || "Thresholds & Milestones"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureThresholdsText || "Advertising spend thresholds and campaign launch milestones."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureGrowthTitle || "Growth Targets"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureGrowthText || "Lead generation growth and hitting sales targets."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureMasteryTitle || "ASIO Mastery"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureMasteryText || "Unlock membership levels through consistent activity."}</p>
                </div>
              </li>
            </ul>
          </article>

          <article className={styles.moreCard}>
            <div className={styles.iconBox}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="20"
                viewBox="0 0 22 20"
                fill="none"
              >
                <path
                  d="M21 10H17L14 19L8 1L5 10H1"
                  stroke="#C084FC"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <h2
                className="
                    text-center 
                    font-sfpro 
                    text-[24px] 
                    font-bold 
                    leading-normal
                    bg-[linear-gradient(90deg,#FFF_0%,#D8B4FE_100%)]
                    bg-clip-text 
                    text-transparent
                "
              >
                {t.cardTitle || "Bank on Growth"}
              </h2>
            </div>

            <div
              className={styles.innerCardSmall}
              style={{ backgroundImage: `url(${cardWrapper.src})` }}
            >
              <div className={styles.rewardRow}>
                <span className={styles.checkBadge}>
                  <svg
                    width="7"
                    height="5"
                    viewBox="0 0 7 5"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M-4.43757e-05 2.57104L0.539728 2.01707L2.41473 3.86366L6.29257 2.18153e-05L6.84655 0.553999L2.41473 4.97161L-4.43757e-05 2.57104Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <motion.div
                  className={styles.rewardBar}
                  style={{ transformOrigin: "left center" }}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                />
              </div>
              <div className={styles.rewardRow}>
                <span className={styles.checkBadge}>
                  <svg
                    width="7"
                    height="5"
                    viewBox="0 0 7 5"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M-4.43757e-05 2.57104L0.539728 2.01707L2.41473 3.86366L6.29257 2.18153e-05L6.84655 0.553999L2.41473 4.97161L-4.43757e-05 2.57104Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <div className={styles.rewardBarOuter}>
                  <motion.div
                    className={styles.rewardBarFill}
                    style={{ transformOrigin: "left center" }}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                  />
                </div>
              </div>
              <div className={styles.rewardRow}>
                <span
                  className={styles.checkBadge}
                  style={{ width: 16, height: 16, borderRadius: 8, border: "1px solid #555" }}
                ></span>
                <div className={styles.rewardBarOuter}>
                  <motion.div
                    className={styles.rewardBarFill}
                    style={{ width: "40%", transformOrigin: "left center" }}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                  />
                </div>
              </div>
            </div>

            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureThresholdsTitle || "Thresholds & Milestones"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureThresholdsText || "Advertising spend thresholds and campaign launch milestones."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureGrowthTitle || "Growth Targets"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureGrowthText || "Lead generation growth and hitting sales targets."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.featureMasteryTitle || "ASIO Mastery"}</p>
                  </div>
                  <p className={styles.featureText}>{t.featureMasteryText || "Unlock membership levels through consistent activity."}</p>
                </div>
              </li>
            </ul>
            <div className={styles.bottomNote}>
              <p className={styles.bottomText}>{t.bottomText || "The more consistent your activity, the more you unlock."}</p>
            </div>
          </article>

          <article className={styles.moreCard}>
            <div className={styles.iconBox}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="8"
                height="6"
                viewBox="0 0 8 6"
                fill="none"
              >
                <path
                  d="M1 3L3 5L7 1"
                  stroke="#C084FC"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <h2
                className="
                    text-center 
                    font-sfpro 
                    text-[24px] 
                    font-bold 
                    leading-normal
                    bg-[linear-gradient(90deg,#FFF_0%,#D8B4FE_100%)]
                    bg-clip-text 
                    text-transparent
                "
              >
                {t.cardTitle || "Bank on Growth"}
              </h2>
            </div>

            <div
              className={styles.innerCardSmall}
              style={{ backgroundImage: `url(${cardWrapper.src})`, height: "200px" }}
            >
              <div className={styles.barStack}>
                {[44.39, 74, 59.19, 103.59, 88.8, 158.19].map((h, idx) => (
                  <motion.div
                    key={idx}
                    className={styles.barStackItem}
                    style={{ height: `${h}px`, transformOrigin: "left center" }}
                    variants={barVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.4 }}
                  />
                ))}
              </div>
            </div>

            <ul className={styles.featuresList}>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.numbersTitle || "Know your numbers"}</p>
                  </div>
                  <p className={styles.featureText}>{t.numbersText || "Manage spending, see cost per lead, per meeting, per purchase."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.decisionsTitle || "Make smarter decisions"}</p>
                  </div>
                  <p className={styles.featureText}>{t.decisionsText || "Full visibility over your financial activity."}</p>
                </div>
              </li>
              <li className={styles.featureItem}>
                <span className={styles.dot}></span>
                <div>
                  <div className={styles.featureHeader}>
                    <p className={styles.featureTitle}>{t.earnTitle || "Earn as you grow"}</p>
                  </div>
                  <p className={styles.featureText}>{t.earnText || "Unlock membership levels through consistent activity."}</p>
                </div>
              </li>
            </ul>
          </article>
        </section>
      </section>

      <section className={styles.page}>
        <div
          className={styles.cardBg}
          style={{ backgroundImage: `url(${bgAsio.src})` }}
        >
          <h1 className={styles.title}>
            {t.cardSectionTitlePrefix || "ASIO"} <span className={styles.gradient}>{t.cardSectionTitleHighlight || "Card"}</span>
          </h1>
          <p className={styles.subtitle}>{t.cardSectionSubtitle || "Credit Line for Growth"}</p>
          <p className={styles.coming}>{t.comingSoon || "Coming soon"}</p>
          <div className={styles.cardImage}>
            <img
              src={asioCard.src}
              alt="Asio Card"
            />
          </div>
        </div>
      </section>

      <section className="mt-[100px] mb-[100px]">
        <FAQ items={FAQ_CONTENT.ASIO_BANK} />
      </section>
    </>
  );
}

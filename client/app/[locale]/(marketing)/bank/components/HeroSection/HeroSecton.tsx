"use client";

import Image from "next/image";
import styles from "./HeroSection.module.css";
import heroArrows from "../../image/heroArrows.png";
import HeroImg from "../../image/HeroImg.png";
import heroImgMobile from "../../image/HeroImg.png";

export default function HeroSection() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContainer}>
        <Image
          src={heroArrows}
          alt="Hero Arrows"
          className={styles.heroArrows}
          priority
        />

        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Your <span className={styles.heroSpan}>Growth Partner</span> in Business
          </h1>
          <p className={styles.heroSubtitle}>Be the first to experience the ASIO Card</p>
          <p className={styles.heroParagraph}>We’re creating a bank that doesn’t just hold your money it fuels your growth.</p>
        </div>

        <Image
          src={HeroImg}
          alt="Bank Dashboard"
          className={styles.dashboardImage}
          priority
        />

        <Image
          src={heroImgMobile}
          alt="Bank Dashboard Mobile"
          className={styles.imgMobileOnly}
          priority
        />

        <button className={styles.heroButton}>Join The Wait List</button>
      </div>
    </section>
  );
}

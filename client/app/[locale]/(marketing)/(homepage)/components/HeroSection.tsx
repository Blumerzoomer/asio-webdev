import Image from "next/image";
import CTAButton from "@/components/ui/ctabutton/CTAButton";
import styles from "../styles/HomePage.module.css";
import { HeroSectionProps } from "../types/types";

export default function HeroSection({
  title1,
  title2,
  title3,
  title4,
  subtitle1,
  subtitle2,
  cta,
}: HeroSectionProps) {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroContent}>
        <div className={styles.heroText}>
          <h1 className={styles.heroHeading}>
            <span className={styles.heroGradientText}>{title1}</span>
            <span className={styles.heroNormalText}> {title2}</span>
            <br />
            <span className={styles.heroGradientText}>{title3}</span>
            <span className={styles.heroNormalText}> {title4}</span>
          </h1>
          <div className={styles.heroSubheading}>
            <p>{subtitle1}</p>
            <p>{subtitle2}</p>
          </div>
          <CTAButton>{cta}</CTAButton>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imageGlow} />
          <Image
            src="/images/illustrations/asio-vibe.svg"
            alt="Asio Dashboard"
            width={800}
            height={600}
            className={styles.dashboardImg}
            priority
          />
        </div>
      </div>
    </section>
  );
}

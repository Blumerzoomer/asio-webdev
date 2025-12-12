import Image from "next/image";
import ContentBox from "@/components/ui/contentbox/ContentBox";
import styles from "../styles/HomePage.module.css";
import { MarketingEngineSectionProps } from "../types/types";

export default function MarketingEngineSection({
  title,
  titleHighlight,
  titleEnd,
  subtitle,
  step1Title,
  step1Subtitle,
  step2Title,
  step2Subtitle,
  step3Title,
  step3Subtitle,
}: MarketingEngineSectionProps) {
  return (
    <section
      className={`w-full mx-auto p-4 md:p-8 my-6 md:my-12 ${styles.vibeSection}`}
    >
      <div className={styles.vibeContent}>
        <div className="flex flex-row justify-center">
          <h2 className="font-bold text-[28px] md:text-[49px] leading-[36px] md:leading-[69px] tracking-[-1.96px] text-black text-center px-4">
            {title}{" "}
            <span className={styles.marketingEngineGradient}>
              {titleHighlight}
            </span>{" "}
            {titleEnd}
          </h2>
        </div>

        <div className="mt-8 md:mt-[90px]">
          <p className="max-w-[970px] text-center font-normal text-[18px] md:text-[42px] leading-[26px] md:leading-[67px] tracking-[-0.84px] text-black mx-auto mb-6 md:mb-12 px-4">
            {subtitle}
          </p>
          <div className="max-w-[1200px] mx-auto flex flex-col gap-6 md:gap-8 mt-6 md:mt-12">
            <div className="flex flex-col md:grid md:grid-cols-[340px_1fr] gap-6 md:gap-8">
              <ContentBox className="w-full md:w-[340px] h-[200px] md:h-[260px] flex flex-col items-center justify-center">
                <Image
                  src="/images/features/coin.svg"
                  alt="Coin"
                  width={120}
                  height={120}
                  className="md:w-[140px] md:h-[140px]"
                />
              </ContentBox>

              <ContentBox className="flex flex-col justify-center px-6 md:px-12">
                <h3 className={styles.contentBoxTitle}>{step1Title}</h3>
                <p className={styles.contentBoxSubtitle}>{step1Subtitle}</p>
              </ContentBox>
            </div>

            <div className="flex flex-col md:grid md:grid-cols-[1fr_340px] gap-6 md:gap-8">
              <ContentBox className="flex flex-col justify-center px-6 md:px-12 order-2 md:order-1">
                <h3 className={styles.contentBoxTitle}>{step2Title}</h3>
                <p className={styles.contentBoxSubtitle}>{step2Subtitle}</p>
              </ContentBox>

              <ContentBox className="w-full md:w-[340px] h-[200px] md:h-[260px] flex flex-col items-center justify-center order-1 md:order-2">
                <Image
                  src="/images/features/robot.svg"
                  alt="Robot"
                  width={110}
                  height={150}
                  className="md:w-[130px] md:h-[180px]"
                />
              </ContentBox>
            </div>

            <div className="flex flex-col md:grid md:grid-cols-[340px_1fr] gap-6 md:gap-8">
              <ContentBox className="w-full md:w-[340px] h-[200px] md:h-[260px] flex flex-col items-center justify-center">
                <Image
                  src="/images/features/statistics.svg"
                  alt="Statistics"
                  width={160}
                  height={130}
                  className="md:w-[190px] md:h-[150px]"
                />
              </ContentBox>

              <ContentBox className="flex flex-col justify-center px-6 md:px-12">
                <h3 className={styles.contentBoxTitle}>{step3Title}</h3>
                <p className={styles.contentBoxSubtitle}>{step3Subtitle}</p>
              </ContentBox>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

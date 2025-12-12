import BenefitCard from "@/components/ui/benefitcard/BenefitCard";
import { BENEFIT_ICON_BACKGROUNDS, BENEFIT_ICON_SIZES, MESSAGING_BUNDLE_ICON_BACKGROUNDS, MESSAGING_BUNDLE_ICON_SIZES } from "../constants/benefits";
import styles from "../styles/ProgramPage.module.css";

interface ProgramBenefitsProps {
  benefits: any[];
  title: string;
  isMessagingBundle?: boolean;
}

export default function ProgramBenefits({ benefits, title, isMessagingBundle = false }: ProgramBenefitsProps) {
  const iconBackgrounds = isMessagingBundle ? MESSAGING_BUNDLE_ICON_BACKGROUNDS : BENEFIT_ICON_BACKGROUNDS;
  const iconSizes = isMessagingBundle ? MESSAGING_BUNDLE_ICON_SIZES : BENEFIT_ICON_SIZES;

  return (
    <section className={styles.thirdSection}>
      <div>
        <h4 className="font-bold text-[26.6765px] leading-9 text-[#0F172A]">
          {title}
        </h4>
      </div>
      <div className={styles.benefitsGrid}>
        {benefits.map((benefit: any, index: number) => {
          const iconSize = iconSizes[index] || { width: 50, height: 50 };
          
          return (
            <BenefitCard
              key={index}
              icon={`/images/mastery/getting/get-icon-${index + 1}.svg`}
              iconAlt={benefit.title}
              iconWidth={iconSize.width}
              iconHeight={iconSize.height}
              title={benefit.title}
              description={benefit.description}
              iconBackground={iconBackgrounds[index]}
            />
          );
        })}
      </div>
    </section>
  );
}


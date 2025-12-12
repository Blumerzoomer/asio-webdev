import styles from "../styles/HomePage.module.css";
import { communityItems } from "../const";
import InsuranceBrokersIcon from "./icons/InsuranceBrokersIcon";
import RealEstateBrokersIcon from "./icons/RealEstateBrokersIcon";
import IndependentConsultantsIcon from "./icons/IndependentConsultantsIcon";
import BusinessCoachesIcon from "./icons/BusinessCoachesIcon";
import SoftwareSaaSIcon from "./icons/SoftwareSaaSIcon";
import SpasBeautySalonsIcon from "./icons/SpasBeautySalonsIcon";
import NetworkMLMIcon from "./icons/NetworkMLMIcon";
import { CommunitySectionProps } from "../types/types";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  insurance: InsuranceBrokersIcon,
  realEstate: RealEstateBrokersIcon,
  independent: IndependentConsultantsIcon,
  business: BusinessCoachesIcon,
  software: SoftwareSaaSIcon,
  spas: SpasBeautySalonsIcon,
  network: NetworkMLMIcon,
};

export default function CommunitySection({
  title,
  titleHighlight,
  subtitle,
  footer,
  footerHighlight,
}: CommunitySectionProps) {
  return (
    <section
      className={`w-full max-w-[1180px] mx-auto my-12 ${styles.communitySection}`}
    >
      <div className={styles.communityContent}>
        <h2 className={styles.communityTitle}>
          {title}{" "}
          <span className={styles.communityTitleHighlight}>
            {titleHighlight}
          </span>
        </h2>
        <p className={styles.communitySubtitle}>{subtitle}</p>
        <div className={styles.communityGrid}>
          {communityItems.map((item, index) => {
            const IconComponent = iconMap[item.iconKey];
            return (
              <div
                key={item.label}
                className={`${styles.communityCard} ${
                  index === communityItems.length - 1
                    ? styles.communityCardFull
                    : ""
                }`}
              >
                {IconComponent && <IconComponent className="text-current" />}
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
        <p className={styles.communityFooter}>
          {footer}{" "}
          <span className={styles.communityFooterHighlight}>
            {footerHighlight}
          </span>
        </p>
      </div>
    </section>
  );
}

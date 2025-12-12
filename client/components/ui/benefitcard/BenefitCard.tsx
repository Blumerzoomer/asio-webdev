import Image from "next/image";
import styles from "./styles/BenefitCard.module.css";

interface IProps {
  icon: string;
  iconAlt: string;
  iconWidth?: number;
  iconHeight?: number;
  title: string;
  description: string;
  iconBackground?: string;
}

export default function BenefitCard({ 
  icon, 
  iconAlt, 
  iconWidth = 50, 
  iconHeight = 50,
  title, 
  description,
  iconBackground
}: IProps) {
  return (
    <div className={styles.card}>
      <div 
        className={styles.iconContainer}
        style={iconBackground ? { background: iconBackground } : undefined}
      >
        <Image 
          src={icon} 
          alt={iconAlt} 
          width={iconWidth} 
          height={iconHeight}
        />
      </div>
      <div className={styles.content}>
        <h4 className={styles.title}>{title}</h4>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
}


import React from "react";
import Image from "next/image";
import styles from "../styles/VibePage.module.css";

type IntegrationCardProps = {
  icon: string;
  title: string;
  description: string;
  width?: string;
  height?: string;
  backgroundColor?: string;
  borderColor?: string;
  className?: string;
};

export const IntegrationCard: React.FC<IntegrationCardProps> = ({
  icon,
  title,
  description,
  width,
  height,
  backgroundColor,
  borderColor,
  className = "",
}) => {
  return (
    <article
      className={`${styles.integrationCard} ${className}`}
      style={{
        width,
        height,
        backgroundColor,
        borderColor: borderColor ? borderColor : undefined,
        border: borderColor ? `1px solid ${borderColor}` : undefined,
      }}
    >
      <div className={styles.integrationIconContainer}>
        <Image src={icon} alt="" width={19} height={19} unoptimized />
      </div>
      <hgroup className={styles.integrationContent}>
        <h4 className={styles.integrationTitle}>{title}</h4>
        <p className={styles.integrationDescription}>{description}</p>
      </hgroup>
    </article>
  );
};


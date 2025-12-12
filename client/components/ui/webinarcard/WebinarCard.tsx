import React from 'react';
import Image from 'next/image';
import styles from './styles/WebinarCard.module.css';

export interface WebinarCardProps {
  icon: string;
  title: string;
  badge?: string;
  variant?: 'purple' | 'blue' | 'green';
}

export const WebinarCard: React.FC<WebinarCardProps> = ({
  icon,
  title,
  badge = 'Coming Soon',
  variant = 'purple',
}) => {
  const variantClass = {
    purple: styles.purple,
    blue: styles.blue,
    green: styles.green,
  }[variant];

  return (
    <article className={`${styles.webinarCard} ${variantClass}`}>
      <div className={styles.iconContainer}>
        <Image 
          src={icon} 
          alt={title} 
          width={42} 
          height={42}
        />
      </div>
      <div className={styles.content}>
        <h4 className={styles.webinarTitle}>{title}</h4>
        <span className={styles.webinarBadge}>{badge}</span>
      </div>
    </article>
  );
};





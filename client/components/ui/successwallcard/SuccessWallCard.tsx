import React from 'react';
import styles from './styles/SuccessWallCard.module.css';

export interface SuccessWallCardProps {
  iconColor?: string;
  iconText?: string;
  iconTextColor?: string;
  title: string;
  badge: string;
  description: string;
}

export const SuccessWallCard: React.FC<SuccessWallCardProps> = ({
  iconColor = '#FFD4BF',
  iconText = '',
  iconTextColor,
  title,
  badge,
  description,
}) => {
  return (
    <article className={`${styles.successWallArticle} flex flex-row gap-[14px] items-center`}>
      <div 
        className={styles.successWallIcon}
        style={{ 
          background: iconColor,
          color: iconTextColor 
        }}
      >
        {iconText}
      </div>
      <div>
        <h5 className={styles.successWallCardTitle}>{title}</h5>
        <span className={styles.successWallCardBadge}>{badge}</span>
        <p className={styles.successWallCardDescription}>{description}</p>
      </div>
    </article>
  );
};


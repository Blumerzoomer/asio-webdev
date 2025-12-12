import React from 'react';
import styles from './styles/TestimonialCard.module.css';

export interface TestimonialCardProps {
  iconLetter: string;
  name: string;
  period: string;
  highlight: string;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({
  iconLetter,
  name,
  period,
  highlight,
}) => {
  return (
    <div className={styles.testimonialCard}>
      <div className={styles.testimonialIcon}>
        <div className={styles.iconCircle}>{iconLetter}</div>
      </div>
      <div className={styles.testimonialContent}>
        <h5 className={styles.testimonialName}>{name}</h5>
        <p className={styles.testimonialPeriod}>{period}</p>
        <span className={styles.testimonialHighlight}>{highlight}</span>
      </div>
    </div>
  );
};





import React from 'react';
import Image from 'next/image';
import styles from './styles/MiniProgramCard.module.css';

export interface MiniProgramCardProps {
  title: string;
  description: string;
  duration: string;
  features: string[];
  featuresTitle?: string;
  icon?: string;
  buttonText?: string;
  variant?: 'default' | 'variant1' | 'variant2' | 'variant3' | 'variant4' | 'variant5' | 'variant6' | 'variant7' | 'variant8' | 'variant9';
  backgroundColor?: string;
  textColor?: string;
  badgeColor?: string;
  badgeTextColor?: string;
  dotColor?: string;
}

export default function MiniProgramCard({
  title,
  description,
  duration,
  features,
  featuresTitle,
  icon,
  buttonText,
  variant = 'default',
  backgroundColor,
  textColor,
  badgeColor,
  badgeTextColor,
  dotColor = '#3B82F6',
}: MiniProgramCardProps) {
  const cardStyles = {
    backgroundColor: backgroundColor,
    color: textColor,
  };

  const badgeStyles = {
    backgroundColor: badgeColor || '#F3F4F6',
    color: badgeTextColor || '#000000',
  };

  return (
    <article className={`${styles.card} ${styles[variant]}`} style={cardStyles}>
      {icon && (
        <div className={styles.iconContainer}>
          <Image src={icon} alt={title} width={24} height={24} />
        </div>
      )}
      <div className={styles.header}>
        <hgroup className={styles.titleGroup}>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.description}>{description}</p>
        </hgroup>
        <div className={styles.badge} style={badgeStyles}>
          <p className={styles.badgeText}>{duration}</p>
        </div>
      </div>
      <div className={styles.features}>
        {featuresTitle && (
          <h4 className={styles.featuresTitle}>{featuresTitle}</h4>
        )}
        <ul className={styles.featuresList}>
          {features.map((feature, index) => (
            <li key={index} className={styles.featureItem}>
              <span 
                className={styles.featureDot}
                style={{ backgroundColor: dotColor }}
              />
              <span className={styles.featureText}>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      {buttonText && (
        <div className={styles.buttonContainer}>
          <button 
            className={`${styles.button} flex items-center justify-center gap-2 text-white font-bold text-[13px]`}
            style={variant === 'variant1' ? {
              width: '220px',
              height: '46px',
              background: 'linear-gradient(180deg, #4F7FF9 0%, #6A8BEF 100%)',
              boxShadow: '0px 25px 50px rgba(76,117,255,0.45), inset 12px 50px 35px rgba(255,255,255,0.05), inset 8px 35px 30px rgba(255,255,255,0.10), inset 5px 20px 20px rgba(255,255,255,0.25), inset 2px 12px 14px rgba(255,255,255,0.40), inset 0px 5px 10px rgba(255,255,255,0.50), inset -12px -50px 35px rgba(255,255,255,0.05), inset -8px -35px 30px rgba(255,255,255,0.10), inset -5px -20px 20px rgba(255,255,255,0.25), inset -2px -12px 14px rgba(255,255,255,0.40), inset 0px -5px 10px rgba(255,255,255,0.50)'
            } : variant === 'variant2' ? {
              width: '223px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #A855F7 0%, #9333EA 100%)',
              boxShadow: '0px 25px 50px rgba(147,51,234,0.31), inset 12px 50px 35px rgba(255,255,255,0.01), inset 8px 35px 30px rgba(255,255,255,0.08), inset 5px 20px 26px rgba(255,255,255,0.27), inset 2px 12px 20px rgba(255,255,255,0.46), inset 0px 5px 11px rgba(255,255,255,0.54), inset -12px -50px 35px rgba(255,255,255,0.01), inset -8px -35px 30px rgba(255,255,255,0.08), inset -5px -20px 26px rgba(255,255,255,0.27), inset -2px -12px 20px rgba(255,255,255,0.46), inset 0px -5px 11px rgba(255,255,255,0.54)',
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant3' ? {
              width: '223px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #0EA5B4 0%, #0891B2 100%)',
              boxShadow: `
                0px 25px 50px rgba(8,145,178,0.31),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant4' ? {
              width: '127px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #6366F1 0%, #4F46E5 100%)',
              boxShadow: `
                0px 25px 50px rgba(79,70,229,0.29),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant5' ? {
              width: '223px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #EF4444 0%, #DC2626 100%)',
              boxShadow: `
                0px 25px 50px rgba(220,38,38,0.31),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant6' ? {
              width: '223px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #FB923C 0%, #EA580C 100%)',
              boxShadow: `
                0px 25px 50px rgba(234,88,12,0.31),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant7' ? {
              width: '223px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #14B8A6 0%, #0D9488 100%)',
              boxShadow: `
                0px 25px 50px rgba(13,148,136,0.26),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant8' ? {
              width: '279px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #EC4899 0%, #DB2777 100%)',
              boxShadow: `
                0px 25px 50px rgba(219,39,119,0.24),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : variant === 'variant9' ? {
              width: '279px',
              height: '46px',
              borderRadius: '288.74px',
              background: 'linear-gradient(180deg, #6B7280 0%, #4B5563 100%)',
              boxShadow: `
                0px 25px 50px rgba(140,140,140,0.31),
                inset 12px 50px 35px rgba(255,255,255,0.01),
                inset 8px 35px 32px rgba(255,255,255,0.08),
                inset 5px 20px 27px rgba(255,255,255,0.27),
                inset 2px 12px 20px rgba(255,255,255,0.46),
                inset 0px 5px 11px rgba(255,255,255,0.54),
                inset -12px -50px 35px rgba(255,255,255,0.01),
                inset -8px -35px 32px rgba(255,255,255,0.08),
                inset -5px -20px 27px rgba(255,255,255,0.27),
                inset -2px -12px 20px rgba(255,255,255,0.46),
                inset 0px -5px 11px rgba(255,255,255,0.54)
              `,
              fontSize: '13px',
              fontWeight: 700
            } : undefined}
          >
            {buttonText.replace(' →', '')}
            <span style={{ fontSize: variant === 'variant2' || variant === 'variant3' || variant === 'variant4' || variant === 'variant5' || variant === 'variant6' || variant === 'variant7' || variant === 'variant8' || variant === 'variant9' ? '16px' : '20px', fontWeight: variant === 'variant2' || variant === 'variant3' || variant === 'variant4' || variant === 'variant5' || variant === 'variant6' || variant === 'variant7' || variant === 'variant8' || variant === 'variant9' ? 900 : 400 }}>→</span>
          </button>
        </div>
      )}
    </article>
  );
}


import React from 'react';
import Image from 'next/image';
import styles from './styles/PastWebinarCard.module.css';

export type WebinarStatus = 'free' | 'members';

export interface PastWebinarCardProps {
  status: WebinarStatus;
  title: string;
  description: string;
  videoPreviewBg?: string;
  videoUrl?: string;
}

export const PastWebinarCard: React.FC<PastWebinarCardProps> = ({
  status,
  title,
  description,
  videoPreviewBg,
  videoUrl,
}) => {
  const isFreeAccess = status === 'free';

  const handleActivate = () => {
    if (isFreeAccess && videoUrl) {
      window.open(videoUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <article className={styles.pastWebinarCard}>
      <div 
        className={`${styles.videoPreview} ${isFreeAccess ? styles.freeAccessPreview : styles.membersOnlyPreview}`}
        style={videoPreviewBg ? { background: videoPreviewBg } : undefined}
      >
        {isFreeAccess ? (
          <button
            className={styles.playButton}
            aria-label="Open webinar video"
            onClick={handleActivate}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleActivate();
              }
            }}
          >
            <Image 
              src="/images/webinars/play-button.svg" 
              alt="Play" 
              width={56} 
              height={56}
            />
          </button>
        ) : (
          <div className={styles.lockIconContainer}>
            <Image 
              src="/images/webinars/lock-icon.svg" 
              alt="Locked" 
              width={42} 
              height={42}
            />
          </div>
        )}
      </div>
      <div className={styles.cardContent}>
        <span className={isFreeAccess ? styles.freeAccessLabel : styles.membersOnlyLabel}>
          {isFreeAccess ? 'FREE ACCESS' : 'MEMBERS ONLY'}
        </span>
        <h5 className={styles.cardTitle}>{title}</h5>
        <p className={styles.cardDescription}>{description}</p>
      </div>
    </article>
  );
};


import Image from 'next/image';
import styles from '../styles/VibePage.module.css';

interface WhoItIsForCardProps {
  icon?: string;
  title: string;
  description: string;
}

export function WhoItIsForCard({ icon, title, description }: WhoItIsForCardProps) {
  return (
    <article className={styles.whoItIsForCard}>
      {icon && (
        <div className={styles.whoItIsForCardIcon}>
          <Image 
            src={icon} 
            alt="" 
            width={31} 
            height={28} 
            className={styles.whoItIsForCardIconImage}
            style={{ width: 'auto', height: 'auto' }}
            unoptimized
          />
        </div>
      )}
      <h4 className={styles.whoItIsForCardTitle}>{title}</h4>
      <p className={styles.whoItIsForCardDescription}>{description}</p>
    </article>
  );
}

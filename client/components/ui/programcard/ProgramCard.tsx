'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import styles from './styles/ProgramCard.module.css';
import Image from 'next/image';

interface IBackContent {
  priceTitle: string;
  price: string;
  programIcon: string;
  headingLine1Before: string;
  headingLine1Highlight: string;
  headingLine1After?: string;
  headingLine2Before?: string;
  headingLine2Highlight?: string;
  headingLine2After?: string;
  description: string;
  features: string[];
  checkIcon: string;
  buttonText: string;
  slug: string;
}

interface IProps {
  icon: string;
  alt: string;
  variant: 'lightspeed' | 'moneymachine' | 'goviral' | 'chatpro' | 'showtime';
  backContent: IBackContent;
  width?: number;
  height?: number;
  className?: string;
}

export default function ProgramCard({ icon, alt, variant, backContent, width = 440, height = 330, className }: IProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const router = useRouter();
  const params = useParams();
  const locale = params.locale;

  const handleToggle = () => {
    setIsFlipped(prev => !prev);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/${locale}/mastery/${backContent.slug}`);
  };

  return (
    <article 
      className={`${styles.cardWrapper} ${className || ''}`}
      onMouseEnter={handleToggle}
      onClick={handleToggle}
    >
      <div className={`${styles.cardInner} ${isFlipped ? styles.flipped : ''}`}>
        <section className={`${styles.card} ${styles.cardFront} ${styles[variant]}`}>
          <div className={styles.content}>
            <Image 
              src={icon} 
              alt={alt}
              width={width}
              height={height}
              className={styles.icon}
            />
          </div>
        </section>
        <section className={`${styles.card} ${styles.cardBack} ${styles[`${variant}Back`]}`}>
          <article className={styles.lightspeedBackContent}>
              <div className='flex items-center justify-between'>
                  <div className='flex flex-col gap-2.5'>
                      <h4>{backContent.priceTitle}</h4>
                      <span>{backContent.price}</span>
                  </div>
                  <div>
                      <Image 
                        src={backContent.programIcon} 
                        alt="Program Icon" 
                        width={75} 
                        height={75}
                      />
                  </div>
              </div>

              <>
              <div className={styles.headingWrapper}>
              <div className={styles.headingLine}>
              {backContent.headingLine1Before} <span>{backContent.headingLine1Highlight}</span> {backContent.headingLine1After || ''}
              </div> 
              <div className={styles.headingLine}>
              {backContent.headingLine2Before || ''} <span>{backContent.headingLine2Highlight || ''}</span> {backContent.headingLine2After || ''}
              </div>
              </div>
              <p>{backContent.description}</p>
              <ul>
                  {backContent.features.map((feature, index) => (
                    <li key={index}>
                      <Image 
                        src={backContent.checkIcon} 
                        alt="check" 
                        width={17} 
                        height={22}
                      />
                      {feature}
                    </li>
                  ))}
              </ul>
              <button onClick={handleButtonClick}>
              {backContent.buttonText}
              </button>
              </>

          </article>
        </section>
      </div>
    </article>
  );
}


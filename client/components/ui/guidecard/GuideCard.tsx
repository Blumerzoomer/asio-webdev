"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "./styles/GuideCard.module.css";

interface GuideCardProps {
  color: string;
  badgeBg: string;
  badge: string;
  title: string;
  className?: string;
  slug?: string;
}

export default function GuideCard({ color, badgeBg, badge, title, className, slug }: GuideCardProps) {
  const params = useParams();
  const locale = params.locale as string;
  
  const guideSlug = slug || title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const href = `/${locale}/guides/${guideSlug}`;

  return (
    <Link href={href} className={`${styles.guideCard} ${className || ""} ${styles.clickable}`}>
      <div 
        className={styles.colorSection}
        style={{ backgroundColor: color }}
      />
      <div className={styles.contentSection}>
        <span 
          className={styles.badge}
          style={{ backgroundColor: badgeBg }}
        >
          {badge}
        </span>
        <h4 className={styles.title}>{title}</h4>
      </div>
    </Link>
  );
}


"use client";

import Image from "next/image";
import { BlogPostCardProps } from "../types/types";
import styles from "../styles/BlogPostCard.module.css";

export default function BlogPostCard({
  category,
  date,
  title,
  description,
  linkText,
  icon,
  iconWidth = 80,
  iconHeight = 80,
  href = "#",
  variant = "blue1",
}: BlogPostCardProps) {
  return (
    <article className={styles.blogPostCard}>
      <div className={`${styles.iconContainer} ${styles[`iconContainer${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`}>
        {icon && (
          <Image
            src={icon}
            alt={category}
            width={iconWidth}
            height={iconHeight}
            className={styles.icon}
          />
        )}
      </div>
      <div className={styles.contentContainer}>
        <div className={styles.metaContainer}>
          <div className={`${styles.categoryBadge} ${styles[`categoryBadge${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`}>
            {category}
          </div>
          <small className={styles.date}>{date}</small>
        </div>
        <hgroup className={styles.textContent}>
          <h4 className={styles.title}>
            <a href={href} className={styles.titleLink}>
              {title}
            </a>
          </h4>
          <p className={styles.description}>{description}</p>
        </hgroup>
        <a href={href} className={`${styles.readLink} ${styles[`readLink${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`}>
          {linkText}
          <Image
            src="/images/icons/arrow-black.svg"
            alt=""
            width={13}
            height={11}
            className={`${styles.arrowIcon} ${styles[`arrowIcon${variant.charAt(0).toUpperCase() + variant.slice(1)}`]}`}
          />
        </a>
      </div>
    </article>
  );
}


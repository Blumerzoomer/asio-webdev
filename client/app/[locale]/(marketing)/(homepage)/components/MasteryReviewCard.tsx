import StarRating from "./StarRating";
import styles from "../styles/HomePage.module.css";

export interface MasteryReviewCardProps {
  name: string;
  rating: number;
  text: string;
  avatarUrl?: string;
}

export default function MasteryReviewCard({
  name,
  rating,
  text,
  avatarUrl,
}: MasteryReviewCardProps) {
  return (
    <article className={styles.masteryReviewArticle}>
      <div className={styles.masteryReviewCard}>
        <div
          className={styles.masteryReviewAvatar}
          style={avatarUrl ? { backgroundImage: `url(${avatarUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
        ></div>
        <div>
          <h4 className={styles.masteryReviewName}>{name}</h4>
          <div>
            <StarRating rating={rating} />
          </div>
        </div>
      </div>
      <p className={styles.masteryReviewText}>{text}</p>
    </article>
  );
}

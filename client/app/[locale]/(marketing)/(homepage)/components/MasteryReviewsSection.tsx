import MasteryReviewCard from "./MasteryReviewCard";
import styles from "../styles/HomePage.module.css";

interface Review {
  name: string;
  rating: number;
  text: string;
}

interface MasteryReviewsSectionProps {
  title: string;
  titleHighlight: string;
  reviews: Review[];
}

export default function MasteryReviewsSection({
  title,
  titleHighlight,
  reviews,
}: MasteryReviewsSectionProps) {
  return (
    <div className="mt-[84px] flex flex-col gap-[12px]">
      <div className={styles.masteryReviewsContainer}>
        <div className={styles.masteryReviewsTitle}>
          <span>{titleHighlight}</span> {title}
        </div>
      </div>
      <div className={styles.masteryReviewsWrapper}>
        {reviews.map((review, index) => (
          <MasteryReviewCard
            key={index}
            name={review.name}
            rating={review.rating}
            text={review.text}
          />
        ))}
      </div>
    </div>
  );
}

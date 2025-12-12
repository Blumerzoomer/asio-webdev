import Image from "next/image";
import styles from "../styles/HomePage.module.css";

interface MasteryLearnItem {
  text: string;
}

interface MasteryLearnSectionProps {
  title: string;
  titleHighlight: string;
  items: MasteryLearnItem[];
}

export default function MasteryLearnSection({
  title,
  titleHighlight,
  items,
}: MasteryLearnSectionProps) {
  return (
    <div className={styles.masteryCard}>
      <h2 className={styles.masteryCardTitle}>
        {title} <span className={styles.masteryCardTitleHighlight}>{titleHighlight}</span> You'll Learn to…
      </h2>

      <ul className={styles.masteryCardList}>
        {items.map((item, index) => (
          <li key={index} className={styles.masteryCardListItem}>
            <Image
              src="/images/icons/homepage-asio-icon.svg"
              alt="Asio Icon"
              width={40}
              height={40}
              className={styles.masteryCardListItemIcon}
            />
            <span>{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import styles from "../styles/HomePage.module.css";
import { BannerProps } from "../types/types";

export default function Banner({ bannerText }: BannerProps) {
  return (
    <aside className={`overflow-hidden relative ${styles.banner}`}>
      <div
        className={`flex whitespace-nowrap relative z-0 px-4 py-2 overflow-hidden h-full items-center ${styles.scrollContainer}`}
      >
        <div className="flex animate-scroll">
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
          <span className={`mr-40 ${styles.scrollText}`}>{bannerText}</span>
        </div>
      </div>
    </aside>
  );
}

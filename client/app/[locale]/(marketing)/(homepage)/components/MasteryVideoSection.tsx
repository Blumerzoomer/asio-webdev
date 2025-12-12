import VideoWithMonitorWrapper from "./VideoWithMonitorWrapper";
import styles from "../styles/HomePage.module.css";

interface MasteryVideoSectionProps {
  title: string;
  subtitle: string;
  text: string;
  videoSrc: string;
}

export default function MasteryVideoSection({
  title,
  subtitle,
  text,
  videoSrc,
}: MasteryVideoSectionProps) {
  return (
    <div className={styles.masteryImageCard}>
      <hgroup className="flex flex-col gap-[34px]">
        <h2 className={styles.masteryImageCardTitle}>{title}</h2>
        <p className={styles.masteryImageCardSubtitle}>{subtitle}</p>
      </hgroup>

      <VideoWithMonitorWrapper src={videoSrc} />

      <div>
        <p className={styles.masteryImageCardText}>{text}</p>
      </div>
    </div>
  );
}

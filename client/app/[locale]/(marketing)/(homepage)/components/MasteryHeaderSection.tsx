import styles from "../styles/HomePage.module.css";

export default function MasteryHeaderSection() {
  return (
    <div className="flex flex-col gap-[86px]">
      <h2 className={styles.masteryTitle}>
        Asio <span className={styles.masteryTitleHighlight}>Mastery</span>
      </h2>
      <div className={styles.masterySubtitle}>
        <p>Premier Online Programs Design to the top <span>1%</span> of the <span>1%</span></p>
        <p>Built to equip you with skills that generate long term results.</p>
      </div>
    </div>
  );
}

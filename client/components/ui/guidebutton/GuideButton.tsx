import styles from "./styles/GuideButton.module.css";

interface GuideButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
}

export default function GuideButton({ text = "View All Guides", onClick, className }: GuideButtonProps) {
  return (
    <button 
      className={`${styles.guideButton} ${className || ""}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}





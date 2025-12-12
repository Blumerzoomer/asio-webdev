import { TimelineStep } from "./Timeline";
import Image from "next/image";
import styles from "../styles/VibePage.module.css";

interface TimelineCardProps {
  step: TimelineStep;
  index?: number;
}

const ICONS = [
  "/images/icons/profile.svg",
  "/images/icons/track.svg",
  "/images/icons/message.svg",
  "/images/vibe/leads.svg",
  "/images/vibe/credits.svg",
];

export function TimelineCard({ step, index = 0 }: TimelineCardProps) {
  const iconIndex = index % ICONS.length;
  const iconSrc = ICONS[iconIndex];
  return (
    <div
      className={`${styles.timelineCard} ${styles.timelineCardMobile}`}
      style={{
        width: "370px",
        height: "177px",
        padding: "13px",
        background: "rgba(255, 255, 255, 0.5)",
        border: "1px solid rgba(255, 255, 255, 0.8)",
        boxShadow: "0px 20px 50px rgba(63, 81, 181, 0.08)",
        backdropFilter: "blur(10px)",
        borderRadius: "40px",
      }}
      >
        <div className="flex items-center justify-between">
          <div
            style={{
              width: "30px",
              height: "30px",
              fontWeight: 760,
              fontSize: "24px",
              lineHeight: "29px",
              fontFamily: '"SF Pro", sans-serif',
              background: "linear-gradient(93.54deg, #A476FF 0%, #6AAFFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {step.number}
          </div>

          <span
            style={{
              background: "#FFFFFF",
              boxShadow: "0px 9px 27px -9px rgba(139, 92, 246, 0.1)",
              borderRadius: "21.6px",
              width: "80px",
              height: "70px",
              minWidth: "80px",
              minHeight: "70px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Image src={iconSrc} alt="" width={40} height={40} className="object-contain" />
          </span>
        </div>

        <h3
          className="mb-2"
          style={{
            fontWeight: 700,
            fontSize: "20.8px",
            lineHeight: "25px",
            color: "#1C2A45",
          }}
        >
          {step.title}
        </h3>

        <p
          style={{
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "19px",
            color: "#1C2A45",
          }}
        >
          {step.description}
        </p>
    </div>
  );
}


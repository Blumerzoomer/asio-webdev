import Image from "next/image";
import styles from "../styles/HomePage.module.css";

interface VideoWithMonitorWrapperProps {
  src: string;
  poster?: string;
}

export default function VideoWithMonitorWrapper({
  src,
  poster,
}: VideoWithMonitorWrapperProps) {
  return (
    <div className={styles.videoMonitorContainer}>
      <div className={styles.videoMonitorWrapper}>
        <Image
          src="/images/icons/video-wrapper.svg"
          alt="Monitor frame"
          width={888}
          height={518}
          className={styles.monitorFrame}
        />
      </div>
      <video
        src={src}
        poster={poster}
        className={styles.videoMonitorVideo}
        controls
        preload="metadata"
        playsInline
      />
    </div>
  );
}


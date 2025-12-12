import React from "react";
import Image from "next/image";
import styles from "../styles/VibePage.module.css";

export const PulseCircle: React.FC = () => {
  return (
    <div className={styles.pulseCircleContainer}>
      <Image
        src="/images/vibe/circle.svg"
        alt=""
        width={180}
        height={180}
        unoptimized
        className={styles.pulseCircleImage}
      />
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="129"
        height="129"
        viewBox="0 0 129 129"
        fill="none"
        className={styles.pulseCircle1}
      >
        <g opacity="0.5" filter="url(#filter0_f_239_207)">
          <circle cx="64.5" cy="64.5" r="57" stroke="url(#paint0_linear_239_207)" strokeWidth="7" />
        </g>
        <defs>
          <filter
            id="filter0_f_239_207"
            x="0"
            y="0"
            width="129"
            height="129"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_239_207" />
          </filter>
          <linearGradient
            id="paint0_linear_239_207"
            x1="64.5"
            y1="125"
            x2="64.5"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8A60EF" />
            <stop offset="1" stopColor="#CA70EB" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="161"
        height="161"
        viewBox="0 0 161 161"
        fill="none"
        className={styles.pulseCircle2}
      >
        <g opacity="0.22" filter="url(#filter0_f_239_208)">
          <circle cx="80.5" cy="80.5" r="74.5" stroke="url(#paint0_linear_239_208)" strokeWidth="4" />
        </g>
        <defs>
          <filter
            id="filter0_f_239_208"
            x="0"
            y="0"
            width="161"
            height="161"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_239_208" />
          </filter>
          <linearGradient
            id="paint0_linear_239_208"
            x1="80.5"
            y1="4"
            x2="80.5"
            y2="157"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8A60EF" />
            <stop offset="1" stopColor="#CA70EB" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="187"
        height="187"
        viewBox="0 0 187 187"
        fill="none"
        className={styles.pulseCircle3}
      >
        <g opacity="0.15" filter="url(#filter0_f_239_210)">
          <circle cx="93.5" cy="93.5" r="89" stroke="url(#paint0_linear_239_210)" />
        </g>
        <defs>
          <filter
            id="filter0_f_239_210"
            x="0"
            y="0"
            width="187"
            height="187"
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
            <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_239_210" />
          </filter>
          <linearGradient
            id="paint0_linear_239_210"
            x1="93.5"
            y1="183"
            x2="93.5"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#8A60EF" />
            <stop offset="1" stopColor="#CA70EB" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};


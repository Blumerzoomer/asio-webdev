import Image from "next/image";
import styles from "./styles/ProMiniCard.module.css";

interface ProMiniCardProps {
  variant: "blue" | "green";
  icon: string;
  iconAlt: string;
  duration: string;
  title: string;
  titleMaxWidth?: number;
  description: string;
  features: string[];
  checkIcon: string;
}

export default function ProMiniCard({
  variant,
  icon,
  iconAlt,
  duration,
  title,
  titleMaxWidth = 270,
  description,
  features,
  checkIcon,
}: ProMiniCardProps) {
  const cardClass = variant === "green" ? styles.proMiniCardGreen : styles.proMiniCard;

  return (
    <article className={`${cardClass} px-4 md:px-[50px] pt-[10px] pb-[10px] md:pt-0 md:pb-0 flex flex-col justify-center gap-5 md:gap-[30px]`}>
      <div className="flex justify-between items-center">
        <div className="rounded-[16px] border border-white/20 bg-white/10 backdrop-blur-[6px] p-2 md:p-[13px]">
          <Image src={icon} alt={iconAlt} width={32} height={32} className="w-6 h-6 md:w-8 md:h-8" />
        </div>
        <div className="rounded-full border border-white/30 bg-white/20 flex items-center justify-center w-[35px] h-[22px] md:w-[40px] md:h-[26px]">
          <p className="text-white font-bold text-[10px] leading-[14px] md:text-[12px] md:leading-[16px] font-[SF Pro] text-center">
            {duration}
          </p>
        </div>
      </div>
      <hgroup className="flex flex-col gap-3 md:gap-[20px]">
        <h4
          className="font-sfpro font-bold text-[28px] leading-[32px] md:text-[36px] md:leading-[40px] text-white max-w-full md:max-w-none"
          style={{ maxWidth: `min(100%, ${titleMaxWidth}px)` }}
        >
          {title}
        </h4>
        <p className="font-sfpro font-normal text-[14px] leading-[22px] md:text-[16px] md:leading-[26px] text-white">
          {description}
        </p>
      </hgroup>
      <div className="w-full md:w-[450px] min-h-[330px] px-4 py-4 md:px-5 md:py-[25px] bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.1)] backdrop-blur-[2px] rounded-[12px] md:rounded-[16px] box-border mt-2.5">
        <h4 className="mb-3 md:mb-[15px] font-sfpro font-bold text-[11px] leading-[14px] md:text-[12px] md:leading-[16px] tracking-[0.6px] uppercase text-white">
          What you'll learn:
        </h4>
        <ul className="flex flex-col gap-3 md:gap-[15px]">
          {features.map((item, index) => (
            <li
              key={index}
              className="font-sfpro font-normal text-[13px] leading-[18px] md:text-[14px] md:leading-[20px] text-white flex items-center gap-2 md:gap-3"
            >
              <Image src={checkIcon} alt="check" width={16} height={16} className="w-3.5 h-3.5 md:w-4 md:h-4 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}


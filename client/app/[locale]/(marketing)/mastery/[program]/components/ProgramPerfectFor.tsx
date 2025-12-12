import Image from "next/image";
import { PERFECT_FOR_ICON_BACKGROUNDS, PERFECT_FOR_ICONS, PERFECT_FOR_ICON_SIZES, FULL_GROWTH_BUNDLE_PERFECT_FOR_ICON_BACKGROUNDS, FULL_GROWTH_BUNDLE_PERFECT_FOR_ICONS, FULL_GROWTH_BUNDLE_PERFECT_FOR_ICON_SIZES } from "../constants/benefits";
import styles from "../styles/ProgramPage.module.css";

interface ProgramPerfectForProps {
  items: any[];
  title: string;
  isFullGrowthBundle?: boolean;
}

export default function ProgramPerfectFor({ items, title, isFullGrowthBundle = false }: ProgramPerfectForProps) {
  const iconBackgrounds = isFullGrowthBundle ? FULL_GROWTH_BUNDLE_PERFECT_FOR_ICON_BACKGROUNDS : PERFECT_FOR_ICON_BACKGROUNDS;
  const icons = isFullGrowthBundle ? FULL_GROWTH_BUNDLE_PERFECT_FOR_ICONS : PERFECT_FOR_ICONS;
  const iconSizes = isFullGrowthBundle ? FULL_GROWTH_BUNDLE_PERFECT_FOR_ICON_SIZES : PERFECT_FOR_ICON_SIZES;

  return (
    <section className={styles.fourthSection}>
      <h4 className="font-bold text-[26.6765px] leading-9 text-[#0F172A]">
        {title}
      </h4>

      <ul className={styles.perfectForList}>
        {items.map((item: any, index: number) => {
          const iconSize = iconSizes[index] || { width: 44, height: 44 };
          
          return (
            <li key={index} className={styles.perfectForItem}>
              <div 
                className={styles.iconContainer}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '11114.085px',
                  background: iconBackgrounds[index],
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image 
                  src={icons[index]} 
                  alt={item.title} 
                  width={iconSize.width} 
                  height={iconSize.height}
                />
              </div>
              <div className={styles.textContainer}>
                <h5 className="font-bold text-[17.7843px] leading-[27px] text-[#0F172A]"
                >{item.title}</h5>
                <p className="font-normal text-[15.5613px] leading-[22px] text-black"
                >{item.description}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}


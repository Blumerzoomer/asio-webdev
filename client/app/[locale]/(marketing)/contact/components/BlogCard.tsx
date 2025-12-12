import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  category: string;
  title: string;
  description: string;
  buttonText: string;
  icon1: string;
  iconStyle?: "blue" | "purple";
  backgroundGradient?: string;
  iconBackgroundGradient?: string;
  iconContainerBackground?: string;
  href?: string;
}

export default function BlogCard({ category, title, description, buttonText, icon1, iconStyle = "blue", backgroundGradient, iconBackgroundGradient, iconContainerBackground, href }: BlogCardProps) {
  const defaultGradient = "linear-gradient(0deg, rgba(255, 255, 255, 0.20) 0%, rgba(255, 255, 255, 0.00) 100%)";
  const gradient = backgroundGradient || defaultGradient;
  const defaultIconContainerBg = "#F9FAFB";
  const iconContainerBg = iconContainerBackground || defaultIconContainerBg;
  
  const iconStyles = {
    blue: {
      background: "#87B4FF",
      boxShadow: "-13px -14px 38.8px 0 rgba(0, 204, 255, 0.41) inset, 0 8px 32.4px 0 rgba(0, 50, 112, 0.37)",
    },
    purple: {
      background: "#A49EFF",
      boxShadow: "-13px -14px 38.8px 0 rgba(43, 0, 255, 0.41) inset, 0 8px 30px 0 rgba(27, 0, 53, 0.40)",
    },
  };
  
  const currentIconStyle = iconStyles[iconStyle];
  const iconBg = iconBackgroundGradient || currentIconStyle.background;
  
  return (
    <article 
      className="w-full max-w-[564px] h-full flex flex-col rounded-2xl overflow-hidden shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]"
      style={{
        background: `${gradient}, #FFFFFF`,
        minHeight: "100%",
      }}
    >
      <div 
        className="h-[180px] md:h-[200px] lg:h-60 flex items-center justify-center px-4 md:px-6 lg:px-8"
        style={{
          background: iconContainerBg.includes('gradient') ? `${iconContainerBg}, #F9FAFB` : iconContainerBg,
        }}
      >
        <div 
          className="w-20 h-20 md:w-[88px] md:h-[88px] lg:w-24 lg:h-24 rounded-full flex items-center justify-center"
          style={{
            background: iconBg,
            boxShadow: currentIconStyle.boxShadow,
          }}
        >
          <Image src={icon1} alt="Icon" width={36} height={36} className="w-8 h-8 md:w-8 md:h-8 lg:w-9 lg:h-9" />
        </div>
      </div>
      <div className="p-4 md:p-6 lg:p-8 flex flex-col gap-4 md:gap-5 lg:gap-6 flex-1">
        <p className="text-[#1F2937] font-sf text-[11px] md:text-[12px] font-bold leading-3 md:leading-4 tracking-[1.2px] uppercase">
          {category}
        </p>
        <hgroup className="flex flex-col gap-2 md:gap-3">
          <h4 className="text-[#111827] font-sf text-[20px] md:text-[22px] lg:text-[24px] font-bold leading-6 md:leading-7 lg:leading-8">
            {title}
          </h4>
          <p className="text-[#111827] font-sf text-[14px] md:text-[15px] lg:text-[16px] font-[510] leading-5 md:leading-[22px] lg:leading-6">
            {description}
          </p>
        </hgroup>
        <div className="mt-auto">
          {href ? (
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#111827] text-center font-sf text-[14px] md:text-[15px] lg:text-[16px] font-bold leading-5 md:leading-[22px] lg:leading-6 rounded-full border border-[#D1D5DB] py-2.5 md:py-3 px-5 md:px-6 w-fit hover:opacity-70 transition-opacity inline-block"
            >
              {buttonText}
            </Link>
          ) : (
            <button className="text-[#111827] text-center font-sf text-[14px] md:text-[15px] lg:text-[16px] font-bold leading-5 md:leading-[22px] lg:leading-6 rounded-full border border-[#D1D5DB] py-2.5 md:py-3 px-5 md:px-6 w-fit hover:opacity-70 transition-opacity ">
              {buttonText}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}


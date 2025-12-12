import Image from "next/image";
import { SupportCardProps } from "../types/types";

export default function SupportCard({ icon, iconWidth, iconHeight, title, description }: SupportCardProps) {
  return (
    <article className="w-full md:w-[250px] h-auto min-h-[200px] md:h-[230px] pl-4 md:pl-[33px] flex flex-col justify-center gap-2 rounded-3xl border border-[rgba(255,255,255,0.40)] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.05),_0_0_0_2px_rgba(255,255,255,0.50)_inset]">
      <div className="mb-4 w-12 h-12 md:w-14 md:h-14 rounded-2xl border border-[#E5E7EB] bg-[#F3F4F6] flex items-center justify-center">
        <Image 
          src={icon} 
          alt={title} 
          width={iconWidth} 
          height={iconHeight}
          className="w-auto h-auto"
        />
      </div>
      <hgroup>
        <h4 className="text-[#111827] font-sfpro text-[18px] md:text-[20px] font-bold leading-6 md:leading-7">
          {title}
        </h4>
        <p className="text-[#1F2937] font-sfpro text-[13px] md:text-[14px] font-[510] leading-[18px] md:leading-[20px]">
          {description}
        </p>
      </hgroup>
    </article>
  );
}


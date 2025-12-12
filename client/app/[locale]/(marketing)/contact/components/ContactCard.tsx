import Image from "next/image";
import Link from "next/link";
import {badgeStyles} from "../const/const";

interface ContactCardProps {
  icon: string;
  title: string;
  iconWidth: number;
  iconHeight: number;
  href: string;
  badge: {
    text: string;
    variant: "sales" | "support" | "media" | "locations";
  };
}

export default function ContactCard({ icon, title, iconWidth, iconHeight, href, badge }: ContactCardProps) {
  const badgeStyle = badgeStyles[badge.variant];

  return (
    <article className="w-full lg:w-[260px] h-60 flex flex-col items-center justify-center gap-2 rounded-4xl border border-white/80 bg-white shadow-[87.609px_134.848px_44.663px_0_rgba(27,38,70,0),55.829px_85.891px_41.228px_0_rgba(27,38,70,0.01),31.78px_48.099px_34.356px_0_rgba(27,38,70,0.05),13.743px_21.473px_25.767px_0_rgba(27,38,70,0.09),3.436px_5.153px_13.743px_0_rgba(27,38,70,0.10),0_3.668px_18.339px_0_rgba(0,0,0,0.03),-17.178px_-22.332px_11.166px_0_rgba(24,45,78,0.01)_inset,-9.448px_-12.025px_9.448px_0_rgba(24,45,78,0.03)_inset,-4.295px_-5.153px_6.871px_0_rgba(24,45,78,0.06)_inset,-0.859px_-1.718px_3.436px_0_rgba(24,45,78,0.07)_inset,-26.626px_-34.356px_12.025px_0_rgba(24,45,78,0)_inset,0_10px_40px_-10px_rgba(0,0,0,0.08)]">
      <div className="mb-4 w-16 h-16 flex items-center justify-center rounded-[20px] bg-[#F3F4F6] shadow-[2px_2px_5px_0_#FFF_inset,-3px_-3px_5.3px_0_#F4F2FE_inset]">
        <Image src={icon} width={iconWidth} height={iconHeight} alt={title} />
      </div>
      <div className="flex flex-col items-center gap-2">
        <h4 className="text-[#111827] font-sf text-[20px] font-bold leading-7">
          {title}
        </h4>
        <Link
          href={href}
          className="inline-flex items-center justify-center min-w-20 px-[11px] py-1 rounded-full cursor-pointer"
          style={{
            background: badgeStyle.background,
            color: badgeStyle.textColor,
          }}
        >
          <span className="text-center font-sf text-[14px] font-bold leading-5 tracking-[0.7px] uppercase">
            {badge.text}
          </span>
        </Link>
      </div>
    </article>
  );
}


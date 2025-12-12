import Image from "next/image";

interface OfficeCardProps {
  icon: string;
  city: string;
  badge?: string;
  department: string;
  address: string;
}

export default function OfficeCard({ icon, city, badge, department, address }: OfficeCardProps) {
  return (
    <article className="w-full md:max-w-[370px] h-auto min-h-[200px] md:h-[250px] flex flex-col gap-4 md:gap-6 justify-start pb-3 pl-5 md:pl-[30px] pt-6 md:pt-[33px] rounded-3xl md:rounded-4xl border border-white/80 bg-white shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]">
      <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F3F4F6] rounded-[50%] flex items-center justify-center">
        <Image src={icon} alt={city} width={14} height={16} />
      </div>
      <div className="flex flex-col gap-1.5 md:gap-[7px]">
        <h4 className="flex flex-row items-center gap-1 text-[#111827] font-sf text-[16px] md:text-[18px] lg:text-[20px] font-bold leading-6 md:leading-7">
          {city}
          {badge && (
            <span className="text-[#1F2937] font-sf text-[12px] md:text-[13px] lg:text-[14px] font-bold leading-4 md:leading-5">
              {badge}
            </span>
          )}
        </h4>
        <span className="text-[#111827] font-sf text-[12px] md:text-[13px] lg:text-[14px] font-[590] leading-5 md:leading-[22.75px]">
          {department}
        </span>
        <p className="max-w-full md:max-w-60 text-[#111827] font-sf text-[12px] md:text-[13px] lg:text-[14px] font-[510] leading-5 md:leading-[22.75px]">
          {address}
        </p>
      </div>
    </article>
  );
}


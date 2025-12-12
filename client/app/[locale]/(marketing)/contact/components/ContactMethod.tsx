import Image from "next/image";

interface ContactMethodProps {
  icon: string;
  title: string;
  description: string;
  linkText?: string;
  href?: string;
}

export default function ContactMethod({ icon, title, description, linkText, href }: ContactMethodProps) {
  return (
    <li className="flex items-center gap-3 md:gap-4">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#EFF6FF] shadow-[3px_4px_10.3px_0_rgba(0,0,0,0.15)] flex items-center justify-center shrink-0">
        <Image src={icon} alt={title} width={20} height={20} className="w-5 h-5" />
      </div>
      <div className="flex flex-col gap-1">
        <h4 className="text-[#111827] font-sf text-[16px] md:text-[18px] font-bold leading-6 md:leading-7">
          {title}
        </h4>
        <p className="text-[#111827] font-sf text-[14px] md:text-[16px] font-normal leading-5 md:leading-6">
          {description}
        </p>
        {linkText && href && (
          <a 
            href={href}
            className="text-[#010101] font-sf text-[14px] md:text-[16px] font-bold leading-5 md:leading-6 hover:opacity-70 transition-opacity"
          >
            {linkText} →
          </a>
        )}
      </div>
    </li>
  );
}


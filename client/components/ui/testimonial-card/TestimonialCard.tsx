import Image from "next/image";
import Rating from "@/components/ui/rating/Rating";

interface TestimonialCardProps {
  name: string;
  date: string;
  rating: number;
  text: string;
  avatar: string;
  logo: string;
}

export default function TestimonialCard({ 
  name, 
  date, 
  rating, 
  text, 
  avatar, 
  logo 
}: TestimonialCardProps) {
  return (
    <article className="w-full max-w-[744px] min-h-[200px] sm:h-[220px] md:h-[257px] rounded-[20px] sm:rounded-[30px] md:rounded-[43.161px] border border-[#E5E7EB] bg-[rgba(255,255,255,0.13)] shadow-[0_1.349px_26px_0_rgba(0,0,0,0.07)] mx-auto p-4 sm:p-5 md:p-6 flex flex-col justify-between">
      <div className="flex flex-row justify-between items-start mb-3 sm:mb-4">
        <div className="flex items-center flex-1 min-w-0">
          <div className="flex-shrink-0">
            <Image 
              src={avatar} 
              alt={name} 
              width={64} 
              height={64}
              className="rounded-[50%] w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16"
            />
          </div>
          <hgroup className="min-w-0 ml-2">
            <h4 className="text-white font-roboto text-[16px] sm:text-[18px] md:text-[21.581px] font-bold leading-[20px] sm:leading-[24px] md:leading-[26.976px] truncate"
            >{name}</h4>
            <p className="text-white font-roboto text-[12px] sm:text-[14px] md:text-[18.883px] font-normal leading-[16px] sm:leading-[20px] md:leading-[26.976px]"
            >{date}</p>
          </hgroup>
        </div>
        <div className="flex-shrink-0 ml-2">
          <Image 
            src={logo} 
            alt="Logo" 
            width={30} 
            height={30}
            className="w-[30px] h-[30px]"
          />
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        <div className="mb-2">
          <Rating rating={rating} />
        </div>
        <p className="text-white font-['SF_Pro'] text-[14px] sm:text-[16px] md:text-[20px] lg:text-[23px] italic font-[508] leading-[18px] sm:leading-[22px] md:leading-[28px] lg:leading-normal"
        >"{text}"</p>
      </div>
    </article>
  );
}


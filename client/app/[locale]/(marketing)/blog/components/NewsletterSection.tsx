"use client";

interface NewsletterSectionProps {
  title: string;
  subtitle: string;
  inputPlaceholder: string;
  buttonText: string;
}

export default function NewsletterSection({ title, subtitle, inputPlaceholder, buttonText }: NewsletterSectionProps) {
  return (
    <section className="flex flex-col items-center justify-center mt-16 md:mt-24 lg:mt-[120px] h-auto min-h-[200px] md:h-[276px] rounded-[15px] border border-[rgba(0,0,0,0.15)] bg-white px-4 py-8 md:py-0 mb-[100px]">
      <hgroup className="flex flex-col gap-3 md:gap-[15px]">
        <h4 className="text-[#111827] text-center font-sf text-[24px] md:text-[28px] lg:text-[33.011px] font-bold leading-7 md:leading-8 lg:leading-[36.679px] tracking-[-0.6px] md:tracking-[-0.7px] lg:tracking-[-0.825px]">{title}</h4>
        <p className="text-[#1F2937] text-center font-sf text-[14px] md:text-[15px] lg:text-[16.505px] font-[510] leading-5 md:leading-[22px] lg:leading-[25.675px]">{subtitle}</p>
      </hgroup>
      <form
        action="#"
        className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-3 mt-6 md:mt-8 w-full max-w-[480px]"
      >
        <input
          type="email"
          placeholder={inputPlaceholder}
          className="w-full md:w-[250px] h-[50px] rounded-[9168.784px] border-[0.917px] border-[rgba(255,255,255,0.80)] bg-[rgba(255,255,255,0.70)] text-[#374151] font-sf text-[14.672px] font-[510] leading-normal placeholder:text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent px-[23px] py-4"
          style={{
            boxShadow: "1.834px 1.834px 10.9px 0.917px rgba(0, 0, 0, 0.07) inset",
            backdropFilter: "blur(3.6678805351257324px)",
          }}
        />
        <button
          type="submit"
          className="w-full md:w-[200px] h-[50px] rounded-[9168.784px] bg-[#F3D0FF] text-[#111827] text-center font-sf text-[13px] md:text-[14.672px] font-[760] leading-5 md:leading-[22.007px] hover:opacity-90 transition-opacity shrink-0"
          style={{
            boxShadow: "0 7.336px 14.9px 0 rgba(52, 3, 44, 0.10), 0 -10px 22.4px 0 #FFF inset",
          }}
        >
          {buttonText}
        </button>
      </form>
    </section>
  );
}

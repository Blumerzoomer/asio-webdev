"use client";

import SearchBar from "./SearchBar";

interface BlogHeroProps {
  title: string;
  titleHighlight: string;
  subtitle: string;
  searchPlaceholder: string;
}

export default function BlogHero({
  title,
  titleHighlight,
  subtitle,
  searchPlaceholder,
}: BlogHeroProps) {
  return (
    <section className="mt-12 md:mt-16 lg:mt-[75px] px-4">
      <hgroup className="flex flex-col gap-4 md:gap-6 lg:gap-7 items-center">
        <h4 className="text-[#111827] text-center font-sf text-[32px] md:text-[42px] lg:text-[55.018px] font-bold leading-9 md:leading-12 lg:leading-[60.52px] tracking-[-1px] md:tracking-[-1.2px] lg:tracking-[-1.375px]">
          {title}{" "}
          <span className="bg-gradient-to-r from-[#C084FC] to-[#7C3AED] bg-clip-text text-transparent font-sf text-[32px] md:text-[42px] lg:text-[55.018px] font-bold leading-9 md:leading-12 lg:leading-[60.52px] tracking-[-1px] md:tracking-[-1.2px] lg:tracking-[-1.375px]">
            {titleHighlight}
          </span>
        </h4>
        <p className="max-w-[630px] text-center text-[#1F2937] font-sf text-[14px] md:text-[16px] lg:text-[18.339px] font-[510] leading-5 md:leading-[22px] lg:leading-[25.675px] px-4">
          {subtitle}
        </p>
      </hgroup>
      <div className="mt-6 md:mt-8 flex justify-center">
        <SearchBar placeholder={searchPlaceholder} />
      </div>
    </section>
  );
}


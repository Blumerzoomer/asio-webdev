"use client";

import { useState } from "react";
import { SearchBarProps } from "../types/types";
import { SEARCH_BAR_DEFAULT_PLACEHOLDER, INPUT_BOX_SHADOW, BUTTON_BOX_SHADOW, ICON_COLOR, ICON_STROKE_WIDTH } from "../const/const";

export default function SearchBar({ placeholder = SEARCH_BAR_DEFAULT_PLACEHOLDER }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search query:", query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full md:w-[528px] mx-auto px-4">
      <div className="relative flex items-center">
        <div className="absolute left-3 md:left-4 z-10 flex-shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" className="md:w-[15px] md:h-[15px]" viewBox="0 0 17 17" fill="none">
            <path d="M7.65577 1.38751C7.68851 1.21222 7.78153 1.0539 7.91871 0.939969C8.05589 0.826038 8.2286 0.763672 8.40692 0.763672C8.58524 0.763672 8.75795 0.826038 8.89513 0.939969C9.03231 1.0539 9.12533 1.21222 9.15807 1.38751L9.96118 5.63461C10.0182 5.93656 10.165 6.2143 10.3822 6.43159C10.5995 6.64888 10.8773 6.79562 11.1792 6.85265L15.4263 7.65577C15.6016 7.68851 15.7599 7.78153 15.8739 7.91871C15.9878 8.05589 16.0502 8.2286 16.0502 8.40692C16.0502 8.58524 15.9878 8.75795 15.8739 8.89513C15.7599 9.03231 15.6016 9.12533 15.4263 9.15807L11.1792 9.96118C10.8773 10.0182 10.5995 10.165 10.3822 10.3822C10.165 10.5995 10.0182 10.8773 9.96118 11.1792L9.15807 15.4263C9.12533 15.6016 9.03231 15.7599 8.89513 15.8739C8.75795 15.9878 8.58524 16.0502 8.40692 16.0502C8.2286 16.0502 8.05589 15.9878 7.91871 15.8739C7.78153 15.7599 7.68851 15.6016 7.65577 15.4263L6.85265 11.1792C6.79562 10.8773 6.64888 10.5995 6.43159 10.3822C6.2143 10.165 5.93656 10.0182 5.63461 9.96118L1.38751 9.15807C1.21222 9.12533 1.0539 9.03231 0.939969 8.89513C0.826038 8.75795 0.763672 8.58524 0.763672 8.40692C0.763672 8.2286 0.826038 8.05589 0.939969 7.91871C1.0539 7.78153 1.21222 7.68851 1.38751 7.65577L5.63461 6.85265C5.93656 6.79562 6.2143 6.64888 6.43159 6.43159C6.64888 6.2143 6.79562 5.93656 6.85265 5.63461L7.65577 1.38751Z" stroke={ICON_COLOR} strokeWidth={ICON_STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14.5195 0.765625V3.82219" stroke={ICON_COLOR} strokeWidth={ICON_STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16.0488 2.29297H12.9922" stroke={ICON_COLOR} strokeWidth={ICON_STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M2.29391 16.0488C3.13796 16.0488 3.82219 15.3645 3.82219 14.5205C3.82219 13.6764 3.13796 12.9922 2.29391 12.9922C1.44986 12.9922 0.765625 13.6764 0.765625 14.5205C0.765625 15.3645 1.44986 16.0488 2.29391 16.0488Z" stroke={ICON_COLOR} strokeWidth={ICON_STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full h-[50px] md:h-[60px] pl-[38px] md:pl-[46px] pr-[48px] md:pr-[56px] rounded-[9168.784px] border border-[#E5E7EB] bg-white text-[#374151] font-sf text-[13px] md:text-[14.672px] font-[510] leading-normal placeholder:text-[#374151] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
          style={{
            boxShadow: INPUT_BOX_SHADOW,
          }}
        />

        <button
          type="submit"
          className="absolute right-1.5 md:right-2 w-9 h-9 md:w-10 md:h-10 rounded-[9168.784px] bg-[#111827] flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity"
          style={{
            boxShadow: BUTTON_BOX_SHADOW,
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" className="md:w-[10px] md:h-[10px]" viewBox="0 0 10 10" fill="none">
            <path d="M1 5H9M9 5L5 1M9 5L5 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </form>
  );
}


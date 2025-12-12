"use client";

import { useState } from "react";
import { SearchBarProps } from "../types/types";

export default function SearchBar({ placeholderAI, placeholderHuman, aiLabel, humanLabel }: SearchBarProps) {
  const [isAI, setIsAI] = useState(true);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <input
        type="text"
        placeholder={isAI ? placeholderAI : placeholderHuman}
        className="w-full h-14 md:h-[66px] pl-12 md:pl-[52px] pr-40 md:pr-40 rounded-full border border-[rgba(255,255,255,0.90)] bg-[rgba(255,255,255,0.70)] text-[#404040] font-sf text-[16px] md:text-[18px] font-[510] leading-normal placeholder:text-[#404040] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
        style={{
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.07)",
          backdropFilter: "blur(8px)",
        }}
      />
      <div className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M19.0002 19.0002L14.6602 14.6602" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <button
        onClick={() => setIsAI(!isAI)}
        className="absolute right-2 top-1/2 -translate-y-1/2 w-[140px] h-[46px] rounded-full border border-[#E0E7FF] bg-[#EEF2FF] flex items-center justify-between px-[5px] py-1"
      >
        <span
          className={`px-3 py-1 text-center font-sf text-[14px] font-bold leading-5 transition-opacity ${
            !isAI ? "text-[#1F2937]" : "opacity-0"
          }`}
        >
          {humanLabel}
        </span>
        <div
          className={`absolute transition-all duration-200 ease-in-out ${
            isAI ? "left-[5px]" : "left-[88px]"
          }`}
        >
          <div className="relative w-[47px] h-[38px] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="57" height="48" viewBox="0 0 57 48" fill="none" className="absolute -top-[5px] -left-[5px]">
              <g filter="url(#filter0_dd_409_485)">
                <rect x="5" y="1" width="47" height="38" rx="19" fill="white"/>
              </g>
              <defs>
                <filter id="filter0_dd_409_485" x="0" y="0" width="57" height="48" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                  <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                  <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_409_485"/>
                  <feOffset dy="2"/>
                  <feGaussianBlur stdDeviation="2"/>
                  <feComposite in2="hardAlpha" operator="out"/>
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_409_485"/>
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                  <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_409_485"/>
                  <feOffset dy="4"/>
                  <feGaussianBlur stdDeviation="3"/>
                  <feComposite in2="hardAlpha" operator="out"/>
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                  <feBlend mode="normal" in2="effect1_dropShadow_409_485" result="effect2_dropShadow_409_485"/>
                  <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_409_485" result="shape"/>
                </filter>
              </defs>
            </svg>
            <span
              className="relative z-10 text-center font-sf text-[14px] font-bold leading-5"
              style={{
                background: "linear-gradient(90deg, #9333EA 0%, #4F46E5 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {aiLabel}
            </span>
          </div>
        </div>
        <span
          className={`px-3 py-1 text-center font-sf text-[14px] font-bold leading-5 transition-opacity ${
            isAI ? "opacity-0" : "text-[#1F2937]"
          }`}
        >
          {humanLabel}
        </span>
      </button>
    </div>
  );
}


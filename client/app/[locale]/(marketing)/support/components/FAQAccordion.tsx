"use client";

import { useState } from "react";
import { FAQAccordionProps } from "../types/types";

export default function FAQAccordion({ categories }: FAQAccordionProps) {
  const [openQuestion, setOpenQuestion] = useState<{ categoryIndex: number; questionIndex: number } | null>(null);

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    const currentKey = openQuestion ? `${openQuestion.categoryIndex}-${openQuestion.questionIndex}` : null;
    
    if (key === currentKey) {
      setOpenQuestion(null);
    } else {
      setOpenQuestion({ categoryIndex, questionIndex });
    }
  };

  const getCategoryId = (title: string): string => {
    const idMap: Record<string, string> = {
      "General": "faqs",
      "Billing & Payments": "billing-payments",
      "Account & Settings": "account-settings",
      "Technical Support": "technical-support",
      "Facturación y Pagos": "billing-payments",
      "Cuenta y Configuración": "account-settings",
      "Soporte Técnico": "technical-support",
    };
    return idMap[title] || `category-${title.toLowerCase().replace(/\s+/g, "-")}`;
  };

  return (
    <div className="flex flex-col gap-8">
      {categories.map((category, categoryIndex) => {
        const filterId = `filter0_dd_409_543_${categoryIndex}`;
        const categoryId = getCategoryId(category.title);
        return (
          <div key={categoryIndex} id={categoryId} className="flex flex-col gap-3">
            {/* Category Title */}
            <div className="flex items-center gap-3">
              <div className="shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="42" viewBox="0 0 18 42" fill="none">
                  <g filter={`url(#${filterId})`}>
                    <rect x="5" y="1" width="8" height="32" rx="4" fill="#DFBDFF"/>
                  </g>
                  <defs>
                    <filter id={filterId} x="0" y="0" width="18" height="42" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                      <feFlood floodOpacity="0" result="BackgroundImageFix"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feMorphology radius="2" operator="erode" in="SourceAlpha" result="effect1_dropShadow_409_543"/>
                      <feOffset dy="2"/>
                      <feGaussianBlur stdDeviation="2"/>
                      <feComposite in2="hardAlpha" operator="out"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                      <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_409_543"/>
                      <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                      <feMorphology radius="1" operator="erode" in="SourceAlpha" result="effect2_dropShadow_409_543"/>
                      <feOffset dy="4"/>
                      <feGaussianBlur stdDeviation="3"/>
                      <feComposite in2="hardAlpha" operator="out"/>
                      <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0"/>
                      <feBlend mode="normal" in2="effect1_dropShadow_409_543" result="effect2_dropShadow_409_543"/>
                      <feBlend mode="normal" in="SourceGraphic" in2="effect2_dropShadow_409_543" result="shape"/>
                    </filter>
                  </defs>
                </svg>
              </div>
              <h3 className="text-[#111827] font-sf text-[20px] font-bold leading-7">
                {category.title}
              </h3>
            </div>

            {/* Questions */}
            <div className="flex flex-col gap-3">
              {category.questions.map((faq, questionIndex) => {
                const isOpen = openQuestion?.categoryIndex === categoryIndex && openQuestion?.questionIndex === questionIndex;
                return (
                  <div
                    key={questionIndex}
                    className="w-full max-w-4xl rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden transition-all duration-300 ease-in-out"
                    style={{
                      boxShadow: "5px 5px 16.3px 0 rgba(0, 0, 0, 0.11), 0 1px 2px 0 rgba(0, 0, 0, 0.05)",
                    }}
                  >
                    <button
                      onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                      className="w-full h-[66px] flex items-center justify-between px-6 hover:opacity-90 transition-opacity"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[#111827] font-sf text-[16px] font-bold leading-6 text-left flex-1">
                        {faq.question}
                      </span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        className={`transition-transform duration-300 ease-in-out shrink-0 ml-4 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <path
                          d="M6 9L12 15L18 9"
                          stroke="#111827"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <div
                      className="overflow-hidden transition-all duration-300 ease-in-out"
                      style={{
                        maxHeight: isOpen ? "1000px" : "0",
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="px-6 pb-6 pt-0 text-[#1F2937] font-sf text-[16px] font-[510] leading-6">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

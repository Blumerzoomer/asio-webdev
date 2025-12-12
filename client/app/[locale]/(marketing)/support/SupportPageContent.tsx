"use client";

import SupportCard from "./components/SupportCard";
import SearchBar from "./components/SearchBar";
import TicketForm from "./components/TicketForm";
import FAQAccordion from "./components/FAQAccordion";
import { SupportPageContentProps } from "./types/types";
import { SUPPORT_CARDS_CONFIG } from "./const/const";
import { useScrollToAnchor } from "../contact/hooks/useScrollToAnchor";
import { FAQ_CONTENT } from "@/constants/faq-content";

export default function SupportPageContent({ translations }: SupportPageContentProps) {
  useScrollToAnchor();

  // Transform HELP_CENTER FAQ content into categories format
  const helpCenterCategories = [
    {
      title: "General",
      questions: [...FAQ_CONTENT.HELP_CENTER.GENERAL],
    },
    {
      title: "Billing & Payments",
      questions: [...FAQ_CONTENT.HELP_CENTER.BILLING],
    },
    {
      title: "Account & Settings",
      questions: [...FAQ_CONTENT.HELP_CENTER.ACCOUNT],
    },
    {
      title: "Technical Support",
      questions: [...FAQ_CONTENT.HELP_CENTER.TECHNICAL],
    },
  ];

  return (
    <>
      <section className="mt-[100px]">
        <hgroup className="flex flex-col gap-4 md:gap-6">
          <h4 className="text-[#111827] text-center font-sf text-[36px] md:text-[48px] lg:text-[60px] font-bold leading-[42px] md:leading-14 lg:leading-[66px] tracking-[-1.5px] px-4">
            {translations.hero.title} <span className="text-[#C084FC]">{translations.hero.titleHighlight}</span>
          </h4>
          <p className="text-[#1F2937] text-center font-sf text-[16px] md:text-[18px] font-medium leading-6 md:leading-[29.25px] px-4">{translations.hero.subtitle}</p>
        </hgroup>
      </section>
      <section className="mt-10 flex justify-center">
        <SearchBar
          placeholderAI={translations.searchBar.placeholderAI}
          placeholderHuman={translations.searchBar.placeholderHuman}
          aiLabel={translations.searchBar.aiLabel}
          humanLabel={translations.searchBar.humanLabel}
        />
      </section>
      <section className="mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 justify-center">
          {translations.cards?.map((card, index) => (
            <SupportCard
              key={index}
              icon={card.icon || SUPPORT_CARDS_CONFIG[index]?.icon || ""}
              iconWidth={card.iconWidth || SUPPORT_CARDS_CONFIG[index]?.iconWidth || 0}
              iconHeight={card.iconHeight || SUPPORT_CARDS_CONFIG[index]?.iconHeight || 0}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </section>

      <section
        id="faqs"
        className="mt-24"
      >
        <h4 className="text-[#111827] text-center font-sf text-[36px] font-bold leading-[54px] tracking-[-0.9px] mb-12">{translations.faq.title}</h4>
        <div className="max-w-4xl mx-auto px-4">
          <FAQAccordion categories={helpCenterCategories} />
        </div>
      </section>

      <section className="mt-20 flex justify-center mb-[100px]">
        <TicketForm translations={translations.ticketForm} />
      </section>
    </>
  );
}

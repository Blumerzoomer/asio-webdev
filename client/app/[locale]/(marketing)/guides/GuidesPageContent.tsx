"use client";

import { Tabs } from "@/components/ui/tabs";
import { GuideCard } from "@/components/ui/guidecard";
import { GuideButton } from "@/components/ui/guidebutton";

interface GuidesPageContentProps {
  translations: {
    hero: {
      title: string;
      subtitle: string;
    };
    tabs: {
      all: string;
      automation: string;
      crm: string;
      ads: string;
      business: string;
    };
    button: string;
  };
}

export default function GuidesPageContent({ translations }: GuidesPageContentProps) {
  return (
    <section className="w-full mx-auto p-8">
      <hgroup className="flex flex-col gap-[30px] mb-12">
        <h1 className="text-[#0F172A] text-center font-sfpro text-[36px] md:text-[74px] font-[590] leading-none tracking-[-1.5px] max-w-[670px] mx-auto px-4">
          {translations.hero.title}
        </h1>
        <p className="text-black text-center font-sfpro text-[14px] md:text-[20px] font-[510] leading-[20px] md:leading-[28px] max-w-[620px] mx-auto px-4">
          {translations.hero.subtitle}
        </p>
      </hgroup>
      
      <section className="">
        <Tabs
          defaultValue="all"
          tabs={[
            {
              value: "all",
              label: translations.tabs.all,
              content: (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center lg:justify-items-stretch items-stretch">
                    <GuideCard
                      slug="how-to-10x-sales-with-ai-automation-patterns"
                      color="#E5D9FF"
                      badgeBg="#FAF5FF"
                      badge="Automation"
                      title="How to 10X Sales with AI
Automation Patterns"
                    />
                    <GuideCard
                      slug="how-to-use-instagram-dm-automation-features"
                      color="#D1ECFF"
                      badgeBg="#E6F4FF"
                      badge="Social Media"
                      title="How to Use Instagram DM
Automation Features"
                    />
                    <GuideCard
                      slug="how-to-track-key-roi-metrics-in-your-crm"
                      color="#E0FFEB"
                      badgeBg="#F0FFF4"
                      badge="Analytics"
                      title="How to Track Key ROI Metrics
in Your CRM"
                    />
                    <GuideCard
                      color="#CEDDFF"
                      badgeBg="#E8F0FF"
                      badge="Business"
                      title="How to Track Key ROI Metrics
in Your CRM"
                    />
                    <GuideCard
                      slug="how-to-scale-credit-with-business-growth"
                      color="#FFD4BF"
                      badgeBg="#FFF5F0"
                      badge="Strategy"
                      title="How to Scale Credit with
Business Growth"
                    />
                    <GuideCard
                      slug="how-to-create-viral-content-loops"
                      color="#CDF3FF"
                      badgeBg="#F0FAFF"
                      badge="Content"
                      title="How to Create Viral Content
Loops"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <GuideButton text={translations.button} />
                  </div>
                </>
              ),
            },
            {
              value: "automation",
              label: translations.tabs.automation,
              content: (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center lg:justify-items-stretch items-stretch">
                    <GuideCard
                      slug="how-to-10x-sales-with-ai-automation-patterns"
                      color="#E5D9FF"
                      badgeBg="#FAF5FF"
                      badge="Automation"
                      title="How to 10X Sales with AI
Automation Patterns"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <GuideButton text={translations.button} />
                  </div>
                </>
              ),
            },
            {
              value: "crm",
              label: translations.tabs.crm,
              content: (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center lg:justify-items-stretch items-stretch">
                    <GuideCard
                      slug="how-to-track-key-roi-metrics-in-your-crm"
                      color="#E0FFEB"
                      badgeBg="#F0FFF4"
                      badge="Analytics"
                      title="How to Track Key ROI Metrics
in Your CRM"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <GuideButton text={translations.button} />
                  </div>
                </>
              ),
            },
            {
              value: "ads",
              label: translations.tabs.ads,
              content: (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center lg:justify-items-stretch items-stretch">
                    <GuideCard
                      slug="how-to-use-instagram-dm-automation-features"
                      color="#D1ECFF"
                      badgeBg="#E6F4FF"
                      badge="Social Media"
                      title="How to Use Instagram DM
Automation Features"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <GuideButton text={translations.button} />
                  </div>
                </>
              ),
            },
            {
              value: "business",
              label: translations.tabs.business,
              content: (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center lg:justify-items-stretch items-stretch">
                    <GuideCard
                      slug="how-to-scale-credit-with-business-growth"
                      color="#FFD4BF"
                      badgeBg="#FFF5F0"
                      badge="Strategy"
                      title="How to Scale Credit with
Business Growth"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <GuideButton text={translations.button} />
                  </div>
                </>
              ),
            },
          ]}
        />
      </section>
    </section>
  );
}





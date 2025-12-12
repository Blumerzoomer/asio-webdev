import { notFound } from "next/navigation";
import { getGuideBySlug } from "./const/guides";
import badgeStyles from "@/components/ui/guidecard/styles/GuideCard.module.css";
import GuideContent from "./components/GuideContent";
import ManyChatImage from "./components/ManyChatImage";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const hasContent = guide.content && guide.content !== "Content for this guide will be added here...";

  return (
    <section className="mt-[60px] px-4">
      <div className="flex flex-col gap-[24px] items-center justify-center">
        <span 
          className={badgeStyles.badge}
          style={{ backgroundColor: guide.badgeBg }}
        >
          {guide.badge}
        </span>
        <h1 className="max-w-[800px] text-center text-[#0F172A] font-sfpro text-[48px] font-[760] leading-[48px] tracking-[-1.2px] whitespace-pre-line">
          {guide.title}
        </h1>
        <p className="text-[#64748B] text-center font-sfpro text-[14px] font-[400] leading-[20px]">
          {guide.date}
        </p>
      </div>

      {hasContent && <ManyChatImage />}

      <div className="mt-12 max-w-4xl mx-auto px-4">
        <GuideContent content={guide.content} />
      </div>
    </section>
  );
}


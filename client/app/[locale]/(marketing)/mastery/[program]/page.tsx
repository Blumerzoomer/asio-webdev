import { getTranslations, type Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/constants/products";
import styles from "./styles/ProgramPage.module.css";
import ProgramHero from "./components/ProgramHero";
import ProgramImages from "./components/ProgramImages";
import ProgramBenefits from "./components/ProgramBenefits";
import ProgramPerfectFor from "./components/ProgramPerfectFor";
import ProgramTestimonials from "./components/ProgramTestimonials";
import MiniProgramsSection from "./components/MiniProgramsSection";
import { TESTIMONIAL_LOGOS } from "./constants/testimonialLogos";
import FAQ from "@/components/faq/FAQ";
import { FAQ_CONTENT } from "@/constants/faq-content";

interface IProps {
  params: Promise<{ locale: string; program: string }>;
}

export default async function ProgramPage({ params }: IProps) {
  const { locale, program } = await params;
  
  const product = getProductBySlug(program);
  
  if (!product) {
    notFound();
  }
  
  const t = getTranslations(locale as Locale);

  // Map program slugs to FAQ content
  const getFAQContent = () => {
    switch (program) {
      case 'light-speed':
        return FAQ_CONTENT.LIGHT_SPEED;
      case 'money-machine':
        return FAQ_CONTENT.WHATSAPP_MONEY_MACHINE;
      case 'go-viral':
        return FAQ_CONTENT.GO_VIRAL;
      case 'chat-pro':
        return FAQ_CONTENT.SHOW_TIME;
      default:
        return null;
    }
  };

  const faqContent = getFAQContent();

  return (
    <>
    <section className={styles.section}>
        <ProgramHero product={product} program={program} translations={t} />
        <ProgramImages product={product} program={program} />

        {program !== 'mini-programs' && (
          <>
            {program === 'messaging-bundle' && (t.mastery as any).messagingBundleBenefits ? (
              <ProgramBenefits 
                benefits={(t.mastery as any).messagingBundleBenefits.cards} 
                title={(t.mastery as any).messagingBundleBenefits.title}
                isMessagingBundle={true}
              />
            ) : program === 'full-growth-bundle' && (t.mastery as any).fullGrowthBundleBenefits ? (
              <ProgramBenefits 
                benefits={(t.mastery as any).fullGrowthBundleBenefits.cards} 
                title={(t.mastery as any).fullGrowthBundleBenefits.title}
                isMessagingBundle={true}
              />
            ) : (
              <ProgramBenefits benefits={t.mastery.benefits.cards} title={t.mastery.benefits.title} />
            )}
            {program === 'full-growth-bundle' && (t.mastery as any).fullGrowthBundlePerfectFor ? (
              <ProgramPerfectFor 
                items={(t.mastery as any).fullGrowthBundlePerfectFor.items} 
                title={(t.mastery as any).fullGrowthBundlePerfectFor.title}
                isFullGrowthBundle={true}
              />
            ) : (
              <ProgramPerfectFor items={t.mastery.perfectFor.items} title={t.mastery.perfectFor.title} />
            )}
            <ProgramTestimonials 
              testimonials={t.mastery.testimonials.items.map((item: any, index: number) => ({
                name: item.name,
                date: item.date,
                rating: 5,
                text: item.text,
                avatar: "/images/icons/profile.svg",
                logo: TESTIMONIAL_LOGOS[index % TESTIMONIAL_LOGOS.length]
              }))}
            />
          </>
        )}
    </section>

    {program === 'mini-programs' && (
        <MiniProgramsSection translations={t} />
    )}

    {faqContent && (
      <section className="mt-[100px] mb-[100px]">
        <FAQ items={faqContent} />
      </section>
    )}
    </>
  );
}

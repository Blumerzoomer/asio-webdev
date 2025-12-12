import { getTranslations, type Locale } from "@/lib/i18n";
import Image from "next/image";
import styles from "./styles/VibePage.module.css";
import CTAButton from "@/components/ui/ctabutton/CTAButton";
import { VibeCard } from "./components/VibeCard";
import { Stars } from "./components/Stars";
import { VibeTimeline } from "./components/VibeTimeline";
import { WhoItIsForCard } from "./components/WhoItIsForCard";
import { IntegrationCard } from "./components/IntegrationCard";
import { PulseCircle } from "./components/PulseCircle";
import { ScrollCard } from "./components/ScrollCard";
import FAQ from "@/components/faq/FAQ";
import { FAQ_CONTENT } from "@/constants/faq-content";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function VibePage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return (
   <>
     <section className={`w-full mx-auto mt-[42px] p-8  ${styles.vibeSection}`}>
      <div className={styles.vibeContent}>
        <div className="flex flex-col gap-8">
          <h1>
            {t.vibe.hero.title1}
            <br />
            {t.vibe.hero.title2}
            <br />
            {t.vibe.hero.title3}
          </h1>
          <p>{t.vibe.hero.subtitle}</p>
          <div>
            <CTAButton className="mt-2.5">{t.vibe.hero.cta}</CTAButton>
          </div>
        </div>
        <div className={styles.vibeCardsContainer}>
          <VibeCard
            icon="/images/vibe/ad-source-hero.svg"
            delay={100}
            className="top-0 left-0"
          />
          <VibeCard
            icon="/images/vibe/results-hero.svg"
            delay={200}
            className="top-0 right-0"
          />
          <VibeCard
            icon="/images/vibe/targeting-hero.svg"
            delay={300}
            className="bottom-0 left-0"
          />
          <VibeCard
            icon="/images/vibe/wallet-hero.svg"
            delay={400}
            className="bottom-0 right-0"
          />
          <VibeCard
            icon="/images/vibe/vibe-hero.svg"
            delay={500}
            className="center"
          />
        </div>
      </div>
    </section>

      <section className={`w-full mx-auto p-8 mt-[40px]  ${styles.vibeSection}`}>
        <div className={`${styles.vibeContent} ${styles.timelineSection} ${styles.timelineSectionMobile} flex flex-col`} style={{ justifyContent: 'flex-start' }}>
          <div className="text-center">
            <h1 className={`font-bold relative inline-block ${styles.magicTitle} ${styles.magicTitleMobile}`}>
              <Stars />
              <span className="bg-gradient-to-r from-[#6738FF] to-[#D17DFF] bg-clip-text text-transparent"
              >{t.vibe.magic?.titleHighlight || "Vibe"}</span> {t.vibe.magic?.titleSuffix || "Works Like Magic"} 
            </h1>
          </div>
          <VibeTimeline locale={locale as Locale} />
        </div>
      </section>
      
      <section className={styles.vibeFooter}>
        <div className={styles.vibeFooterGlass}>
          
          <div>
          <ScrollCard mobileEnabled={true}>
            <section className={`${styles.integrationHeader} flex flex-col gap-2.5 text-white`}>
              <h4 className="font-sfpro text-[40px] font-bold leading-[60px] tracking-[-1px]">
                {t.vibe.integration?.sectionTitle || "Integration & Intelligence"}
              </h4>

              <p className="font-sfpro text-[15px] font-normal leading-[22.8px]">
                {t.vibe.integration?.sectionSubtitle || "Your marketing ecosystem, unified and optimized."}
              </p>
              <div className={styles.integrationLogoWrapper}>
                <Image
                  src="/images/vibe/integration-logo.svg"
                  alt="Integration & Intelligence"
                  width={365}
                  height={335}
                  unoptimized
                  className={styles.integrationLogo}
                />
              </div>
            </section>
          </ScrollCard>

          <section>
            <ScrollCard mobileEnabled={true}>
              <IntegrationCard
                icon="/images/vibe/connected-icon.svg"
                title={t.vibe.integration?.connectedTitle || "Connected to What Matters"}
                description={t.vibe.integration?.connectedDescription || "ASIO integrates with Meta, and other key partners, giving you full visibility of your marketing in one place."}
                width="989.982px"
                height="197.631px"
                className={styles.integrationCardLarge}
              />
            </ScrollCard>
          </section>
          <section className={styles.integrationCardsGrid}>
            <ScrollCard mobileEnabled={true} staggerDelay={0} className={styles.integrationCardVertical}>
              <IntegrationCard
                icon="/images/vibe/optimizing-icon.svg"
                title={t.vibe.integration?.optimizingTitle || "Optimizing Intelligence"}
                description={t.vibe.integration?.optimizingDescription || "Vibe adapts as you grow."}
                width="315.594px"
                height="396.351px"
              />
            </ScrollCard>
            <ScrollCard mobileEnabled={true} staggerDelay={0.25} className={styles.integrationCardTopRight}>
              <IntegrationCard
                icon="/images/vibe/targets-icon.svg"
                title={t.vibe.integration?.targetsTitle || "Targets Locked"}
                description={t.vibe.integration?.targetsDescription || "Closing in on targets? It doubles down."}
                width="315.603px"
                height="197.631px"
                backgroundColor="rgba(13, 18, 22, 0.65)"
                borderColor="rgba(255, 255, 255, 0.56)"
              />
            </ScrollCard>
            <ScrollCard mobileEnabled={true} staggerDelay={0.5} className={styles.integrationCardMiddleRight}>
              <IntegrationCard
                icon="/images/vibe/alerts-icon.svg"
                title={t.vibe.integration?.alertsTitle || "Alerts"}
                description={t.vibe.integration?.alertsDescription || "Campaign underperforming? It alerts you & suggests fixes."}
                width="315.594px"
                height="197.631px"
                backgroundColor="rgba(13, 18, 22, 0.65)"
                borderColor="rgba(255, 255, 255, 0.56)"
              />
            </ScrollCard>
            <ScrollCard mobileEnabled={true} staggerDelay={0.75} className={styles.integrationCardWide}>
              <IntegrationCard
                icon="/images/vibe/strategy-icon.svg"
                title={t.vibe.integration?.strategyTitle || "Strategy Architect"}
                description={t.vibe.integration?.strategyDescription || "Sales delayed? Vibe recommends strategies — or creates a fresh campaign to test."}
                width="652.797px"
                height="177.12px"
                backgroundColor="rgba(13, 18, 22, 0.65)"
                borderColor="rgba(255, 255, 255, 0.56)"
              />
            </ScrollCard>
          </section>
          </div>


            <div>
            <ScrollCard mobileEnabled={true}>
              <section className={`${styles.controlSection} flex flex-row justify-between items-center`}>
                <div>
                  <PulseCircle />
                </div>
                <div className="flex flex-col gap-2.5 items-end">
                  <h4 className="text-white text-right font-sfpro text-[40px] font-bold leading-[60px] tracking-[-1px]"
                  >{t.vibe.control?.title || "You're Always in Control"}</h4>
                  <p className="text-white text-right font-sfpro text-[15.2px] font-normal leading-[22.8px] max-w-[350px]"
                  >{t.vibe.control?.description || "Every recommendation happens with your approval. Vibe is your co-pilot, not your replacement."}</p>
                </div>
              </section>
            </ScrollCard>
          
          <section className={styles.whoItIsForSection}>
            <h4 className={styles.whoItIsForTitle}>{t.vibe.who?.title || "Who It Is For"}</h4>
            <div className={styles.whoItIsForCards}>
              {(t.vibe.who?.cards || [
                { title: "Agents", description: "Real estate, insurance, and travel agents.", icon: "/images/vibe/agents-icon.svg" },
                { title: "Creators", description: "Coaches, consultants & course creators", icon: "/images/vibe/creators-icon.svg" },
                { title: "Local Biz", description: "Gyms, spas, clinics, salons.", icon: "/images/vibe/local-biz-icon.svg" },
                { title: "Startups", description: "Lean teams ready to grow fast.", icon: "/images/vibe/startups-icon.svg" },
              ]).map((card, idx) => (
                <ScrollCard key={card.title} mobileEnabled={true} staggerDelay={idx * 0.25}>
                  <WhoItIsForCard icon={(card as any).icon} title={card.title} description={card.description} />
                </ScrollCard>
              ))}
            </div>
          </section>
          
          <ScrollCard mobileEnabled={true}>
            <section className={styles.vibeFooterContentWrapper}>
              <h4 className={styles.vibeFooterTitle}>
                {t.vibe.footer?.titlePrefix || "ASIO"} <span>{t.vibe.footer?.titleHighlight || "Vibe"}</span>
              </h4>
              <p className={styles.vibeFooterSubtitle}>{t.vibe.footer?.subtitle || "Scale with AI Marketing"}</p>
              <p className={styles.vibeFooterDescription}>
                {t.vibe.footer?.description ||
                  "It's your growth engine built to help you scale smarter, faster, and with full visibility. Ready to take your marketing to the next level?"}
              </p>
              <button className={styles.vibeFooterButton}>{t.vibe.footer?.cta || "Join The Wait List"}</button>
            </section>
          </ScrollCard>
            </div>
        </div>
      </section>

      <section className="mt-[100px] mb-[100px]">
        <FAQ items={FAQ_CONTENT.ASIO_VIBE} />
      </section>
   </>
    
  );
}

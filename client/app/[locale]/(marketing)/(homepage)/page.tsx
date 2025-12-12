import { getTranslations, type Locale } from "@/lib/i18n";
import Banner from "./components/Banner";
import HeroSection from "./components/HeroSection";
import DashboardCardsSection from "./components/DashboardCardsSection";
import MarketingEngineSection from "./components/MarketingEngineSection";
import CommunitySection from "./components/CommunitySection";
import MasteryHeaderSection from "./components/MasteryHeaderSection";
import MasteryLearnSection from "./components/MasteryLearnSection";
import MasteryReviewsSection from "./components/MasteryReviewsSection";
import MasteryVideoSection from "./components/MasteryVideoSection";
import BrandsSection from "./components/BrandsSection";
import BankRewardsSection from "./components/BankRewardsSection";
import { HomePageProps } from "./types/types";
import styles from "./styles/HomePage.module.css";
import CTAButton from "@/components/ui/ctabutton/CTAButton";
import { bankRewards } from "./const";
import FAQ from "@/components/faq/FAQ";
import { FAQ_CONTENT } from "@/constants/faq-content";

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return (
    <>
      <section className="w-full mt-[42px] rounded-[55px] bg-[#EDEDF9] py-[35px] px-[30px] flex flex-col items-center">
        <Banner bannerText={t.homepage.banner} />
        <HeroSection
          title1={t.homepage.hero.title1}
          title2={t.homepage.hero.title2}
          title3={t.homepage.hero.title3}
          title4={t.homepage.hero.title4}
          subtitle1={t.homepage.hero.subtitle1}
          subtitle2={t.homepage.hero.subtitle2}
          cta={t.homepage.hero.cta}
        />
      </section>
      <DashboardCardsSection
        vibeTitle={t.homepage.vibe.title}
        vibeTitleHighlight={t.homepage.vibe.titleHighlight}
        vibeSubtitle={t.homepage.vibe.subtitle}
        getSmarter={t.homepage.dashboard.getSmarter}
        newLead={t.homepage.dashboard.newLead}
        inProgress={t.homepage.dashboard.inProgress}
        sales={t.homepage.dashboard.sales}
        turnLeads={t.homepage.dashboard.turnLeads}
        earnCashback={t.homepage.dashboard.earnCashback}
        earnCashbackMobile={t.homepage.dashboard.earnCashbackMobile}
      />
      <MarketingEngineSection
        title={t.homepage.engine.title}
        titleHighlight={t.homepage.engine.titleHighlight}
        titleEnd={t.homepage.engine.titleEnd}
        subtitle={t.homepage.engine.subtitle}
        step1Title={t.homepage.engine.step1Title}
        step1Subtitle={t.homepage.engine.step1Subtitle}
        step2Title={t.homepage.engine.step2Title}
        step2Subtitle={t.homepage.engine.step2Subtitle}
        step3Title={t.homepage.engine.step3Title}
        step3Subtitle={t.homepage.engine.step3Subtitle}
      />
      <CommunitySection
        title={t.homepage.community.title}
        titleHighlight={t.homepage.community.titleHighlight}
        subtitle={t.homepage.community.subtitle}
        footer={t.homepage.community.footer}
        footerHighlight={t.homepage.community.footerHighlight}
      />

      <section className={styles.masterySection}>
        <MasteryHeaderSection />

        <div className="mt-[152px]">
          <BrandsSection />
        </div>

        <div className="text-center mt-[110px]">
          <CTAButton>Join the waitlist</CTAButton>
        </div>
        
        <MasteryLearnSection
          title="Inside Asio"
          titleHighlight="Mastery"
          items={[
            { text: "Create AI-powered ads like a pro." },
            { text: "Plug into our Chat Funnel templates (official partner: ManyChat)" },
            { text: "Launch optimized ads on Meta with native advantages." },
            { text: "Manage everything inside your Asio Dashboard." },
          ]}
        />

        <MasteryReviewsSection
          titleHighlight="Mastery"
          title="Reviews"
          reviews={[
            {
              name: "Michael W.",
              rating: 5,
              text: "Curabitur interdum varius neque quis scelerisque. Praesent ultricies leo a gravida aliquam. Nam quis dolor ac sapien euismod sollicitudin sed eu ipsum. Aenean tincidunt rhoncus tellus, sed sollicitudin est.",
            },
            {
              name: "Michael W.",
              rating: 5,
              text: "Curabitur interdum varius neque quis scelerisque. Praesent ultricies leo a gravida aliquam. Nam quis dolor ac sapien euismod sollicitudin sed eu ipsum. Aenean tincidunt rhoncus tellus, sed sollicitudin est.",
            },
            {
              name: "Michael W.",
              rating: 5,
              text: "Curabitur interdum varius neque quis scelerisque. Praesent ultricies leo a gravida aliquam. Nam quis dolor ac sapien euismod sollicitudin sed eu ipsum. Aenean tincidunt rhoncus tellus, sed sollicitudin est.",
            },
          ]}
        />

        <MasteryVideoSection
          title="Join a network of action takers supporting each other's success."
          subtitle="Meet live every day at 17:00 in our Mastery Webinar Sessions. Where strategy, momentum, and results come together with one community."
          text="Come together with one community."
          videoSrc="/api/stream/homepage-video.mp4"
        />
        
        <div className="mt-[43px] text-center">
          <CTAButton>Join the waitlist</CTAButton>
        </div>
      </section>

      <section className={`${styles.asioBankSection} mt-[47px]`}>
        <hgroup className="flex flex-col gap-1">
          <h2 className={styles.asioBankTitle}>
            {t.homepage.bank.title} <span>{t.homepage.bank.titleHighlight}</span>
          </h2>
          <p className={styles.asioBankSubtitle}>{t.homepage.bank.subtitle}</p>
        </hgroup>
        <div className={styles.asioBankDescription}>
          <p>
            {t.homepage.bank.description1}
            <span>{t.homepage.bank.description1Highlight}</span>
            {t.homepage.bank.description1End}
          </p>
          <p>{t.homepage.bank.description2}</p>
        </div>

        <BankRewardsSection rewards={bankRewards} />

        <div className={`flex flex-col items-center gap-6 ${styles.asioBankFooter}`}>
          <p className={styles.asioBankFinalText}>{t.homepage.bank.finalText}</p>
          <button className={styles.asioBankButton}>{t.homepage.bank.button}</button>
        </div>
      </section>

      <section className="mt-[100px] mb-[100px]">
        <FAQ items={FAQ_CONTENT.HOMEPAGE} />
      </section>

    </>
  );
}

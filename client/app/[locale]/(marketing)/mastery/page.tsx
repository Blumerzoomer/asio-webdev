import { getTranslations, type Locale } from "@/lib/i18n";
import ProgramCard from "@/components/ui/programcard/ProgramCard";
import BundleSelector from "@/components/ui/bundleselector/BundleSelector";
import { MasteryFeatureItem } from "@/components/ui/masteryfeature";
import { GradientHeading } from "@/components/ui/gradientheading";
import { VideoThumbnail } from "@/components/ui/videothumbnail";
import Image from "next/image";
import styles from "./styles/MasteryPage.module.css";
import AlumniVideosSection from "./components/AlumniVideosSection";
import FAQ from "@/components/faq/FAQ";
import { FAQ_CONTENT } from "@/constants/faq-content";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function MasteryPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  const alumniVideos = [
    { href: "/api/stream/ADRIANA-HELEN.mp4", ariaLabel: "Play alumni video 1" },
    { href: "/api/stream/RODRIGO-GABRIELA.mp4", ariaLabel: "Play alumni video 2" },
  ];

  return (
    <section className="w-full p-0 mt-[42px]">
      <div className="flex flex-col gap-8 max-w-[1200px] mx-auto px-2.5">
         <section className="flex items-center justify-center w-full min-h-[600px] h-[400px] sm:h-[500px] md:h-[600px] md:min-h-0 lg:h-[770px] rounded-[20px] sm:rounded-[35px] lg:rounded-[55px] [background:linear-gradient(0deg,#EAF2FF,#EAF2FF)] p-4 md:p-[30px]">
           <div className="px-2 w-full max-w-[1070px] h-full flex items-center justify-center" style={{ backgroundImage: 'url(/images/mastery/bg-mastery-section.svg)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10 w-full">
              <div className="flex flex-col items-center lg:items-start gap-4 sm:gap-6 lg:gap-8">
                <h1 className={`max-w-[322px] md:max-w-[670px] font-bold text-[24px] sm:text-[32px] md:text-[38px] lg:text-[42px] leading-[30px] sm:leading-10 md:leading-[45px] lg:leading-[50px] text-center lg:text-left ${styles.heroTitle}`}
                >{t.mastery.hero.title}</h1>
                <p className={`max-w-[230px] md:max-w-[480px] font-normal text-[20px] sm:text-[24px] md:text-[28px] lg:text-[32px] leading-6 sm:leading-[30px] md:leading-[34px] lg:leading-[38px] text-center lg:text-left ${styles.heroParagraph}`}
                >{t.mastery.hero.subtitle}</p>
                <span className={`max-w-60 md:max-w-none font-normal text-[14px] sm:text-[15px] lg:text-[17px] leading-[18px] sm:leading-[19px] lg:leading-5 text-center lg:text-left ${styles.heroSpan}`}
                >{t.mastery.hero.description}</span>
              </div>
              <div>
                <Image 
                  src="/images/mastery/mastery-message.svg" 
                  alt="Mastery message" 
                  width={380} 
                  height={330}
                  className="w-[300px] h-[250px] md:w-[320px] md:h-[280px] lg:w-[380px] lg:h-[330px]"
                  loading="lazy"
                />
              </div>
            </div>
           </div>
        </section>
      
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-items-stretch">
            <div className="hidden sm:block">
              <ProgramCard 
                variant="lightspeed"
                icon="/images/programs/lightspeed.png"
                alt="Lightspeed"
                backContent={{
                  priceTitle: "Light Speed",
                  price: "$7,999",
                  programIcon: "/images/program-icons/lightspeed-program.svg",
                  headingLine1Before: "Unlock",
                  headingLine1Highlight: "Conversational",
                  headingLine2Before: "",
                  headingLine2Highlight: "Marketing",
                  headingLine2After: "with Messenger",
                  description: "Book your first appointments at the speed of light with step-by-step training in Messenger campaigns.",
                  features: ["Campaign Setup", "Automated Flows", "Lead Qualification"],
                  checkIcon: "/images/check/check-lightspeed.svg",
                  buttonText: "Start Light Speed",
                  slug: "light-speed"
                }}
                width={440}
                height={330}
              />
            </div>
            <div className="block sm:hidden">
              <ProgramCard 
                variant="lightspeed"
                icon="/images/programs/lightspeed.png"
                alt="Lightspeed"
                backContent={{
                  priceTitle: "Light Speed",
                  price: "$7,999",
                  programIcon: "/images/program-icons/lightspeed-program.svg",
                  headingLine1Before: "Unlock",
                  headingLine1Highlight: "Conversational",
                  headingLine2Before: "",
                  headingLine2Highlight: "Marketing",
                  headingLine2After: "with Messenger",
                  description: "Book your first appointments at the speed of light with step-by-step training in Messenger campaigns.",
                  features: ["Campaign Setup", "Automated Flows", "Lead Qualification"],
                  checkIcon: "/images/check/check-lightspeed.svg",
                  buttonText: "Start Light Speed",
                  slug: "light-speed"
                }}
                width={290}
                height={220}
              />
            </div>
            
            <div className="hidden sm:block">
              <ProgramCard 
                variant="moneymachine"
                icon="/images/programs/money-machine.png"
                alt="Money Machine"
                backContent={{
                  priceTitle: "Money Machine",
                  price: "$7,999",
                  programIcon: "/images/program-icons/money-machine-program.svg",
                  headingLine1Before: "Turn every chat into an",
                  headingLine1Highlight: "opportunity",
                  headingLine1After: "",
                  description: "Implement AI inside WhatsApp, launch your first funnel, and fill your calendar with qualified meetings.",
                  features: ["AI Integration", "Funnel Architecture", "Calendar Sync"],
                  checkIcon: "/images/check/check-money-machine.svg",
                  buttonText: "Start Money Machine",
                  slug: "money-machine"
                }}
                width={440}
                height={330}
              />
            </div>
            <div className="block sm:hidden">
              <ProgramCard 
                variant="moneymachine"
                icon="/images/programs/money-machine.png"
                alt="Money Machine"
                backContent={{
                  priceTitle: "Money Machine",
                  price: "$7,999",
                  programIcon: "/images/program-icons/money-machine-program.svg",
                  headingLine1Before: "Turn every chat into an",
                  headingLine1Highlight: "opportunity",
                  headingLine1After: ".",
                  description: "Implement AI inside WhatsApp, launch your first funnel, and fill your calendar with qualified meetings.",
                  features: ["AI Integration", "Funnel Architecture", "Calendar Sync"],
                  checkIcon: "/images/check/check-money-machine.svg",
                  buttonText: "Start Money Machine",
                  slug: "money-machine"
                }}
                width={290}
                height={220}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 justify-items-stretch">
            <div className="hidden sm:block">
              <ProgramCard 
                icon="/images/programs/go-viral.svg"
                alt="Go Viral"
                variant="goviral"
                backContent={{
                  priceTitle: "Go Viral",
                  price: "$7,999",
                  programIcon: "/images/program-icons/go-virual-program.svg",
                  headingLine1Before: "Multiply your presence",
                  headingLine1Highlight: "100x",
                  headingLine1After: "with Instagram.",
                  headingLine2Before: "",
                  description: "Leverage AI-driven Instagram messaging to grow your audience and convert followers into clients.",
                  features: ["AI Outreach Setup", "Automated IG DMs", "Lead Conversion Sequences"],
                  checkIcon: "/images/check/check-go-virual.svg",
                  buttonText: "Join Waitlist",
                  slug: "go-viral"
                }}
                width={240}
                height={240}
              />
            </div>
            <div className="block sm:hidden">
              <ProgramCard 
                icon="/images/programs/go-viral.svg"
                alt="Go Viral"
                variant="goviral"
                backContent={{
                  priceTitle: "Go Viral",
                  price: "$7,999",
                  programIcon: "/images/program-icons/go-virual-program.svg",
                  headingLine1Before: "Multiply your presence",
                  headingLine1Highlight: "100x",
                  headingLine1After: "with Instagram.",
                  headingLine2Before: "",
                  description: "Leverage AI-driven Instagram messaging to grow your audience and convert followers into clients.",
                  features: ["AI Outreach Setup", "Automated IG DMs", "Lead Conversion Sequences"],
                  checkIcon: "/images/check/check-go-virual.svg",
                  buttonText: "Join Waitlist",
                  slug: "go-viral"
                }}
                width={160}
                height={160}
              />
            </div>
            
            <div className="hidden sm:block">
              <ProgramCard 
                icon="/images/programs/showtime.svg"
                alt="Show time"
                variant="showtime"
                backContent={{
                  priceTitle: "Show time",
                  price: "$7,999",
                  programIcon: "/images/program-icons/showtime-program.svg",
                  headingLine1Before: "Unlock the power of",
                  headingLine1Highlight: "video chats",
                  headingLine1After: "inside TikTok",
                  description: "Leverage AI-driven Instagram messaging to grow your audience and convert followers into clients.",
                  features: ["Pitch Mastery", "Visual Design", "Stage Presence"],
                  checkIcon: "/images/check/check-showtime.svg",
                  buttonText: "Join Waitlist",
                  slug: "chat-pro"
                }}
                width={260}
                height={310}
              />
            </div>
            <div className="block sm:hidden">
              <ProgramCard 
                icon="/images/programs/showtime.svg"
                alt="Show time"
                variant="showtime"
                backContent={{
                  priceTitle: "Show time",
                  price: "$7,999",
                  programIcon: "/images/program-icons/showtime-program.svg",
                  headingLine1Before: "Unlock the power of",
                  headingLine1Highlight: "video chats",
                  headingLine1After: "inside TikTok",
                  description: "Present your business like never before with professional strategies.",
                  features: ["Pitch Mastery", "Visual Design", "Stage Presence"],
                  checkIcon: "/images/check/check-showtime.svg",
                  buttonText: "Join Waitlist",
                  slug: "chat-pro"
                }}
                width={170}
                height={205}
              />
            </div>
          </div>

        
          <section className="w-full mt-12 lg:mt-16">
            <BundleSelector 
              bundles={[
                {
                  id: "messaging-bundle",
                  title: t.mastery.bundles.messagingBundle.title,
                  price: t.mastery.bundles.messagingBundle.price,
                  oldPrice: t.mastery.bundles.messagingBundle.oldPrice,
                  description: t.mastery.bundles.messagingBundle.description,
                  buttonLabel: t.mastery.bundles.messagingBundle.buttonLabel,
                  buttonVariant: "primary",
                  imageSrc: "/images/bundles/messaging-bundle.svg",
                  imageWidth: 280,
                  imageHeight: 230,
                  backgroundType: "type1",
                },
                {
                  id: "full-growth-bundle",
                  title: t.mastery.bundles.fullGrowthBundle.title,
                  price: t.mastery.bundles.fullGrowthBundle.price,
                  oldPrice: t.mastery.bundles.fullGrowthBundle.oldPrice,
                  description: t.mastery.bundles.fullGrowthBundle.description,
                  buttonLabel: t.mastery.bundles.fullGrowthBundle.buttonLabel,
                  buttonVariant: "secondary",
                  imageSrc: "/images/bundles/full-growth-bundle.svg",
                  imageWidth: 310,
                  imageHeight: 340,
                  backgroundType: "type2",
                },
                {
                  id: "mini-programs",
                  title: t.mastery.bundles.miniPrograms.title,
                  price: t.mastery.bundles.miniPrograms.price,
                  description: t.mastery.bundles.miniPrograms.description,
                  buttonLabel: t.mastery.bundles.miniPrograms.buttonLabel,
                  buttonVariant: "secondary",
                  imageSrc: "/images/bundles/miniprogram.svg",
                  imageWidth: 280,
                  imageHeight: 230,
                  backgroundType: "type2",
                },
              ]}
            />
          </section>

          <section className={`w-full mt-12 lg:mt-16 py-8 lg:py-12 px-4 ${styles.whyMasterySection}`}>
              <div className="flex flex-col items-center mb-8 lg:mb-12">
                <GradientHeading
                  title={t.mastery.whyMastery.title}
                  titleHighlight={t.mastery.whyMastery.titleHighlight}
                  as="h1"
                />
                <p className="max-w-[810px] text-center font-medium text-[15px] leading-[18px] lg:text-[35.5534px] lg:leading-[58px] text-[#141414]">
                  {t.mastery.whyMastery.description}
                </p>
              </div>
              <div className="flex justify-center w-full">
                <ul className="flex flex-col items-center gap-6 lg:gap-8 mt-8 lg:mt-12 max-w-4xl">
                  <MasteryFeatureItem
                    variant="green"
                    iconSrc="/images/why-icons/why-playbooks.svg"
                    iconAlt={t.mastery.whyMastery.features[0].title}
                    title={t.mastery.whyMastery.features[0].title}
                    description={t.mastery.whyMastery.features[0].description}
                  />
                  <MasteryFeatureItem
                    variant="blue"
                    iconSrc="/images/why-icons/why-controle.svg"
                    iconAlt={t.mastery.whyMastery.features[1].title}
                    title={t.mastery.whyMastery.features[1].title}
                    description={t.mastery.whyMastery.features[1].description}
                  />
                  <MasteryFeatureItem
                    variant="purple"
                    iconSrc="/images/why-icons/why-exclusive.svg"
                    iconAlt={t.mastery.whyMastery.features[2].title}
                    title={t.mastery.whyMastery.features[2].title}
                    description={t.mastery.whyMastery.features[2].description}
                  />
                </ul>
              </div>
          </section>

          <AlumniVideosSection
            title={t.mastery.program.alumni.title}
            titleHighlight={t.mastery.program.alumni.titleHighlight}
          />
        </div>

        <section className="mt-[100px] mb-[100px]">
          <FAQ items={FAQ_CONTENT.ASIO_MASTERY} />
        </section>
    </section>
  );
}


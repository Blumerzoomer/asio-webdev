import { MiniProgramCard } from "@/components/ui/miniprogramcard";
import { ProMiniCard } from "@/components/ui/prominicard";

interface MiniProgramsSectionProps {
  translations: any;
}

export default function MiniProgramsSection({ translations }: MiniProgramsSectionProps) {
  return (
    <>
      <section className="w-full mt-[100px] px-4">
        <div className="max-w-[1400px] mx-auto">
          <hgroup className='mb-[50px] flex flex-col gap-2'>
            <h3 className="font-sfpro font-bold text-[30px] leading-9 text-black"
            >{translations.mastery.program.miniCourses.title}</h3>
            <p className="font-sfpro font-normal text-[16px] leading-6 text-black"
            >{translations.mastery.program.miniCourses.price}</p>
          </hgroup>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            <MiniProgramCard
              title="ChatGPT Advanced"
              description="Master AI-powered marketing & sales prompts."
              duration="4h"
              icon="/images/mini-courses/mini-courses-chatgpt.svg"
              featuresTitle="What you'll learn:"
              features={[
                'High-impact prompts for marketing, sales, and funnels',
                'Writing copies, messages, and conversion scripts',
                'Strategies to generate full campaigns with AI',
                'Exercise: Create an entire campaign using ChatGPT'
              ]}
              buttonText="ChatGPT Advanced"
              variant="variant1"
              dotColor="#3B82F6"
            />
            <MiniProgramCard
              title="Gemini IA"
              description="Create images, scripts & videos powered by Google AI."
              duration="4B - 3h"
              icon="/images/mini-courses/mini-courses-gemini.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Creating ideas, images, captions & videos with Gemini',
                'Enhancing visuals with editing workflows',
                'Joint use with Imagen 3 + Veo 3',
                'Exercise: Generate a complete video using Gemini + Veo 3'
              ]}
              buttonText="Gemini IA"
              variant="variant2"
              dotColor="#A855F7"
            />
            <MiniProgramCard
              title="Canva PRO + AI"
              description="Design fast with AI tools inside Canva."
              duration="4C - 2h"
              icon="/images/mini-courses/mini-courses-canva.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Magic Write, Magic Design & Resize',
                'Creating stunning designs',
                'Quick templates'
              ]}
              buttonText="Canva PRO + AI"
              variant="variant3"
              dotColor="#0EA5B4"
            />
            <MiniProgramCard
              title="Sora"
              description="Turn scripts into cinematic promo videos."
              duration="4D - 2h"
              icon="/images/mini-courses/mini-courses-sora.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Video generation from prompts',
                'Storytelling, scenes & exporting',
                'Integration with Canva + Veo 3'
              ]}
              buttonText="Sora"
              variant="variant4"
              dotColor="#6366F1"
            />
            <MiniProgramCard
              title="Flow - Google Labs"
              description="Google's new video creation tool — made simple."
              duration="4E - 2h"
              icon="/images/mini-courses/mini-courses-flow.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Flow + Gemini + Imagen 3 + Veo 3 + MusicLM',
                'Creating videos combining images, music & text',
                'Exercise: Create a 15-sec video from a single prompt',
                'BONUS: "From idea to viral video" workflow'
              ]}
              buttonText="Flow - Google Labs"
              variant="variant5"
              dotColor="#EF4444"
            />
            <MiniProgramCard
              title="I See 3"
              description="Advanced generative video editing."
              duration="4F - 1h"
              icon="/images/mini-courses/mini-courses-see.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Cinematic transitions & dynamic movement',
                'AI-powered storytelling',
                'Exercise: Create a reel-style advertisement'
              ]}
              buttonText="I See 3"
              variant="variant6"
              dotColor="#F97316"
            />
            <MiniProgramCard
              title="Captions + Subtitles"
              description="Make your videos clear, engaging & high-retention."
              duration="4G - 1h"
              icon="/images/mini-courses/mini-courses-caption.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Tools: Captions App, CapCut, Descript',
                'Storytelling for reels & shorts',
                'Subtitle & CTA templates you can copy-paste'
              ]}
              buttonText="Captions + Subtitles"
              variant="variant7"
              dotColor="#14B8A6"
            />
            <MiniProgramCard
              title="MidJourney + Ideogram + Leonardo"
              description="Create stunning branding & ad visuals with AI."
              duration="4H - 2h"
              icon="/images/mini-courses/mini-courses-midjourney.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Prompts for ultra-realistic images',
                'Product, lifestyle & ad creative generation',
                'Integration with Canva & Flow',
                'Creating visual assets for campaigns'
              ]}
              buttonText="MidJourney + Ideogram + Leonardo"
              variant="variant8"
              dotColor="#EC4899"
            />
            <MiniProgramCard
              title="Monitoring & Control of Results"
              description="Understand performance & improve your results."
              duration="4h"
              icon="/images/mini-courses/mini-courses-monitoring.svg"
              featuresTitle="What you'll learn:"
              features={[
                'Key metrics: CPL, CR, ROI, CTR',
                'Tools: Meta Suite, Ads Manager, ManyChat, Google Sheets',
                'Creating your central dashboard',
                'Automating reports with Gemini',
                'BONUS: Weekly automatic reporting template'
              ]}
              buttonText="Monitoring & Control of Results"
              variant="variant9"
              dotColor="#9CA3AF"
            />
          </div>
        </div>
      </section>
      
      <section className="w-full mt-[110px] mb-[70px] px-4">
        <div className="max-w-[1400px] mx-auto">
          <hgroup className='flex flex-col gap-2 mb-10'>
            <span className="font-sfpro font-bold text-[14px] leading-5 tracking-[0.7px] uppercase text-[#9333EA]"
            >{translations.mastery.program.miniCourses.proTitle}</span>
            <h3 className="font-sfpro font-bold text-[36px] leading-10 text-black"
            >{translations.mastery.program.miniCourses.proPrice}</h3>
            <p className="font-sfpro font-normal text-[16px] leading-6 text-black"
            >{translations.mastery.program.miniCourses.proDescription}</p>
          </hgroup>
          
          <div className="flex flex-wrap gap-5 justify-center">
            <ProMiniCard
              variant="blue"
              icon="/images/mini-courses/pro-mini-courses-automatic.svg"
              iconAlt="Pro Mini-Courses Automatic"
              duration="8H"
              title="ManyChat PRO & Automation"
              titleMaxWidth={270}
              description="Master AI-powered automation & conversational flows."
              features={[
                "ManyChat from zero to advanced",
                "Building the Winning Conversational Flow",
                "Conditionals, labels & segmentation",
                "Capturing email + phone",
                "Integrations (Sheets, Calendly, Zapier)",
                "Connecting to Ads & tracking appointments",
                "Full system installation",
                'BONUS: "Easy Way" automation template'
              ]}
              checkIcon="/images/mini-courses/check-mini-courses.svg"
            />

            <ProMiniCard
              variant="green"
              icon="/images/mini-courses/pro-mini-courses-advance.svg"
              iconAlt="Pro Mini-Courses Advance"
              duration="8H"
              title="Advanced Meta Ads with AI"
              titleMaxWidth={300}
              description="Create profitable ads & optimize using AI tools."
              features={[
                "Full setup: Business Manager + Ads Manager",
                "Campaign types & structures",
                "Meta Advantage + testing frameworks",
                "Creating ads with ChatGPT + Gemini + Sora + Veo 3",
                "Optimization, metrics, retargeting",
                "Adapted for Messenger, WhatsApp, Instagram & TikTok",
                "Exercise: Launch a real campaign",
                'BONUS: "Profitable Ads" checklist'
              ]}
              checkIcon="/images/mini-courses/check-mini-courses-green.svg"
            />
          </div>
        </div>
      </section>
    </>
  );
}


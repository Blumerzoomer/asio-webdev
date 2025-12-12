import Image from "next/image";
import CTAButton from "@/components/ui/ctabutton/CTAButton";
import FeatureCard from "@/components/ui/featurecard/FeatureCard";
import ProgressStatCard from "@/components/ui/progressstatcard/ProgressStatCard";
import styles from "../styles/HomePage.module.css";
import { stats, crmCards } from "../const";
import { DashboardCardsSectionProps } from "../types/types";

export default function DashboardCardsSection({
  vibeTitle,
  vibeTitleHighlight,
  vibeSubtitle,
  getSmarter,
  newLead,
  inProgress,
  sales,
  turnLeads,
  earnCashback,
  earnCashbackMobile,
}: DashboardCardsSectionProps) {
  return (
    <section
      className={`w-full mx-auto p-4 md:p-8 my-6 md:my-12 ${styles.vibeSection}`}
    >
      <div className={styles.vibeContent}>
        <div className="flex flex-col gap-3 md:gap-5 items-center mb-6 md:mb-12">
          <h1 className="font-bold text-[36px] md:text-[66px] leading-[42px] md:leading-[69px] tracking-[-1.96px] text-[#040404]">
            {vibeTitle}
            <span className={styles.vibeGradient}>{vibeTitleHighlight}</span>
          </h1>
          <p className="font-normal text-[24px] md:text-[60px] leading-[30px] md:leading-[67px] tracking-[-0.84px] text-[#040404]">
            {vibeSubtitle}
          </p>
        </div>
        <div className="flex flex-col md:grid md:grid-cols-2 gap-6 md:gap-8 w-full max-w-[1180px]">
          <FeatureCard className={`${styles.fadeInCard} order-3 md:order-2`}>
            <div className="flex flex-col gap-4 h-full">
              <div className="bg-white rounded-[24px] px-4 md:px-8 py-4 md:py-6 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
                <div className="grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-4 md:gap-y-6">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 md:gap-3"
                    >
                      <div className="w-[32px] h-[32px] md:w-[40px] md:h-[40px] border rounded-full flex items-center justify-center shrink-0">
                        <Image
                          src={stat.icon}
                          alt={stat.alt}
                          width={18}
                          height={18}
                          className="md:w-[22px] md:h-[22px]"
                        />
                      </div>
                      <div className="flex items-baseline gap-1 md:gap-2">
                        <span className="text-[24px] md:text-[30px] font-bold leading-none">
                          {stat.value}
                        </span>
                        <span className="text-[12px] md:text-[15px] leading-none">
                          {stat.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-[24px] p-3 md:p-4 flex items-center gap-3 md:gap-4 w-full shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
                <span className="text-[11px] md:text-[13px] font-normal shrink-0">
                  $0
                </span>
                <div className="flex-1 relative">
                  <div className="h-[11px] bg-[rgba(234,243,255,0.3)] rounded-[9.627px] overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.15)]">
                    <div
                      className="h-full bg-[#A8D5FF] rounded-[9.627px]"
                      style={{
                        width: "60%",
                        boxShadow: "0 3px 9.6px 0 rgba(61, 107, 245, 0.18)",
                      }}
                    />
                  </div>
                </div>
                <span className="text-[11px] md:text-[13px] font-normal shrink-0">
                  $$$
                </span>
              </div>

              <div className="pt-2 mt-auto">
                <CTAButton
                  variant="default"
                  className="w-full! h-[56px] md:h-[63px]! text-[18px] md:text-[22px]! leading-[56px] md:leading-[28px]! tracking-[-0.7px] font-normal md:font-semibold rounded-[50px]!"
                >
                  {getSmarter}
                </CTAButton>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard className={`${styles.fadeInCard} order-2 md:order-3`}>
            <div className="w-full h-full flex flex-col gap-6">
              <div className="hidden md:flex flex-row items-center justify-center gap-12 mb-4">
                <div className="text-[20px] font-medium text-black">
                  {newLead}{" "}
                  <span className="text-[20px] font-medium text-[#5B93FF]">
                    8
                  </span>
                </div>
                <div className="text-[20px] font-medium text-black">
                  {inProgress}{" "}
                  <span className="text-[20px] font-medium text-[#5B93FF]">
                    4
                  </span>
                </div>
                <div className="text-[20px] font-medium text-black">
                  {sales}{" "}
                  <span className="text-[20px] font-medium text-[#5B93FF]">
                    6
                  </span>
                </div>
              </div>

              <div className="hidden md:grid md:grid-cols-2 gap-3">
                {crmCards.map((card, index) => (
                  <div
                    key={card.id}
                    className={`relative bg-white rounded-[16px] shadow-[0px_4px_20px_rgba(0,0,0,0.04)] overflow-hidden ${
                      index === 2 ? "md:col-span-1 md:w-full" : ""
                    }`}
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-[4px]"
                      style={{ backgroundColor: card.borderColor }}
                    />
                    <div className="p-6 flex flex-col h-full">
                      <div className="font-semibold text-[18px] mb-2 text-black">
                        {card.name}
                      </div>
                      <div className="text-[15px] text-gray-500 mb-2">
                        {card.subtitle}
                      </div>
                      <div
                        className={
                          card.bottomText
                            ? "flex items-center justify-between mt-1"
                            : "flex justify-end mt-1"
                        }
                      >
                        {card.bottomText && (
                          <div className="text-[15px] text-[#5B93FF]">
                            {card.bottomText}
                          </div>
                        )}
                        <div className="flex gap-2">
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/sms.svg"
                              alt="SMS"
                              width={18}
                              height={18}
                            />
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/call-calling.svg"
                              alt="Call"
                              width={18}
                              height={18}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:hidden gap-4">
                <div className="flex flex-col gap-2">
                  <div className="text-[18px] font-medium text-black">
                    {sales}{" "}
                    <span className="text-[18px] font-medium text-[#5B93FF]">
                      6
                    </span>
                  </div>
                  <div className="h-px w-full bg-[#D4D9E2]" />
                  <div className="relative bg-white rounded-[16px] shadow-[0px_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
                    <div
                      className="absolute left-0 top-0 bottom-0 w-[4px]"
                      style={{ backgroundColor: crmCards[2].borderColor }}
                    />
                    <div className="p-4 flex flex-col">
                      <div className="font-semibold text-[15px] mb-1 text-black">
                        {crmCards[2].name}
                      </div>
                      <div className="text-[13px] text-gray-500 mb-1">
                        {crmCards[2].subtitle}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="text-[13px] text-[#5B93FF]">
                          {crmCards[2].bottomText}
                        </div>
                        <div className="flex gap-2">
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/sms.svg"
                              alt="SMS"
                              width={16}
                              height={16}
                            />
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/call-calling.svg"
                              alt="Call"
                              width={16}
                              height={16}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="text-[18px] font-medium text-black">
                    {inProgress}{" "}
                    <span className="text-[18px] font-medium text-[#5B93FF]">
                      4
                    </span>
                  </div>
                  <div className="h-px w-full bg-[#D4D9E2]" />
                  <div className="relative bg-white rounded-[16px] shadow-[0px_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
                    <div
                      className="absolute left-0 top-0 bottom-0 w-[4px]"
                      style={{ backgroundColor: crmCards[1].borderColor }}
                    />
                    <div className="p-4 flex flex-col">
                      <div className="font-semibold text-[15px] mb-1 text-black">
                        {crmCards[1].name}
                      </div>
                      <div className="text-[13px] text-gray-500 mb-1">
                        {crmCards[1].subtitle}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <div className="text-[13px] text-[#5B93FF]">
                          {crmCards[1].bottomText}
                        </div>
                        <div className="flex gap-2">
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/sms.svg"
                              alt="SMS"
                              width={16}
                              height={16}
                            />
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/call-calling.svg"
                              alt="Call"
                              width={16}
                              height={16}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="text-[18px] font-medium text-black">
                    {newLead}{" "}
                    <span className="text-[18px] font-medium text-[#5B93FF]">
                      8
                    </span>
                  </div>
                  <div className="h-px w-full bg-[#D4D9E2]" />
                  <div className="relative bg-white rounded-[16px] shadow-[0px_4px_20px_rgba(0,0,0,0.04)] overflow-hidden">
                    <div
                      className="absolute left-0 top-0 bottom-0 w-[4px]"
                      style={{ backgroundColor: crmCards[0].borderColor }}
                    />
                    <div className="p-4 flex flex-col">
                      <div className="font-semibold text-[15px] mb-1 text-black">
                        {crmCards[0].name}
                      </div>
                      <div className="text-[13px] text-gray-500 mb-1">
                        {crmCards[0].subtitle}
                      </div>
                      <div className="flex justify-end mt-1">
                        <div className="flex gap-2">
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/sms.svg"
                              alt="SMS"
                              width={16}
                              height={16}
                            />
                          </button>
                          <button className="text-gray-400 hover:text-gray-600">
                            <Image
                              src="/images/icons/call-calling.svg"
                              alt="Call"
                              width={16}
                              height={16}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto flex justify-center">
                <CTAButton
                  variant="default"
                  className="w-full! h-[56px] md:h-[63px]! text-[18px] md:text-[22px]! leading-[56px] md:leading-[28px]! tracking-[-0.7px] font-normal md:font-semibold rounded-[50px]!"
                >
                  {turnLeads}
                </CTAButton>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard className={`${styles.fadeInCard} order-4`}>
            <div className="w-full flex flex-col gap-6 mt-[44px] h-full">
              <div className="bg-white/56 rounded-[24px] p-6 md:p-8 shadow-[0px_4px_20px_rgba(0,0,0,0.04)]">
                <div className="w-[34px] h-[34px] rounded-full bg-[#A8D8FE] flex items-center justify-center mb-6">
                  <Image
                    src="/images/common/empty-wallet.svg"
                    alt="Wallet"
                    width={19}
                    height={19}
                  />
                </div>

                <div className="flex justify-between items-start gap-4">
                  <div className="text-center">
                    <div className="text-xl font-bold mb-1">$1,500</div>
                    <div className="text-sm font-medium">Balance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold mb-1">$1,200</div>
                    <div className="text-sm font-medium">AD Spent</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold mb-1">$1,200</div>
                    <div className="text-sm font-medium">Next Credit</div>
                  </div>
                </div>

                <div className="w-full h-[11px] bg-[rgba(234,243,255,0.3)] rounded-[9.627px] overflow-hidden mt-6 shadow-[inset_0_2px_4px_rgba(0,0,0,0.15)]">
                  <div
                    className="h-full bg-[#A8D5FF] rounded-[9.627px]"
                    style={{
                      width: "51.5%",
                      boxShadow: "0 3px 9.6px 0 rgba(61, 107, 245, 0.18)",
                    }}
                  />
                </div>
              </div>

              <div className="pt-2 mt-auto">
                <CTAButton
                  variant="default"
                  className="w-full! min-h-[56px] md:min-h-[63px]! h-auto! py-3! text-[18px] md:text-[22px]! leading-[24px] md:leading-[28px]! tracking-[-0.7px] font-normal md:font-semibold rounded-[50px]! whitespace-normal!"
                >
                  <span className="block md:hidden">{earnCashbackMobile}</span>
                  <span className="hidden md:block">{earnCashback}</span>
                </CTAButton>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard className={`${styles.fadeInCard} order-1 md:order-1`}>
            <div className="relative">
              <Image
                src="/images/icons/profile.svg"
                alt="Profile"
                width={62}
                height={62}
                className="absolute -top-[15px] -right-[15px] z-10 rounded-full"
              />
            </div>
            <ProgressStatCard
              icon={
                <Image
                  src="/images/features/paid.svg"
                  alt="Paid"
                  width={16}
                  height={16}
                />
              }
              label="Paid Advertising"
              progress={24}
              price={8600}
            />
            <ProgressStatCard
              icon={
                <Image
                  src="/images/features/meta.svg"
                  alt="META"
                  width={16}
                  height={16}
                />
              }
              label="META"
              progress={60}
              price={10000}
            />
            <ProgressStatCard
              icon={
                <Image
                  src="/images/logos/asio.svg"
                  alt="ASIO"
                  width={28}
                  height={28}
                />
              }
              label="ASIO"
              progress={16}
              price={6000}
              showIconBackground={false}
            />
            <div className="flex justify-center mt-auto w-full max-w-[378px]">
              <CTAButton
                variant="default"
                className="w-full! h-[56px] md:h-[63px]! text-[18px] md:text-[22px]! leading-[56px] md:leading-[28px]! tracking-[-0.7px] font-normal md:font-semibold rounded-[50px]!"
              >
                Run online ads effortlessly.
              </CTAButton>
            </div>
          </FeatureCard>
        </div>

        <div className="flex justify-center mt-8">
          <CTAButton>Open your free account</CTAButton>
        </div>
      </div>
    </section>
  );
}

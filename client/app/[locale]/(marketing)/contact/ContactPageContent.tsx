"use client";

import OfficeCard from "./components/OfficeCard";
import ContactCard from "./components/ContactCard";
import ContactMethod from "./components/ContactMethod";
import BlogCard from "./components/BlogCard";
import { GradientHeading } from "@/components/ui/gradientheading";
import { iconSizes } from "./const/const";
import Image from "next/image";
import { OfficeLocationCard } from "./components/OfficeLocationCard";
import { ContactPageContentProps } from "./interfaces/interfaces";
import { useScrollToAnchor } from "./hooks/useScrollToAnchor";
import { getContactRoute } from "./utils/getContactRoute";
import { getTranslations } from "@/lib/i18n";

export default function ContactPageContent({ translations, locale }: ContactPageContentProps & { locale: string }) {
  useScrollToAnchor();

  const esTranslations = getTranslations("es");
  const techlaCard = esTranslations.contact.mediaPR.blogCards[1];

  return (
    <>
      <section className="mt-[116px] flex flex-col items-center justify-center gap-4">
        <GradientHeading
          title={translations.hero.title}
          titleHighlight={translations.hero.titleHighlight}
          as="h3"
          className="text-[#111827] font-sf text-[60px] font-bold leading-[66px] tracking-[-1.5px]"
          mobileSize="text-[36px] leading-[42px]"
          desktopSize="text-[60px] leading-[66px]"
        />
        <p className="text-[#111827] text-center font-sf text-[20px] font-[510] leading-7">{translations.hero.subtitle}</p>
      </section>
      <section className="mt-[182px] w-full flex flex-wrap gap-6 justify-center lg:justify-between">
        {translations.contactCards?.map((card, index) => {
          const route = getContactRoute(card.href);
          const href = `/${locale}${route}`;
          return (
            <ContactCard
              key={index}
              icon={card.icon}
              title={card.title}
              href={href}
              iconWidth={iconSizes[index].width}
              iconHeight={iconSizes[index].height}
              badge={{ ...card.badge, variant: card.badge.variant as "sales" | "support" | "media" | "locations" }}
            />
          );
        })}
      </section>
      <section
        id="sales-inquiries"
        className="flex items-center flex-col lg:flex-row lg:items-center gap-8 lg:gap-16 justify-center min-h-[650px] lg:h-[650px] mt-[182px] p-6 md:p-8 lg:p-[65px] rounded-4xl border border-white/80 bg-[linear-gradient(140deg,#FFF_12.08%,#F3F9FF_87.92%)] shadow-[15px_15px_30px_0_rgba(7,36,141,0.08)]"
      >
        <div className="w-full self-start lg:w-auto">
          <hgroup className="flex flex-col gap-3 md:gap-4 mb-6 md:mb-8">
            <h4 className="text-[#111827] font-sf text-[24px] md:text-[30px] lg:text-[36px] font-bold leading-7 md:leading-9 lg:leading-10 tracking-[-0.6px] md:tracking-[-0.9px]">{translations.salesInquiries?.title}</h4>
            <p className="text-[#111827] font-sf text-[16px] md:text-[18px] font-medium leading-6 md:leading-[29.25px] max-w-full lg:max-w-[460px]">{translations.salesInquiries?.subtitle}</p>
          </hgroup>

          <ul className="flex flex-col gap-6 md:gap-8">
            {translations.salesInquiries?.methods.map((method, index) => (
              <ContactMethod
                key={index}
                icon={method.icon}
                title={method.title}
                description={method.description}
                linkText={method.linkText}
                href={method.href}
              />
            ))}
          </ul>
        </div>
        <form className="w-full max-w-[483px] lg:w-[483px] h-auto lg:h-[522px] pt-10 pb-[57px] px-6 md:px-[41px] rounded-4xl border border-[#F3F4F6] bg-white shadow-[15px_15px_30px_0_rgba(7,36,141,0.08)] flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-[#111827] font-sf text-[14px] font-bold leading-5"
              >
                {translations.form.name.label}
              </label>
              <input
                type="text"
                id="name"
                placeholder={translations.form.name.placeholder}
                className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1F2937] font-sf text-[16px] font-normal leading-normal placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="company"
                className="text-[#111827] font-sf text-[14px] font-bold leading-5"
              >
                {translations.form.company.label}
              </label>
              <input
                type="text"
                id="company"
                placeholder={translations.form.company.placeholder}
                className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1F2937] font-sf text-[16px] font-normal leading-normal placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label
              htmlFor="email"
              className="text-[#111827] font-sf text-[14px] font-bold leading-5"
            >
              {translations.form.email.label}
            </label>
            <input
              type="email"
              id="email"
              placeholder={translations.form.email.placeholder}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1F2937] font-sf text-[16px] font-normal leading-normal placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent"
            />
          </div>
          <div className="flex flex-col gap-2 flex-1">
            <label
              htmlFor="message"
              className="text-[#111827] font-sf text-[14px] font-bold leading-5"
            >
              {translations.form.message.label}
            </label>
            <textarea
              id="message"
              placeholder={translations.form.message.placeholder}
              className="w-full h-32 px-4 py-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] text-[#1F2937] font-sf text-[16px] font-normal leading-normal placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#D4A8FF] text-white text-center font-sf text-[18px] font-bold leading-7 shadow-[0_7.336px_27.509px_0_rgba(168,85,247,0.30),0_-15px_33.7px_0_#B774FF_inset] hover:shadow-[0_10px_35px_0_rgba(168,85,247,0.40),0_-15px_33.7px_0_#B774FF_inset] transition-shadow"
          >
            {translations.form.submit}
          </button>
        </form>
      </section>
      <section
        id="customer-support"
        className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-6 lg:gap-0 px-4 md:px-8 lg:px-[65px] py-8 lg:py-0 mt-[182px] min-h-[330px] lg:h-[330px] rounded-4xl border border-white/80 bg-[linear-gradient(90deg,#FFF_0%,#F9FAFB_100%)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]"
      >
        <div className="flex flex-col gap-6 md:gap-8 w-full lg:w-auto">
          <hgroup className="flex flex-col gap-3 md:gap-4">
            <h4 className="text-[#111827] font-sf text-[24px] md:text-[30px] lg:text-[36px] font-bold leading-7 md:leading-9 lg:leading-10 text-center lg:text-left">{translations.customerSupport.title}</h4>
            <p className="text-[#111827] font-sf text-[16px] md:text-[18px] font-medium leading-6 md:leading-7 max-w-full lg:max-w-[500px] text-center lg:text-left">{translations.customerSupport.subtitle}</p>
          </hgroup>
          <nav>
            <ul className="flex flex-col md:flex-row gap-4 md:gap-[30px] items-center lg:items-start">
              <li>
                <a
                  className="flex items-center gap-1 text-[#111827] font-sf text-[14px] md:text-[16px] font-bold leading-5 md:leading-6 hover:opacity-70 transition-opacity"
                  href={`mailto:${translations.customerSupport.email}`}
                >
                  <Image
                    src="/images/contact/email.svg"
                    alt="Email"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  {translations.customerSupport.email}
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-1 text-[#111827] font-sf text-[14px] md:text-[16px] font-bold leading-5 md:leading-6 hover:opacity-70 transition-opacity"
                  href={`tel:${translations.customerSupport.phone.replace(/\s/g, "")}`}
                >
                  <Image
                    src="/images/contact/call.svg"
                    alt="Phone"
                    width={16}
                    height={16}
                    className="w-4 h-4"
                  />
                  {translations.customerSupport.phone}
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="w-full lg:w-auto flex justify-center lg:justify-start">
          <button className="text-[#111827] cursor-pointer text-center font-sf text-[16px] md:text-[18px] font-bold leading-6 md:leading-7 py-3 md:pt-3.5 md:pb-3.5 px-6 md:pl-10 md:pr-10 rounded-full border-2 border-[#E5E7EB] bg-white w-full md:w-auto lg:w-[241px] hover:opacity-70 transition-opacity">{translations.customerSupport.buttonText}</button>
        </div>
      </section>
      <section
        id="media-pr"
        className="mt-[182px] flex flex-col items-center gap-[60px]"
      >
        <hgroup className="flex flex-col gap-[30px]">
          <h4 className="text-[#111827] text-center font-sf text-[36px] font-bold leading-10">{translations.mediaPR.title}</h4>
          <p className="text-[#111827] text-center font-sf text-[18px] font-[510] leading-7">{translations.mediaPR.subtitle}</p>
        </hgroup>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center max-w-[1200px] mx-auto">
          {translations.mediaPR.blogCards.map((card, index) => {
            const displayCard = index === 1 ? techlaCard : card;
            return (
              <BlogCard
                key={index}
                category={displayCard.category}
                title={displayCard.title}
                description={displayCard.description}
                buttonText={displayCard.buttonText}
                icon1={displayCard.icon1}
                iconStyle={displayCard.iconStyle as "blue" | "purple" | undefined}
                backgroundGradient={displayCard.backgroundGradient}
                iconBackgroundGradient={displayCard.iconBackgroundGradient}
                iconContainerBackground={displayCard.iconContainerBackground}
                href={displayCard.href}
              />
            );
          })}
        </div>
        <button className="cursor-pointer text-[#111827] text-center font-sf text-[16px] font-bold leading-6 rounded-full border border-[#D1D5DB] py-3 px-6 w-fit hover:opacity-70 transition-opacity">See All Media</button>
        <article className="w-full max-w-[868px] p-4 md:p-6 h-auto min-h-[72px] md:h-[72px] rounded-4xl bg-[#F3F4F6]">
          <p className="text-[#111827] text-center font-sf text-[14px] md:text-[16px] font-bold leading-5 md:leading-6">
            Want to feature ASIO in your publication? Get in touch with our PR team at{" "}
            <a
              href="mailto:ventas@asiomarketing.com"
              className="text-[#8B5CF6] hover:opacity-70 transition-opacity break-all"
            >
              ventas@asiomarketing.com
            </a>
          </p>
        </article>
      </section>
      <section
        id="office-locations"
        className="mt-[182px] flex flex-col gap-10 md:gap-[60px] py-10"
      >
        <hgroup className="flex flex-col gap-5 md:gap-[30px]">
          <h3 className="text-[#111827] text-center font-sf text-[24px] md:text-[32px] lg:text-[36px] font-bold leading-7 md:leading-9 lg:leading-10">{translations.offices.title}</h3>
          <p className="text-[#111827] text-center font-sf text-[14px] md:text-[16px] lg:text-[18px] font-medium leading-6 md:leading-7">{translations.offices.subtitle}</p>
        </hgroup>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {translations.offices.list.map((office, index) => (
            <OfficeCard
              key={index}
              icon={office.icon}
              city={office.city}
              badge={office.badge}
              department={office.department}
              address={office.address}
            />
          ))}
        </div>
        <div className="mt-10 md:mt-[60px]">
          <OfficeLocationCard />
        </div>
      </section>
    </>
  );
}

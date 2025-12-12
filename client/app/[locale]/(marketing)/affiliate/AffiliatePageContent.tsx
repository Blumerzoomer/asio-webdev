"use client";

import Image from "next/image";
import { BaseInput } from "@/components/ui/baseinput";
import { SuccessWallCard } from "@/components/ui/successwallcard";
import { SectionHeader } from "@/components/ui/sectionheader";
import { GradientButton } from "@/components/ui/gradientbutton";
import { InfiniteTestimonials } from "@/components/ui/infinitetestimonials";
import styles from "./styles/AffiliatePage.module.css";
import { AffiliatePageContentProps } from "./interfaces/interfaces";
import { useAffiliateForm } from "./hooks/useAffiliateForm";
import { successWallCards } from "./consts/const";

export default function AffiliatePageContent({ translations }: AffiliatePageContentProps) {
  const { formData, errors, isSubmitting, handleInputChange, handleBlur, handleAudienceSelect, handleSubmit } = useAffiliateForm();

  return (
    <>
      <section className="w-full mx-auto mb-[100px] mt-[100px]">
        <div className="flex flex-col gap-10 items-center justify-center">
          <hgroup className="flex flex-col gap-[30px] items-center justify-center">
            <h1 className="flex flex-col items-center">
              <span className={styles.title}>Be the Voice of</span>
              <span className={styles.purpleText}>Entrepreneurial Growth</span>
            </h1>
            <p className={`text-[#111827] text-center font-medium ${styles.heroSubtitle}`}>Market Asio Mastery, impact lives, and earn high payouts</p>
          </hgroup>
          <GradientButton variant="hero">Apply Now</GradientButton>
        </div>
      </section>
      <section className={`${styles.testimonialsSection} mt-[120px]`}>
        <InfiniteTestimonials />
      </section>

      <section className="mt-[120px]">
        <SectionHeader
          title={translations.whyJoin.title}
          description={translations.whyJoin.description}
          className="flex flex-col items-center gap-[30px] max-w-[756px] mx-auto"
        />
      </section>

      <section className={styles.twoColumnsSection}>
        <div className={`flex flex-col gap-[30px] ${styles.whoCanApplyContainer}`}>
          <hgroup className="flex flex-col gap-[30px]">
            <h4 className="text-[#111827] font-sfpro text-[26.875px] font-bold leading-[32.25px]">{translations.whoCanApply.title}</h4>
            <p className="text-[#111827] font-sfpro text-[16.125px] font-bold leading-[25.083px]">{translations.whoCanApply.subtitle}</p>
          </hgroup>
          <ul className={styles.whoCanApplyList}>
            {translations.whoCanApply.items.map((item, index) => (
              <li
                key={index}
                className={styles.whoCanApplyItem}
              >
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={35}
                  height={35}
                  className="shrink-0"
                />
                <span className={styles.whoCanApplyText}>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-[30px]">
          <h4 className={`${styles.howItWorksTitle}`}>{translations.howItWorks.title}</h4>
          <ul className="flex flex-col gap-[30px]">
            {translations.howItWorks.steps.map((step, index) => {
              const stepNumberClass = step.number === 1 ? styles.stepNumber1 : step.number === 2 ? styles.stepNumber2 : styles.stepNumber3;

              return (
                <li
                  key={index}
                  className={`flex items-center gap-5 ${styles.stepItem}`}
                >
                  <div className={`${styles.stepNumber} ${stepNumberClass}`}>{step.number}</div>
                  <div>
                    <h4 className={styles.stepTitle}>{step.title}</h4>
                    <p className={styles.stepDescription}>{step.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={styles.applicationFormSection}>
        <SectionHeader
          title={translations.applicationForm.title}
          description="Ready to start? Tell us a bit about yourself."
          className={styles.formHeader}
        />

        <form
          className={styles.applicationForm}
          onSubmit={handleSubmit}
        >
          <div className={styles.twoColumnsRow}>
            <div className={styles.formField}>
              <BaseInput
                id="fullName"
                label={
                  <>
                    {translations.applicationForm.fields.fullName}
                    <span className={styles.requiredAsterisk}>*</span>
                  </>
                }
              >
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 ${errors.fullName ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.fullName}
                />
              </BaseInput>
              {errors.fullName && <span className={styles.errorMessage}>{errors.fullName}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="email"
                label={
                  <>
                    {translations.applicationForm.fields.email}
                    <span className={styles.requiredAsterisk}>*</span>
                  </>
                }
              >
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 ${errors.email ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.email}
                />
              </BaseInput>
              {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
            </div>
          </div>

          <div className={styles.twoColumnsRow}>
            <div className={styles.formField}>
              <BaseInput
                id="phoneNumber"
                label={translations.applicationForm.fields.phoneNumber}
              >
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 ${errors.phoneNumber ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.phoneNumber}
                />
              </BaseInput>
              {errors.phoneNumber && <span className={styles.errorMessage}>{errors.phoneNumber}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="website"
                label={
                  <>
                    {translations.applicationForm.fields.website}
                    <span className={styles.requiredAsterisk}>*</span>
                  </>
                }
              >
                <input
                  type="text"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 ${errors.website ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.website}
                />
              </BaseInput>
              {errors.website && <span className={styles.errorMessage}>{errors.website}</span>}
            </div>
          </div>

          <div className={styles.formField}>
            <label className={styles.audienceLabel}>
              {translations.applicationForm.fields.audience}
              <span className={styles.requiredAsterisk}>*</span>
            </label>
            <div className={styles.audienceOptions}>
              {translations.applicationForm.audienceOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleAudienceSelect(option)}
                  className={`${styles.audienceButton} ${formData.audience === option ? styles.audienceButtonActive : ""}`}
                >
                  {option}
                </button>
              ))}
            </div>
            {errors.audience && <span className={styles.errorMessage}>{errors.audience}</span>}
          </div>

          <div className={styles.formField}>
            <BaseInput
              id="masteryProgram"
              label={
                <>
                  {translations.applicationForm.fields.masteryProgram}
                  <span className={styles.requiredAsterisk}>*</span>
                </>
              }
            >
              <input
                type="text"
                id="masteryProgram"
                name="masteryProgram"
                value={formData.masteryProgram}
                onChange={handleInputChange}
                onBlur={handleBlur}
                className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 ${errors.masteryProgram ? styles.inputError : ""}`}
                placeholder={translations.applicationForm.placeholders.masteryProgram}
              />
            </BaseInput>
            {errors.masteryProgram && <span className={styles.errorMessage}>{errors.masteryProgram}</span>}
          </div>

          <div className={styles.formField}>
            <BaseInput
              id="whyAffiliate"
              label={
                <>
                  {translations.applicationForm.fields.whyAffiliate}
                  <span className={styles.requiredAsterisk}>*</span>
                </>
              }
            >
              <textarea
                id="whyAffiliate"
                name="whyAffiliate"
                value={formData.whyAffiliate}
                onChange={handleInputChange}
                onBlur={handleBlur}
                rows={4}
                className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 resize-none ${errors.whyAffiliate ? styles.inputError : ""}`}
                placeholder={translations.applicationForm.placeholders.whyAffiliate}
              />
            </BaseInput>
            {errors.whyAffiliate && <span className={styles.errorMessage}>{errors.whyAffiliate}</span>}
          </div>

          <div className={styles.formField}>
            <BaseInput
              id="message"
              label={translations.applicationForm.fields.message}
            >
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                onBlur={handleBlur}
                rows={4}
                className={`w-full bg-transparent outline-none text-[#111827] placeholder-gray-400 resize-none ${errors.message ? styles.inputError : ""}`}
                placeholder={translations.applicationForm.placeholders.message}
              />
            </BaseInput>
            {errors.message && <span className={styles.errorMessage}>{errors.message}</span>}
          </div>

          <div className={styles.formSubmit}>
            <GradientButton
              type="submit"
              variant="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : translations.applicationForm.submitButton}
            </GradientButton>
          </div>
        </form>
      </section>

      <section className={`mt-[220px] ${styles.successWallSection}`}>
        <SectionHeader
          title={translations.successWall.title}
          description={translations.successWall.description}
          className="flex flex-col gap-[15px]"
          descriptionClassName={styles.successWallDescription}
        />

        <div className={styles.successWallCardsContainer}>
          {successWallCards.map((card, index) => (
            <SuccessWallCard
              key={index}
              iconColor={card.iconColor}
              iconText={card.iconText}
              iconTextColor={card.iconTextColor}
              title={card.title}
              badge={card.badge}
              description={card.description}
            />
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-[33px] mt-[120px] mb-[100px]">
        <SectionHeader
          title={"Join our affiliate community and grow with us"}
          description="Simple, transparent, and rewarding."
        />
        <GradientButton variant="cta">APPLY NOW</GradientButton>
      </section>
    </>
  );
}

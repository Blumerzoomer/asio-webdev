"use client";

import Image from "next/image";
import { Mail } from "lucide-react";
import { BaseInput } from "@/components/ui/baseinput";
import { GradientButton } from "@/components/ui/gradientbutton";
import { usePartnerForm } from "./hooks/usePartnerForm";
import styles from "./styles/PartnersPage.module.css";

interface PartnersPageContentProps {
  translations: {
    hero: {
      title: string;
      subtitle: string;
    };
    whyTitle: string;
    button: string;
    benefits: Array<{
      icon: string;
      title: string;
      description: string;
    }>;
    howItWorks: {
      title: string;
      steps: Array<{
        number: string;
        title: string;
        description: string;
      }>;
      button: string;
    };
    partnerTypes: {
      technology: {
        title: string;
        description: string;
        benefits: string[];
      };
      agency: {
        title: string;
        description: string;
        benefits: string[];
      };
    };
    ourPartners: {
      title: string;
      partners: string[];
    };
    applicationForm: {
      title: string;
      fields: {
        fullName: string;
        email: string;
        website: string;
        companyName: string;
        phoneNumber: string;
        partnershipType: string;
        shortMessage: string;
      };
      placeholders: {
        fullName: string;
        email: string;
        website: string;
        companyName: string;
        phoneNumber: string;
        shortMessage: string;
      };
      partnershipTypes: {
        technology: string;
        agency: string;
      };
      submitButton: string;
    };
  };
}

export default function PartnersPageContent({ translations }: PartnersPageContentProps) {
  const { formData, errors, isSubmitting, handleInputChange, handleBlur, handleSubmit } = usePartnerForm();

  return (
    <>
      <section className="w-full mx-auto mt-[100px]">
        <div className="flex flex-col gap-[40px] items-center justify-center">
          <hgroup className="flex flex-col gap-[30px] items-center justify-center">
            <h1 className={styles.title}>
              Join the <span className={styles.gradientText}>Asio Partner Ecosystem</span>
            </h1>
            <p className={`text-[#111827] text-center font-medium ${styles.heroSubtitle}`}>{translations.hero.subtitle}</p>
          </hgroup>
          <GradientButton variant="hero">{translations.button}</GradientButton>
        </div>
      </section>
      <section className="mt-8">
        <div className={`flex flex-row justify-between gap-2.5 w-full h-auto pt-[50px] pb-[50px] px-[45px] rounded-[29.977px] border border-black/6 bg-white backdrop-blur-[10px] ${styles.benefitsContainer}`}>
          <article className="flex flex-col gap-[30px]">
            <h3 className={`text-black text-[28.104px] font-bold leading-[33.724px] tracking-[-0.703px] ${styles.whyTitle}`}>{translations.whyTitle}</h3>
            <ul className={styles.benefitsList}>
              {translations.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className={styles.benefitItem}
                >
                  <div className={styles.iconWrapper}>
                    <Image
                      src={benefit.icon}
                      alt={benefit.title}
                      width={40}
                      height={40}
                    />
                  </div>
                  <div className={styles.benefitContent}>
                    <h4 className={styles.benefitTitle}>{benefit.title}</h4>
                    <p className={styles.benefitDescription}>{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
          <article className={styles.graphicArticle}>
            <Image
              src="/images/parthner/need-graphic.svg"
              alt="Partner graphic"
              width={369}
              height={220}
              className={styles.graphicImage}
            />
          </article>
        </div>
      </section>
      <section className={`flex flex-col items-center gap-[70px] mt-[128px] ${styles.howItWorksSection}`}>
        <h4 className={styles.howItWorksTitle}>{translations.howItWorks.title}</h4>

        <ul className={styles.stepsList}>
          {translations.howItWorks.steps.map((step, index) => (
            <li key={index}>
              <div className={styles.stepItem}>
                <div className={styles.numberBox}>{step.number}</div>
                <hgroup className="text-center">
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepDescription}>{step.description}</p>
                </hgroup>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-center">
          <button className={styles.stepButton}>{translations.howItWorks.button}</button>
        </div>
      </section>
      <section className={styles.partnershipBenefitsSection}>
        <h4 className={styles.partnershipBenefitsTitle}>Partnership Benefits</h4>

        <div className={styles.partnershipCardsContainer}>
          <article className={styles.partnershipBenefitsCard}>
            <div className={styles.partnerIconWrapper}>
              <Image
                src="/images/parthner/technology.svg"
                alt="Technology Partner"
                width={50}
                height={50}
              />
            </div>

            <hgroup className={styles.partnerCardHeader}>
              <h4 className={styles.partnerCardTitle}>{translations.partnerTypes.technology.title}</h4>
              <p className={styles.partnerCardDescription}>{translations.partnerTypes.technology.description}</p>
            </hgroup>

            <ul className={styles.partnerBenefitsList}>
              {translations.partnerTypes.technology.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className={styles.partnerBenefitItem}
                >
                  <Image
                    src="/images/parthner/completely-parthner.svg"
                    alt="Check"
                    width={15}
                    height={11}
                    className={styles.checkIcon}
                  />
                  <span className={styles.partnerBenefitText}>{benefit}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.partnershipBenefitsCard}>
            <div className={styles.partnerIconWrapper}>
              <Image
                src="/images/parthner/agency.svg"
                alt="Agency Partner"
                width={50}
                height={50}
              />
            </div>

            <hgroup className={styles.partnerCardHeader}>
              <h4 className={styles.partnerCardTitle}>{translations.partnerTypes.agency.title}</h4>
              <p className={styles.partnerCardDescription}>{translations.partnerTypes.agency.description}</p>
            </hgroup>

            <ul className={styles.partnerBenefitsList}>
              {translations.partnerTypes.agency.benefits.map((benefit, index) => (
                <li
                  key={index}
                  className={styles.partnerBenefitItem}
                >
                  <Image
                    src="/images/parthner/completely-parthner.svg"
                    alt="Check"
                    width={15}
                    height={11}
                    className={styles.checkIcon}
                  />
                  <span className={styles.partnerBenefitText}>{benefit}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <section className={styles.ourPartnersSection}>
        <h4 className={styles.ourPartnersTitle}>{translations.ourPartners.title}</h4>
        <ul className={styles.partnersList}>
          {translations.ourPartners.partners.map((partner, index) => (
            <li
              key={index}
              className={styles.partnerCard}
            >
              {partner}
            </li>
          ))}
        </ul>
      </section>
      <section className={`mt-[120px] flex flex-col gap-[90px] ${styles.applicationSection}`}>
        <article className={styles.ctaSection}>
          <hgroup className="flex flex-col gap-[15px]">
            <h4 className={styles.ctaTitle}>Ready to Partner with Asio?</h4>
            <p className={styles.ctaDescription}>Apply today and let's build the future of AI-powered marketing together.</p>
          </hgroup>
        </article>
        <article>
          <hgroup className={styles.secondaryCtaHeader}>
            <h4 className={styles.secondaryCtaTitle}>Apply to Become an Asio Partner</h4>
            <p className={styles.secondaryCtaDescription}>Tell us a bit about your business, and let’s explore how we can grow together.</p>
          </hgroup>
          <form
            className={styles.applicationForm}
            onSubmit={handleSubmit}
          >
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
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 ${errors.fullName ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.fullName}
                />
              </BaseInput>
              {errors.fullName && <span className={styles.errorMessage}>{errors.fullName}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="companyName"
                label={
                  <>
                    {translations.applicationForm.fields.companyName}
                    <span className={styles.requiredAsterisk}>*</span>
                  </>
                }
              >
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 ${errors.companyName ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.companyName}
                />
              </BaseInput>
              {errors.companyName && <span className={styles.errorMessage}>{errors.companyName}</span>}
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
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 ${errors.email ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.email}
                />
              </BaseInput>
              {errors.email && <span className={styles.errorMessage}>{errors.email}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="phoneNumber"
                label={
                  <>
                    {translations.applicationForm.fields.phoneNumber}
                    <span className={styles.requiredAsterisk}>*</span>
                  </>
                }
              >
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 ${errors.phoneNumber ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.phoneNumber}
                />
              </BaseInput>
              {errors.phoneNumber && <span className={styles.errorMessage}>{errors.phoneNumber}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="website"
                label={translations.applicationForm.fields.website}
              >
                <input
                  type="url"
                  id="website"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 ${errors.website ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.website}
                />
              </BaseInput>
              {errors.website && <span className={styles.errorMessage}>{errors.website}</span>}
            </div>

            <div className={styles.formField}>
              <BaseInput
                id="partnershipType"
                label={translations.applicationForm.fields.partnershipType}
              >
                <select
                  id="partnershipType"
                  name="partnershipType"
                  value={formData.partnershipType}
                  onChange={handleInputChange}
                  className="w-full bg-transparent outline-none text-gray-700"
                >
                  <option value="technology">{translations.applicationForm.partnershipTypes.technology}</option>
                  <option value="agency">{translations.applicationForm.partnershipTypes.agency}</option>
                </select>
              </BaseInput>
            </div>

            <div className={`${styles.formField} ${styles.fullWidthField}`}>
              <BaseInput
                id="shortMessage"
                label={translations.applicationForm.fields.shortMessage}
              >
                <textarea
                  id="shortMessage"
                  name="shortMessage"
                  value={formData.shortMessage}
                  onChange={handleInputChange}
                  onBlur={handleBlur}
                  rows={4}
                  className={`w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 resize-none ${errors.shortMessage ? styles.inputError : ""}`}
                  placeholder={translations.applicationForm.placeholders.shortMessage}
                />
              </BaseInput>
              {errors.shortMessage && <span className={styles.errorMessage}>{errors.shortMessage}</span>}
            </div>

            <button
              type="submit"
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : translations.applicationForm.submitButton}
            </button>
          </form>
        </article>
      </section>
      <section className={`flex flex-col items-center gap-[70px] mt-[128px] ${styles.whatHappensNextSection}`}>
        <h4 className={styles.whatHappensNextTitle}>What happens next?</h4>

        <ul className={styles.whatHappensNextList}>
          <li>
            <div className={styles.whatHappensNextItem}>
              <Image
                src="/images/parthner/search-icon.svg"
                alt="Search"
                width={44}
                height={44}
              />
              <p className={styles.whatHappensNextText}>We review your application.</p>
            </div>
          </li>
          <li>
            <div className={styles.whatHappensNextItem}>
              <Image
                src="/images/parthner/phone-icon.svg"
                alt="Phone"
                width={44}
                height={44}
              />
              <p className={styles.whatHappensNextText}>We set up a short intro call.</p>
            </div>
          </li>
          <li>
            <div className={styles.whatHappensNextItem}>
              <Image
                src="/images/parthner/package-icon.svg"
                alt="Package"
                width={44}
                height={44}
              />
              <p className={styles.whatHappensNextText}>If approved, you'll get onboarding and partner materials.</p>
            </div>
          </li>
        </ul>
      </section>
      <section className="flex flex-col items-center gap-[30px] mt-[50px] mb-[100px]">
        <h4 className={styles.questionsTitle}>Questions before applying?</h4>

        <a
          href="#"
          className={styles.contactLink}
        >
          <Mail size={16} />
          Contact Us
        </a>
        <small className={styles.copyrightText}>© 2025 Asio Growth Ecosystem. All rights reserved.</small>
      </section>
    </>
  );
}

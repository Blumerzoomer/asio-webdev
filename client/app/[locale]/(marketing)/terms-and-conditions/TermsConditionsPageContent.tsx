import styles from "./styles/TermsConditions.module.css";

export interface TermsConditionsPageContentProps {
  translations: any;
}
export default function TermsConditionsPageContent({ translations }: TermsConditionsPageContentProps) {
  const t = translations || {};
  return (
    <section className={`${styles.container} flex gap-10 py-10 px-6 max-w-6xl mx-auto`} style={{ scrollBehavior: 'smooth' }}>

      <aside className="w-64 sticky top-24 h-max">
        <nav className="flex flex-col gap-3">
          <a href="#terms" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.terms || "Terms & Conditions"}
          </a>
          <a href="#cookies" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.cookies || "Cookie Policy"}
          </a>
          <a href="#finance" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.finance || "Finance & Credit"}
          </a>
          <a href="#mastery" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.mastery || "Mastery Policies"}
          </a>
          <a href="#security" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.security || "Security & Compliance"}
          </a>
          <a href="#disclaimer" className="text-black font-sf text-[14.4px] font-normal leading-[21.6px] hover:text-black/70 transition-colors">
            {t.sidebar?.disclaimer || "Disclaimer"}
          </a>
        </nav>
      </aside>

      <main className="flex-1 space-y-20">

        <section id="terms" className={`${styles.section} space-y-8`}>
          <h1 className={styles.cookiePolicyHeading}>{t.terms?.title || "Asio Terms and Conditions"}</h1>

        <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.terms?.sections?.introduction?.title || "1. Introduction"}
            </h2>
            <p className={styles.paragraph}>
              {t.terms?.sections?.introduction?.content || "Welcome to ASIO, a company operated by Muan Group. By accessing and using our services, you agree to comply with these terms and conditions. Please read this document carefully. If you do not agree with these terms, please do not use our services."}
            </p>
        </div>

        <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.terms?.sections?.definitions?.title || "2. Definitions"}
            </h2>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
            <li>
                <strong>{t.terms?.sections?.definitions?.asio?.split(":")[0] || "\"ASIO\""}</strong>: {t.terms?.sections?.definitions?.asio?.split(":")[1]?.trim() || "Refers to the company operated under Muan Group that offers conversational marketing services based on artificial intelligence."}
              </li>
              <li>
                <strong>{t.terms?.sections?.definitions?.user?.split(":")[0] || "\"User\""}</strong>: {t.terms?.sections?.definitions?.user?.split(":")[1]?.trim() || "Refers to a person or entity that accesses and uses ASIO services."}
            </li>
            <li>
                <strong>{t.terms?.sections?.definitions?.services?.split(":")[0] || "\"Services\""}</strong>: {t.terms?.sections?.definitions?.services?.split(":")[1]?.trim() || "Describes a suite of conversational marketing solutions, including but not limited to sales funnel automation, lead generation, and digital ad optimization, offered by ASIO."}
              </li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.terms?.sections?.eligibility?.title || "3. Eligibility"}
            </h2>
            <p className={styles.paragraph}>{t.terms?.sections?.eligibility?.intro || "To be eligible to use ASIO's services, you must:"}</p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              {(t.terms?.sections?.eligibility?.items || [
                "Be of legal age according to the laws of your country of residence.",
                "Provide true, complete, and up-to-date information during the registration process.",
                "Accept and comply with these terms and conditions."
              ]).map((item: string, index: number) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              4. Description of the Services
            </h2>
            <p className={styles.paragraph}>
              ASIO offers a comprehensive AI-powered marketing platform. Our services include:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>
                <strong>Sales Funnel Automation</strong>: Creating and managing automated sales funnels to optimize lead conversion.
            </li>
            <li>
                <strong>Lead Generation</strong>: Identifying and capturing potential customers through advanced digital marketing strategies.
            </li>
            <li>
                <strong>Digital Ad Optimization</strong>: The design, implementation, and monitoring of advertising campaigns across various digital platforms to maximize return on investment.
            </li>
            </ul>
        </div>

        <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              5. Registration and User Account
            </h2>
            <p className={styles.paragraph}>
              To access certain services, you must create an account by providing accurate and up-to-date information. You are responsible for:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Maintaining the confidentiality of your access credentials.</li>
              <li>Immediately notifying ASIO of any unauthorized use of your account.</li>
              <li>Ensuring your contact information and payment details are always up to date.</li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              6. Acceptable Use of the Services
            </h2>
            <p className={styles.paragraph}>You agree to:</p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Use the Services only for lawful purposes and in accordance with these Terms.</li>
              <li>Do not use the services to transmit content that is illegal, offensive, defamatory, or that infringes the rights of third parties.</li>
              <li>Do not attempt to access ASIO or other users' systems, data, or information without authorization.</li>
              <li>Do not engage in activities that may damage, disable, or overburden the ASIO infrastructure.</li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              7. Plans and Payments
            </h2>
            <p className={styles.paragraph}>
              ASIO offers different subscription plans tailored to each customer's needs. Specific details for each plan, including pricing and features, can be found on our website. By subscribing to a plan, you agree to:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Pay the corresponding fees within the established deadlines.</li>
              <li>Provide valid and up-to-date payment information.</li>
              <li>Authorize ASIO to charge the corresponding amounts to the selected payment method.</li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              8. Refund Policy
            </h2>
            <p className={styles.paragraph}>
              Due to the nature of our digital and personalized services, ASIO does not offer refunds once the service has been activated and delivered. However, if you experience issues or are not satisfied, you can contact the ASIO support team for assessment and solution.
            </p>
            <p className={styles.paragraph}>
              Refunds are only considered in exceptional cases, under the following criteria:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>That the customer has not received any service from ASIO, and</li>
              <li>That you have seen all the training videos included in the program, and</li>
              <li>That, after having actively requested support, you have not been able to use the program effectively.</li>
            </ul>
            <p className={styles.paragraph}>
              It's important to clarify that the estimated time of "72 hours to obtain a meeting" applies only in certain scenarios and depends on the client's level of progress and preparation at the time of purchasing the program.
            </p>
            <p className={styles.paragraph}>
              Once ASIO uses its own card to cover the initial advertising budget, refunds are not issued under any circumstances, as this indicates that:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>The implementation phase has been completed,</li>
              <li>ASIO's own capital has been put at risk,</li>
              <li>A significant amount of time and resources have been invested in the client's account.</li>
            </ul>
            <p className={styles.paragraph}>
              From that point on, it's the client's responsibility to continue investing in advertising and take control of their own business. The program's success depends largely on the client's commitment, follow-through, and execution.
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              9. Intellectual Property
            </h2>
            <p className={styles.paragraph}>
              All content, trademarks, logos, designs, software, and other elements associated with ASIO services are the exclusive property of ASIO or its licensors and are protected by intellectual property laws. You agree to:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Do not reproduce, distribute or modify the contents without prior written authorization from ASIO.</li>
              <li>Do not use any ASIO trademark or logo without express consent.</li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              10. Confidentiality
            </h2>
            <p className={styles.paragraph}>
              ASIO and the user agree to maintain the confidentiality of all sensitive or proprietary information exchanged during the provision of services. This obligation remains in effect even after the termination of the contractual relationship.
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              11. Protection of Personal Data
            </h2>
            <p className={styles.paragraph}>
              ASIO is committed to protecting users' personal data in accordance with applicable laws. Please refer to our Privacy Policy on our website for more details on how information is collected, used, and protected.
            </p>
        </div>

        <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              12. Limitation of Liability
            </h2>
            <p className={styles.paragraph}>
              While ASIO strives to provide high-quality services, we do not guarantee that the services will be error-free or uninterrupted. To the extent permitted by law, ASIO will not be liable for:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Direct, indirect, incidental, or consequential damages arising out of the use or inability to use the services.</li>
              <li>Loss of income, data, or reputation.</li>
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              13. Modifications to the Terms and Conditions
            </h2>
            <p className={styles.paragraph}>
              ASIO reserves the right to modify these terms and conditions at any time. Modifications will be effective upon posting on our website, and users are advised to review the document periodically to stay informed of any changes.
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              14. Termination of Service
            </h2>
            <p className={styles.paragraph}>
              ASIO may suspend or terminate your access to the services, including:
            </p>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              <li>Breach of these terms and conditions.</li>
              <li>Improper or fraudulent use of the services.</li>
              <li>Legal or governmental requirement.</li>
            </ul>
            <p className={styles.paragraph}>
              You may cancel your subscription at any time, subject to the cancellation policies specific to your plan.
            </p>
        </div>

        <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              15. Applicable Law and Jurisdiction
            </h2>
            <p className={styles.paragraph}>
              These terms and conditions are governed by the laws applicable in the jurisdiction where ASIO is headquartered. Any disputes relating to these terms shall be submitted to the competent courts of that jurisdiction.
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              16. Contact
            </h2>
            <p className={styles.paragraph}>
              If you have questions or clarifications regarding these terms and conditions, please contact ASIO through the contact methods provided on our website.
            </p>
        </div>

          <div className={styles.styledContainer}>
            <h3 className={`${styles.appendixMainHeading} mb-4`}>
              {t.terms?.annex1?.title || "Annex I - Conditions of the $1,000 MXN Bonus for Ads"}
            </h3>
            <p className={`${styles.appendixParagraph} mb-4`}>
              {t.terms?.annex1?.intro || "This appendix details the specific terms and conditions for the allocation of the exclusive $1,000 MXN bonus for customers who enroll in the Light Speed: Appointments in 72 Hours program."}
            </p>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.annex1?.sections?.nature?.title || "1. Nature of the Bond"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.annex1?.sections?.nature?.content || "The $1,000 MXN bonus is an incentive provided by ASIO to help program participants launch their first advertising campaigns. This bonus is not a registration discount or cash refund, but rather a promotional balance activated under specific conditions."}
              </p>
            </div>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.annex1?.sections?.requirements?.title || "2. Requirements to be Eligible"}
              </h4>
              <p className={styles.appendixParagraph}>{t.terms?.annex1?.sections?.requirements?.intro || "To access the bonus, the participant must:"}</p>
              <ul className={`list-disc ml-6 space-y-2 ${styles.appendixParagraph}`}>
                {(t.terms?.annex1?.sections?.requirements?.items || []).map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.annex1?.sections?.procedure?.title || "3. Procedure for Activating the Bonus"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.annex1?.sections?.procedure?.content || "Once requirements are met, submit an application through the channel designated by ASIO. The support team will review within up to 7 business days."}
              </p>
            </div>

            <div>
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.annex1?.sections?.restrictions?.title || "4. Restrictions"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.annex1?.sections?.restrictions?.content || "Non-transferable, non-exchangeable for cash. ASIO reserves the right to deny the bonus in cases of fraud or misuse."}
              </p>
            </div>
          </div>

          <div className={styles.styledContainer}>
            <h3 className={`${styles.appendixMainHeading} mb-4`}>
              {t.terms?.appendix2?.title || "Appendix 2: Light Speed 72 Hour Course Warranty Policy"}
            </h3>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.appendix2?.sections?.purpose?.title || "1. Purpose of the guarantee"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.appendix2?.sections?.purpose?.content || "This guarantee aims to ensure the satisfaction of clients who purchase the Light Speed course and fully apply the strategies taught within the program."}
              </p>
            </div>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.appendix2?.sections?.conditions?.title || "2. Conditions for the application of the guarantee"}
              </h4>
              <p className={styles.appendixParagraph}>{t.terms?.appendix2?.sections?.conditions?.content || "Must complete 100% of the course within 72 hours, implement all strategies with evidence, submit a detailed report, and have actively participated in support sessions. Request within 7 days after course end."}</p>
            </div>

            <div className="mb-4">
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.appendix2?.sections?.procedure?.title || "3. Procedure"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.appendix2?.sections?.procedure?.content || "Email compliance@asiomarketing.com with subject 'Warranty Request - Light Speed' attaching proofs."}
              </p>
            </div>

            <div>
              <h4 className={`${styles.appendixHeading} mb-2`}>
                {t.terms?.appendix2?.sections?.exclusions?.title || "4. Exclusions"}
              </h4>
              <p className={styles.appendixParagraph}>
                {t.terms?.appendix2?.sections?.exclusions?.content || "Does not apply if course not completed in 72h, insufficient evidence, request outside 7-day period, or previous refund requests."}
              </p>
            </div>
          </div>
        </section>

        <section id="cookies" className={`${styles.section} space-y-8`}>
          <h1 className={styles.cookiePolicyHeading}>
            {t.cookies?.title || "Cookie Policy"}
          </h1>

          <p className={styles.paragraph}>
            {t.cookies?.intro || "At ASIO, we use cookies and similar technologies to improve your experience on our website, personalize content and ads, provide social media features, and analyze traffic."}
          </p>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.cookies?.sections?.whatAre?.title || "1. What are Cookies?"}
            </h2>
            <p className={styles.paragraph}>
              {t.cookies?.sections?.whatAre?.content || "Cookies are small text files stored on your device. They can be Session cookies (deleted when browser closes) or Persistent cookies (remain until deleted)."}
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-3`}>
              {t.cookies?.sections?.types?.title || "2. What Types of Cookies Do We Use?"}
            </h2>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              {(t.cookies?.sections?.types?.items || [
                "Essential Cookies: Necessary for basic functioning (security, login).",
                "Performance and Analytics Cookies: Measure performance (Google Analytics, Meta Pixel, Hotjar).",
                "Functionality Cookies: Remember preferences (Language, Location).",
                "Advertising and Marketing Cookies: Show relevant ads (Google Ads, Facebook Ads)."
              ]).map((item: string, index: number) => {
                const parts = item.split(":");
                return (
                  <li key={index}>
                    <strong>{parts[0]}:</strong> {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.cookies?.sections?.manage?.title || "3. How to Manage and Disable Cookies?"}
            </h2>
            <p className={styles.paragraph}>
              {t.cookies?.sections?.manage?.content || "You can configure or block cookies through your browser settings (Chrome, Firefox, Edge, Safari) or via our website cookie banner."}
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.cookies?.sections?.thirdParty?.title || "4. Use of Third-Party Cookies"}
            </h2>
            <p className={styles.paragraph}>
              {t.cookies?.sections?.thirdParty?.content || "Some cookies are placed by third parties (social media, analytics) over which we have no direct control."}
            </p>
          </div>

          <div>
            <h2 className={`${styles.sectionHeading} mb-2`}>
              {t.cookies?.sections?.changes?.title || "5. Changes to the Cookie Policy"}
            </h2>
            <p className={styles.paragraph}>
              {t.cookies?.sections?.changes?.content || "We may update this policy at any time. Questions? Contact compliance@asiomarketing.com."}
            </p>
          </div>
        </section>

        <section id="finance" className={`${styles.section} space-y-8`}>
          <h2 className={styles.cookiePolicyHeading}>
            {t.finance?.title || "Finance & Credit Policies"}
          </h2>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.overview?.title || "1. Overview"}
            </h3>
            <p className={styles.paragraph}>
              {t.finance?.sections?.overview?.content || "These policies clarify how payments, credits, billing, and refunds work across the platform."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.paymentTerms?.title || "2. Payment Terms"}
            </h3>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              {(t.finance?.sections?.paymentTerms?.items || []).map((item: string, index: number) => {
                const parts = item.split(":");
                return (
                  <li key={index}>
                    <strong>{parts[0]}:</strong> {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.credits?.title || "3. ASIO Credits"}
            </h3>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              {(t.finance?.sections?.credits?.items || []).map((item: string, index: number) => {
                const parts = item.split(":");
                return (
                  <li key={index}>
                    <strong>{parts[0]}:</strong> {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.billing?.title || "4. Billing & Invoices"}
            </h3>
            <p className={styles.paragraph}>
              {t.finance?.sections?.billing?.content || "Invoices are accessible from the ASIO account and billing occurs at the start of each cycle."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.refund?.title || "5. Refund & Cancellation Policy"}
            </h3>
            <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
              {(t.finance?.sections?.refund?.items || []).map((item: string, index: number) => {
                const parts = item.split(":");
                return (
                  <li key={index}>
                    <strong>{parts[0]}:</strong> {parts.slice(1).join(":")}
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.latePayments?.title || "6. Late Payments & Failed Transactions"}
            </h3>
            <p className={styles.paragraph}>
              {t.finance?.sections?.latePayments?.content || "Failed payments result in notification and unresolved payments may lead to suspension."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.finance?.sections?.dispute?.title || "7. Dispute Resolution"}
            </h3>
            <p className={styles.paragraph}>
              {t.finance?.sections?.dispute?.content || "Contact compliance@asiomarketing.com within 14 days of the billing date for incorrect charges."}
            </p>
          </div>
        </section>

        <section id="mastery" className={`${styles.section} space-y-8`}>
          <h2 className={styles.cookiePolicyHeading}>
            {t.mastery?.title || "ASIO Mastery Policies"}
          </h2>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.mastery?.sections?.refund?.title || "Refund Policy"}
            </h3>
            <p className={styles.paragraph}>
              {t.mastery?.sections?.refund?.content || "We do not offer refunds for ASIO Mastery programs due to the digital nature and immediate access provided. We focus on Support & Guidance to ensure success rather than refunds."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.mastery?.sections?.cancellations?.title || "Cancellations"}
            </h3>
            <p className={styles.paragraph}>
              {t.mastery?.sections?.cancellations?.content || "Enrollment cannot be paused, canceled, or transferred once purchased. You retain lifetime access."}
            </p>
          </div>
        </section>

        <section id="security" className={`${styles.section} space-y-8`}>
          <h2 className={styles.cookiePolicyHeading}>
            {t.security?.title || "Security & Compliance Policy"}
          </h2>

          <p className={styles.paragraph}>
            {t.security?.intro || "ASIO Marketing is committed to maintaining the highest standards of security, privacy, and regulatory compliance (TCPA, DNC, GDPR)."}
          </p>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.dataPrivacy?.title || "1. Data Privacy & Security"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.dataPrivacy?.content || "Data stored using AES-256 encryption. Access restricted to authorized personnel with MFA. Routine vulnerability scans."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.dnc?.title || "2. Do Not Call (DNC) List Management"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.dnc?.content || "ASIO enforces strict adherence to DNC registries. Customers are responsible for ensuring lawful opt-in procedures for imported lists."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.tcpa?.title || "3. TCPA Compliance"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.tcpa?.content || "Promotional messages require prior express written consent. Messages must identify sender and provide opt-out. Customers indemnify ASIO from misuse."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.gdpr?.title || "4. GDPR & International Compliance"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.gdpr?.content || "Data processed under lawful bases. Individuals have rights to access/rectify/erase data. Cross-border transfers under SCCs."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.enforcement?.title || "5. Enforcement & Accountability"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.enforcement?.content || "Regular audits and annual training. Violations result in disciplinary action or termination."}
            </p>
          </div>

          <div>
            <h3 className={`${styles.sectionHeading} mb-2`}>
              {t.security?.sections?.forceMajeure?.title || "6. Force Majeure"}
            </h3>
            <p className={styles.paragraph}>
              {t.security?.sections?.forceMajeure?.content || "ASIO not liable for delays caused by events beyond reasonable control."}
            </p>
          </div>
        </section>

        <section id="disclaimer" className={`${styles.section} space-y-8`}>
          <h2 className={styles.cookiePolicyHeading}>
            {t.disclaimer?.title || "Disclaimer"}
          </h2>

          <p className={styles.paragraph}>
            {t.disclaimer?.intro || "The information provided on the ASIO website and courses is for general informational purposes only. We make no guarantees regarding results."}
          </p>

          <ul className={`list-disc ml-6 space-y-3 ${styles.paragraph}`}>
            {(t.disclaimer?.items || [
              "No Guarantee of Results: Past performance does not guarantee future results.",
              "No Professional Advice: Not legal, financial, or tax advice.",
              "Third-Party Tools: ASIO not responsible for third-party platform availability or compliance.",
              "Limitation of Liability: ASIO not liable for direct or indirect damages arising from use of services."
            ]).map((item: string, index: number) => {
              const parts = item.split(":");
              return (
                <li key={index}>
                  <strong>{parts[0]}:</strong> {parts.slice(1).join(":")}
                </li>
              );
            })}
          </ul>
        </section>

      </main>
    </section>
  );
}

import styles from "./styles/Privacy.module.css";

export interface PrivacyPageContentProps {
  translations: any;
}

export default function PrivacyPageContent({ translations }: PrivacyPageContentProps) {
  const t = translations || {};

  return (
    <section className={`${styles.container} flex flex-col gap-10 py-10 px-6 max-w-4xl mx-auto`}>
      <div className="space-y-8">
        <h1 className={styles.heading}>
          {t.title || "Privacy Policy"}
        </h1>

        <p className={styles.intro}>
          {t.intro || "Welcome to ASIO, a company operated by Muan Group. We are committed to protecting your personal information and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our services."}
        </p>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.informationCollection?.title || "1. Information We Collect"}
          </h2>
          
          <div className={styles.subsection}>
            <h3 className={styles.subsectionHeading}>
              {t.sections?.informationCollection?.providedByUser?.title || "1.1 Information provided by the user:"}
            </h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.providedByUser?.registration?.label || "Registration Information:"}</strong>{" "}
                {t.sections?.informationCollection?.providedByUser?.registration?.content || "Name, email address, phone number, and other information relevant to creating your account."}
              </li>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.providedByUser?.payment?.label || "Payment information:"}</strong>{" "}
                {t.sections?.informationCollection?.providedByUser?.payment?.content || "Data required to process payments, such as credit/debit card or billing information."}
              </li>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.providedByUser?.contact?.label || "Contact information:"}</strong>{" "}
                {t.sections?.informationCollection?.providedByUser?.contact?.content || "Information entered into contact or support forms."}
              </li>
            </ul>
          </div>

          <div className={styles.subsection}>
            <h3 className={styles.subsectionHeading}>
              {t.sections?.informationCollection?.collectedAutomatically?.title || "1.2 Information collected automatically:"}
            </h3>
            <ul className={styles.list}>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.collectedAutomatically?.usageData?.label || "Usage Data:"}</strong>{" "}
                {t.sections?.informationCollection?.collectedAutomatically?.usageData?.content || "Information about your activity on our platform, such as pages visited, browsing time, and interaction patterns."}
              </li>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.collectedAutomatically?.ipAddress?.label || "IP address and device data:"}</strong>{" "}
                {t.sections?.informationCollection?.collectedAutomatically?.ipAddress?.content || "Including device type, operating system, web browser, and approximate location."}
              </li>
              <li className={styles.listItem}>
                <strong>{t.sections?.informationCollection?.collectedAutomatically?.cookies?.label || "Cookies:"}</strong>{" "}
                {t.sections?.informationCollection?.collectedAutomatically?.cookies?.content || "We collect information through cookies to enhance your experience. For more details, see our Cookie Policy."}
              </li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.howWeUse?.title || "2. How We Use Your Information"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.howWeUse?.content || "We use the information we collect for the following purposes:"}
          </p>
          <ul className={styles.list}>
            {(t.sections?.howWeUse?.purposes || [
              "Provision of services",
              "Improving user experience",
              "Service analysis",
              "Marketing (with consent)",
              "Legal compliance"
            ]).map((purpose: string, index: number) => (
              <li key={index} className={styles.listItem}>{purpose}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.informationSharing?.title || "3. Information Sharing"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.informationSharing?.intro || "We do not sell or rent your personal information. However, we may share your information in the following circumstances:"}
          </p>
          <ul className={styles.list}>
            {(t.sections?.informationSharing?.circumstances || [
              "Service Providers",
              "Legal compliance",
              "Merger or Acquisition"
            ]).map((circumstance: string, index: number) => (
              <li key={index} className={styles.listItem}>{circumstance}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.dataSecurity?.title || "4. Data Security"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.dataSecurity?.content || "We implement technical and organizational security measures to protect your information from unauthorized access, alteration, or disclosure."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.userRights?.title || "5. User Rights"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.userRights?.intro || "You have the following rights regarding your personal information:"}
          </p>
          <ul className={styles.list}>
            {(t.sections?.userRights?.rights || [
              "Access and rectification",
              "Data Deletion",
              "Restriction of processing",
              "Opting out of processing"
            ]).map((right: string, index: number) => (
              <li key={index} className={styles.listItem}>{right}</li>
            ))}
          </ul>
          <p className={styles.paragraph}>
            {t.sections?.userRights?.contact || "To exercise these rights, please contact us at compliance@asiomarketing.com."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.dataRetention?.title || "6. Data Retention"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.dataRetention?.content || "We retain your information as long as necessary to provide our services and comply with legal obligations."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.useOfCookies?.title || "7. Use of Cookies"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.useOfCookies?.content || "ASIO uses cookies and other tracking technologies. For more details, please see our Cookie Policy."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.internationalTransfers?.title || "8. International Data Transfers"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.internationalTransfers?.content || "Your information may be transferred to and stored on servers located in other countries with different data protection laws."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.thirdPartyLinks?.title || "9. Links to Third Parties"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.thirdPartyLinks?.content || "Our platform may contain links to third-party websites. We are not responsible for the privacy practices of third-party sites linked from our platform."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.changes?.title || "10. Changes to this Privacy Policy"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.changes?.content || "We may update this Privacy Policy at any time. Changes will be posted on this page."}
          </p>
        </div>

        <div>
          <h2 className={styles.sectionHeading}>
            {t.sections?.contact?.title || "11. Contact"}
          </h2>
          <p className={styles.paragraph}>
            {t.sections?.contact?.content || "If you have any questions about this Privacy Policy, please contact us at contact@asiomarketing.com."}
          </p>
        </div>
      </div>
    </section>
  );
}


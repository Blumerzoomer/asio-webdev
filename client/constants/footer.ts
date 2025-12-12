import { ROUTES } from "./routes";

export const footerSections = [
  {
    title: "About",
    links: [
      { label: "Vibe", href: ROUTES.VIBE.BASE },
      { label: "Mastery", href: ROUTES.MASTERY.BASE },
      { label: "Bank & Wallet", href: ROUTES.BANK.BASE },
    ],
  },
  {
    title: "Partners",
    links: [
      { label: "Become a Partner", href: ROUTES.PARTNERS.BASE },
      { label: "Affiliate Program", href: ROUTES.AFFILIATE.BASE },
      { label: "Webinars - Community", href: ROUTES.WEBINARS.BASE },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blogs and insights", href: ROUTES.BLOG.BASE_WITH_ANCHOR },
      { label: "Guides & Templates", href: ROUTES.GUIDES.BASE },
      // { label: "Case Studies", href: "#" },
    ],
  },
  {
    title: "Help center",
    links: [
      { label: "FAQs", href: ROUTES.SUPPORT.FAQS },
      { label: "Billing & Payments", href: ROUTES.SUPPORT.BILLING_PAYMENTS },
      { label: "Account & Settings", href: ROUTES.SUPPORT.ACCOUNT_SETTINGS },
      { label: "Technical Support", href: ROUTES.SUPPORT.TECHNICAL_SUPPORT },
    ],
  },
  {
    title: "Contact Us",
    links: [
      { label: "Sales Inquiries", href: ROUTES.CONTACT.SALES_INQUIRIES },
      { label: "Customer Support", href: ROUTES.CONTACT.CUSTOMER_SUPPORT },
      { label: "Media & PR", href: ROUTES.CONTACT.MEDIA_PR },
      { label: "Office Locations", href: ROUTES.CONTACT.OFFICE_LOCATIONS },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: ROUTES.TERMS.TERMS },
      { label: "Disclaimer", href: ROUTES.TERMS.DISCLAIMER },
      { label: "Privacy Policy", href: ROUTES.PRIVACY },
      { label: "Finance & Credit Policies", href: ROUTES.TERMS.FINANCE },
      { label: "ASIO Mastery policies", href: ROUTES.TERMS.MASTERY },
      { label: "Cookie Policy", href: ROUTES.TERMS.COOKIES },
      { label: "Security & Compliance", href: ROUTES.TERMS.SECURITY },
    ],
  },
];

export const socialLinks = [
  { name: "Instagram", icon: "/images/social/instagram.svg" },
  { name: "X (Twitter)", icon: "/images/social/x-twitter.svg" },
  { name: "YouTube", icon: "/images/social/youtube.svg" },
  { name: "LinkedIn", icon: "/images/social/linkedin.svg" },
];


export interface CrmCard {
  id: string;
  name: string;
  subtitle: string;
  bottomText?: string;
  borderColor: string;
}

export interface CommunityItem {
  label: string;
  iconKey: string;
}

export interface BannerProps {
  bannerText: string;
}

export interface HeroSectionProps {
  title1: string;
  title2: string;
  title3: string;
  title4: string;
  subtitle1: string;
  subtitle2: string;
  cta: string;
}

export interface DashboardCardsSectionProps {
  vibeTitle: string;
  vibeTitleHighlight: string;
  vibeSubtitle: string;
  getSmarter: string;
  newLead: string;
  inProgress: string;
  sales: string;
  turnLeads: string;
  earnCashback: string;
  earnCashbackMobile: string;
}

export interface MarketingEngineSectionProps {
  title: string;
  titleHighlight: string;
  titleEnd: string;
  subtitle: string;
  step1Title: string;
  step1Subtitle: string;
  step2Title: string;
  step2Subtitle: string;
  step3Title: string;
  step3Subtitle: string;
}

export interface CommunitySectionProps {
  title: string;
  titleHighlight: string;
  subtitle: string;
  footer: string;
  footerHighlight: string;
}

export interface BankReward {
  icon: string;
  title: string;
  description: string[];
}

export interface HomePageProps {
  params: Promise<{ locale: string }>;
}

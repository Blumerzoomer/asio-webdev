import { getTranslations, type Locale } from "@/lib/i18n";
import AffiliatePageContent from "./AffiliatePageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AffiliatePage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return <AffiliatePageContent translations={t.affiliate} />;
}


import { getTranslations, type Locale } from "@/lib/i18n";
import PrivacyPageContent from "./PrivacyPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return <PrivacyPageContent translations={t.privacy || {}} />;
}


import { getTranslations, type Locale } from "@/lib/i18n";
import PartnersPageContent from "./PartnersPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function PartnersPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return <PartnersPageContent translations={t.partners} />;
}





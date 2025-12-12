import { getTranslations, type Locale } from "@/lib/i18n";
import GuidesPageContent from "./GuidesPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function GuidesPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return <GuidesPageContent translations={t.guides} />;
}

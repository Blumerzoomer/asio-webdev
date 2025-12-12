import { getTranslations, type Locale } from "@/lib/i18n";
import WebinarsPageContent from "./WebinarsPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function WebinarsPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return <WebinarsPageContent translations={(t as any).webinars || {}} />;
}


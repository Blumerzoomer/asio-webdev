import { getTranslations, type Locale } from "@/lib/i18n";
import BankPageContent from "./BankPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function BankPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);

  return <BankPageContent t={(t as any).bank || {}} />;
}


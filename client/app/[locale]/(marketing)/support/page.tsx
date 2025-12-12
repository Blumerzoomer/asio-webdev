import { Suspense } from "react";
import { getTranslations, type Locale } from "@/lib/i18n";
import SupportPageContent from "./SupportPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SupportPageContent translations={t.support} />
    </Suspense>
  );
}


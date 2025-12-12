import { Suspense } from "react";
import { getTranslations, type Locale } from "@/lib/i18n";
import ContactPageContent from "./ContactPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactPageContent translations={t.contact} locale={locale} />
    </Suspense>
  );
}


import { getTranslations, type Locale } from "@/lib/i18n";
import BlogPageContent from "./BlogPageContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  const t = getTranslations(locale as Locale);
  
  return <BlogPageContent translations={t.blog} />;
}


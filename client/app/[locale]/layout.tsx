import type { Metadata } from "next";
import "../globals.css";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Asio - AI Marketing Dashboard",
  description: "Scale up your business with Asio OS AI Marketing Dashboard",
};

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: paramsLocale } = await params;
  const headersList = await headers();
  const pathname = headersList.get("x-pathname") || headersList.get("referer") || "";

  let locale = paramsLocale;
  const pathnameLocaleMatch = pathname.match(/^\/(en|es)/);
  if (pathnameLocaleMatch) {
    locale = pathnameLocaleMatch[1];
  } else {
    const referer = headersList.get("referer") || "";
    const refererLocaleMatch = referer.match(/\/(en|es)\//);
    if (refererLocaleMatch) {
      locale = refererLocaleMatch[1];
    }
  }

  return (
    <html
      lang={locale}
      className="h-full"
    >
      <body className="font-sans antialiased h-full flex flex-col">
        <div className="flex flex-col h-full">
          <Header />
          <main className="flex-1 flex items-center">
            <div className="w-full max-w-[1200px] mx-auto px-2.5">{children}</div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

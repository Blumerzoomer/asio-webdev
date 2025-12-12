import { getTranslations, type Locale } from "@/lib/i18n";
import TermsConditionsPageContent from "./TermsConditionsPageContent";
import SmoothScrollWrapper from "./SmoothScrollWrapper";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function TermsAndConditionsPage({ params }:  Props) {
    const { locale } = await params;
    const t = getTranslations(locale as Locale);


	return (
		<SmoothScrollWrapper>
			<TermsConditionsPageContent translations={t.termsAndConditions || {}} />
		</SmoothScrollWrapper>
	);
}

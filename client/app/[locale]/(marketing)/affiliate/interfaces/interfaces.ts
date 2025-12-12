export interface AffiliatePageContentProps {
  translations: {
    whoCanApply: {
      title: string;
      subtitle: string;
      items: Array<{
        icon: string;
        alt: string;
        text: string;
      }>;
    };
    whyJoin: {
      title: string;
      description: string;
    };
    howItWorks: {
      title: string;
      steps: Array<{
        number: number;
        title: string;
        description: string;
      }>;
    };
    applicationForm: {
      title: string;
      fields: {
        fullName: string;
        email: string;
        phoneNumber: string;
        website: string;
        audience: string;
        masteryProgram: string;
        whyAffiliate: string;
        message: string;
      };
      placeholders: {
        fullName: string;
        email: string;
        phoneNumber: string;
        website: string;
        masteryProgram: string;
        whyAffiliate: string;
        message: string;
      };
      audienceOptions: string[];
      submitButton: string;
    };
    successWall: {
      title: string;
      description: string;
    };
  };
}


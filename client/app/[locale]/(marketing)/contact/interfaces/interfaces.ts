export interface ContactPageContentProps {
  translations: {
    title: string;
    hero: {
      title: string;
      titleHighlight: string;
      subtitle: string;
    };
    contactCards?: Array<{
      icon: string;
      title: string;
      href: string;
      badge: {
        text: string;
        variant: "sales" | "support" | "media" | "locations" | string;
      };
    }>;
    salesInquiries?: {
      title: string;
      subtitle: string;
      methods: Array<{
        icon: string;
        title: string;
        description: string;
        linkText?: string;
        href?: string;
      }>;
    };
    form: {
      name: {
        label: string;
        placeholder: string;
      };
      company: {
        label: string;
        placeholder: string;
      };
      email: {
        label: string;
        placeholder: string;
      };
      message: {
        label: string;
        placeholder: string;
      };
      submit: string;
    };
    customerSupport: {
      title: string;
      subtitle: string;
      email: string;
      phone: string;
      buttonText: string;
    };
    mediaPR: {
      title: string;
      subtitle: string;
      blogCards: Array<{
        category: string;
        title: string;
        description: string;
        buttonText: string;
        icon1: string;
        iconStyle?: "blue" | "purple" | string;
        backgroundGradient?: string;
        iconBackgroundGradient?: string;
        iconContainerBackground?: string;
        href?: string;
      }>;
    };
    offices: {
      title: string;
      subtitle: string;
      list: Array<{
        icon: string;
        city: string;
        badge?: string;
        department: string;
        address: string;
      }>;
    };
  };
}


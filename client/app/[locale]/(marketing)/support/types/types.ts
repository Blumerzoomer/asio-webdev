export interface SupportPageContentProps {
  translations: {
    hero: {
      title: string;
      titleHighlight: string;
      subtitle: string;
    };
    searchBar: {
      placeholderAI: string;
      placeholderHuman: string;
      aiLabel: string;
      humanLabel: string;
    };
    cards?: Array<{
      icon?: string;
      iconWidth?: number;
      iconHeight?: number;
      title: string;
      description: string;
    }>;
    faq: {
      title: string;
      categories: FAQCategory[];
    };
    ticketForm: {
      title: string;
      fields: {
        fullName: {
          label: string;
          placeholder: string;
        };
        email: {
          label: string;
          placeholder: string;
        };
        phone: {
          label: string;
          placeholder: string;
        };
        subject: {
          label: string;
          placeholder: string;
        };
        message: {
          label: string;
          placeholder: string;
        };
        attachments: {
          label: string;
          uploadText: string;
        };
        submit: string;
      };
    };
  };
}

export interface SupportCardProps {
  icon: string;
  iconWidth: number;
  iconHeight: number;
  title: string;
  description: string;
}

export interface TicketFormProps {
  translations: {
    title: string;
    fields: {
      fullName: {
        label: string;
        placeholder: string;
      };
      email: {
        label: string;
        placeholder: string;
      };
      phone: {
        label: string;
        placeholder: string;
      };
      subject: {
        label: string;
        placeholder: string;
      };
      message: {
        label: string;
        placeholder: string;
      };
      attachments: {
        label: string;
        uploadText: string;
      };
      submit: string;
    };
  };
}

export interface TicketFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  files: File[];
}

export interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface SearchBarProps {
  placeholderAI: string;
  placeholderHuman: string;
  aiLabel: string;
  humanLabel: string;
}

export interface FAQQuestion {
  question: string;
  answer: string;
}

export interface FAQCategory {
  title: string;
  questions: FAQQuestion[];
}

export interface FAQAccordionProps {
  categories: FAQCategory[];
}

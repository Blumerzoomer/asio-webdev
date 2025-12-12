export const SUPPORT_CARDS_CONFIG = [
  {
    icon: "/images/support/FAQs.svg",
    iconWidth: 23,
    iconHeight: 23,
  },
  {
    icon: "/images/support/payments.svg",
    iconWidth: 23,
    iconHeight: 16,
  },
  {
    icon: "/images/support/account.svg",
    iconWidth: 16,
    iconHeight: 21,
  },
  {
    icon: "/images/support/support.svg",
    iconWidth: 20,
    iconHeight: 23,
  },
];

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const VALIDATION_ERRORS = {
  FULL_NAME_REQUIRED: "Full name is required",
  EMAIL_REQUIRED: "Email is required",
  EMAIL_INVALID: "Please enter a valid email",
  SUBJECT_REQUIRED: "Subject is required",
  MESSAGE_REQUIRED: "Message is required",
};

export const FILE_ACCEPT_TYPES = "image/*,.pdf,.doc,.docx";

export const INITIAL_FORM_DATA = {
  fullName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  files: [],
};

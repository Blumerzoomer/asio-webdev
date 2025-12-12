export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  price: number;
  description: string;
  longDescription?: string;
  features?: string[];
  heading: {
    line1: string;
    line2: string;
    highlight: string;
    line3?: string;
    subtitle?: string;
  };
  metrics: {
    hours: string;
    funnels: string;
    level: string;
    messengerFunnels?: string;
    whatsappFunnels?: string;
    levelText?: string;
    systems?: string;
  };
  badge: {
    icon: string;
    iconWidth: number;
    iconHeight: number;
    textColor: string;
    bgColor: string;
    sectionBgColor: string;
    sectionBoxShadow?: string;
    innerBgGradient: string;
    innerBorder: string;
    badgeTextColor: string;
    badgeBackground: string;
    badgeBorderRadius?: string;
    isBundle?: boolean;
    bundleIcons?: Array<{
      icon: string;
      iconWidth: number;
      iconHeight: number;
    }>;
    bundleText?: string;
  };
  programIcon: string;
  paymentImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  buttonStyle: 'lightSpeed' | 'moneyMachine' | 'goViral' | 'showtime';
  bundleIcons?: Array<{
    programSlug: string;
  }>;
}

export const products: Record<string, Product> = {
  "light-speed": {
    id: "light-speed",
    slug: "light-speed",
    title: "Light Speed",
    subtitle: "Book your first appointments at the speed of light with step-by-step training in Messenger campaigns.",
    price: 7999,
    description: "Unlock the power of conversational marketing with Messenger. Learn step by step how to launch real campaigns, run ads, and turn chats into booked appointments.",
    longDescription: "Unlock the power of conversational marketing. Learn step by step how to launch real campaigns and turn chats into booked appointments instantly.",
    features: ["Campaign Setup", "Automated Flows", "Lead Qualification"],
    heading: {
      line1: "Book your first 100",
      line2: "meetings",
      highlight: "fast and simple"
    },
    metrics: {
      hours: "30+",
      funnels: "3",
      level: "Beginner"
    },
    badge: {
      icon: '/images/badges/lightning.svg',
      iconWidth: 12,
      iconHeight: 12,
      textColor: '#2563EB',
      bgColor: '#EAF2FF',
      sectionBgColor: '#EAF2FF',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#2563EB',
      badgeBackground: '#EAF2FF',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/lightspeed-program.svg',
    paymentImage: {
      src: '/images/payments/lightspeed-payment.svg',
      alt: 'Lightspeed Payment',
      width: 300,
      height: 220
    },
    buttonStyle: 'lightSpeed'
  },
  "money-machine": {
    id: "money-machine",
    slug: "money-machine",
    title: "Money Machine",
    subtitle: "Turn every chat into an opportunity. Implement AI inside WhatsApp, launch your first funnel, and fill your calendar with qualified meetings.",
    price: 7999,
    description: "Activate generative AI in your business and transform WhatsApp Business into an automated sales, prospecting, and loyalty funnel.",
    longDescription: "Activate generative AI in your business and transform WhatsApp Business into an automated sales, prospecting, and loyalty funnel.",
    features: ["AI Integration", "Funnel Architecture", "Calendar Sync"],
    heading: {
      line1: "Turn every chat into an",
      line2: "",
      highlight: "opportunity"
    },
    metrics: {
      hours: "30+",
      funnels: "3",
      level: "Beginner"
    },
    badge: {
      icon: '/images/badges/money-machine-bage.svg',
      iconWidth: 16,
      iconHeight: 20,
      textColor: '#16A34A',
      bgColor: '#F0FDF4',
      sectionBgColor: 'rgba(22, 163, 74, 0.14)',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#0CAB45',
      badgeBackground: 'rgba(12, 171, 69, 0.18)',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/money-machine-program.svg',
    paymentImage: {
      src: '/images/payments/money-machine-payment.svg',
      alt: 'Money Machine Payment',
      width: 300,
      height: 220
    },
    buttonStyle: 'moneyMachine'
  },
  "go-viral": {
    id: "go-viral",
    slug: "go-viral",
    title: "Go Viral",
    subtitle: "Multiply your presence 100x with Instagram. Leverage AI-driven Instagram messaging to grow your audience and convert followers into clients.",
    price: 7999,
    description: "Activate AI-powered content creation that drives traffic, leads, and sales directly from your Instagram.",
    longDescription: "Activate AI-powered content creation that drives traffic, leads, and sales directly from your Instagram.",
    features: ["AI Outreach Setup", "Automated IG DMs", "Lead Conversion Sequences"],
    heading: {
      line1: "Turn followers into",
      line2: "",
      highlight: "customers"
    },
    metrics: {
      hours: "30+",
      funnels: "3",
      level: "Beginner"
    },
    badge: {
      icon: '/images/badges/go-virual-bage.svg',
      iconWidth: 14,
      iconHeight: 14,
      textColor: '#EA580C',
      bgColor: '#FFF7ED',
      sectionBgColor: 'rgba(255, 1, 160, 0.08)',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#FF01A0',
      badgeBackground: 'rgba(255, 1, 160, 0.1)',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/go-virual-program.svg',
    paymentImage: {
      src: '/images/payments/go-virual-payment.svg',
      alt: 'Go Viral Payment',
      width: 400,
      height: 300
    },
    buttonStyle: 'goViral'
  },
  "show-time": {
    id: "show-time",
    slug: "show-time",
    title: "Show time",
    subtitle: "Unlock the power of video chats inside TikTok. Present your business like never before with professional strategies.",
    price: 7999,
    description: "Activate AI-powered storytelling that helps your brand dominate TikTok, attract attention, and drive real business growth — fast.",
    longDescription: "Activate AI-powered storytelling that helps your brand dominate TikTok, attract attention, and drive real business growth — fast.",
    features: ["Pitch Mastery", "Visual Design", "Stage Presence"],
    heading: {
      line1: "Turn every video into",
      line2: "",
      highlight: "visibility, followers, and profit"
    },
    metrics: {
      hours: "30+",
      funnels: "3",
      level: "Beginner"
    },
    badge: {
      icon: '/images/badges/show-time-bage.svg',
      iconWidth: 12,
      iconHeight: 12,
      textColor: '#7C3AED',
      bgColor: '#FAF5FF',
      sectionBgColor: '#D3D3D3',
      sectionBoxShadow: 'inset -12px -13px 11px -13px rgba(239, 29, 81, 0.32), inset 5px 6px 14.1px rgba(104, 200, 205, 0.32)',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.24) 1.99%, rgba(255, 255, 255, 0.768) 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#000000',
      badgeBackground: 'rgba(0, 0, 0, 0.19)',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/showtime-program.svg',
    paymentImage: {
      src: '/images/payments/show-time-payment.svg',
      alt: 'Show time Payment',
      width: 300,
      height: 220
    },
    buttonStyle: 'showtime'
  },
  "messaging-bundle": {
    id: "messaging-bundle",
    slug: "messaging-bundle",
    title: "Messaging Bundle",
    subtitle: "Includes Light Speed + WhatsApp Money Machine. Two of the most powerful messaging apps combined to scale your business faster.",
    price: 11750,
    description: "Get both of our flagship systems in one powerful bundle. LightSpeed (Messenger) + Money Machine (WhatsApp) give you everything you need to book more meetings, convert more leads, and scale faster — no matter where the conversation starts.",
    longDescription: "Get both of our flagship systems in one powerful bundle. LightSpeed (Messenger) + Money Machine (WhatsApp) give you everything you need to book more meetings, convert more leads, and scale faster — no matter where the conversation starts.",
    heading: {
      line1: "Turn every chat into an",
      line2: "opportunity",
      line3: "Across Messenger & WhatsApp",
      highlight: "opportunity",
      subtitle: "Get both of our flagship systems in one powerful bundle. LightSpeed (Messenger) + Money Machine (WhatsApp) give you everything you need to book more meetings, convert more leads, and scale faster — no matter where the conversation starts."
    },
    metrics: {
      hours: "60+",
      funnels: "6",
      level: "All Levels",
      messengerFunnels: "3",
      whatsappFunnels: "3",
      levelText: "Beginner"
    },
    badge: {
      icon: '/images/badges/lightning.svg',
      iconWidth: 12,
      iconHeight: 12,
      textColor: '#2563EB',
      bgColor: '#EAF2FF',
      sectionBgColor: '#EAF2FF',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#2563EB',
      badgeBackground: 'linear-gradient(90deg, rgba(37, 99, 235, 0.06) 0%, rgba(12, 171, 69, 0.06) 100%)',
      badgeBorderRadius: '9999px',
      isBundle: true,
      bundleIcons: [
        {
          icon: '/images/badges/lightning.svg',
          iconWidth: 12,
          iconHeight: 12
        },
        {
          icon: '/images/badges/money-machine-bage.svg',
          iconWidth: 12,
          iconHeight: 12
        }
      ],
      bundleText: 'BUNDLE: LIGHTSPEED + MONEY MACHINE'
    },
    programIcon: '/images/program-icons/lightspeed-program.svg',
    paymentImage: {
      src: '/images/bundles/messaging-bundle.svg',
      alt: 'Messaging Bundle',
      width: 280,
      height: 230
    },
    buttonStyle: 'lightSpeed',
    bundleIcons: [
      {
        programSlug: 'light-speed'
      },
      {
        programSlug: 'money-machine'
      }
    ]
  },
  "full-growth-bundle": {
    id: "full-growth-bundle",
    slug: "full-growth-bundle",
    title: "Full Growth Bundle",
    subtitle: "Includes Go Viral + WhatsApp + Light Speed. All three messaging platforms, powered by AI, working together.",
    price: 17000,
    description: "The ultimate growth bundle that gives you full access to Go Viral, LightSpeed, and Money Machine programs. Three powerful AI-driven systems working together to convert followers into customers, and chats into booked appointments — across every major messaging platform.",
    longDescription: "The ultimate growth bundle that gives you full access to Go Viral, LightSpeed, and Money Machine programs. Three powerful AI-driven systems working together to convert followers into customers, and chats into booked appointments — across every major messaging platform.",
    heading: {
      line1: "Unlock all three client-acquisition systems — Instagram, WhatsApp & Messenger.",
      line2: "",
      highlight: "",
      subtitle: "The ultimate growth bundle that gives you full access to Go Viral, LightSpeed, and Money Machine programs. Three powerful AI-driven systems working together to convert followers into customers, and chats into booked appointments — across every major messaging platform."
    },
    metrics: {
      hours: "80+",
      funnels: "9",
      level: "Beginner",
      systems: "3 Systems"
    },
    badge: {
      icon: '/images/badges/lightning.svg',
      iconWidth: 12,
      iconHeight: 12,
      textColor: '#2563EB',
      bgColor: '#EAF2FF',
      sectionBgColor: '#EAF2FF',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#2563EB',
      badgeBackground: 'linear-gradient(90deg, rgba(37, 99, 235, 0.06) 0%, rgba(255, 1, 160, 0.06) 50%, rgba(12, 171, 69, 0.06) 100%)',
      badgeBorderRadius: '9999px',
      isBundle: true,
      bundleIcons: [
        {
          icon: '/images/badges/go-virual-bage.svg',
          iconWidth: 12,
          iconHeight: 12
        },
        {
          icon: '/images/badges/lightning.svg',
          iconWidth: 12,
          iconHeight: 12
        },
        {
          icon: '/images/badges/money-machine-bage.svg',
          iconWidth: 12,
          iconHeight: 12
        }
      ]
    },
    programIcon: '/images/program-icons/lightspeed-program.svg',
    paymentImage: {
      src: '/images/bundles/full-growth-bundle.svg',
      alt: 'Full Growth Bundle',
      width: 310,
      height: 340
    },
    buttonStyle: 'lightSpeed',
    bundleIcons: [
      {
        programSlug: 'light-speed'
      },
      {
        programSlug: 'money-machine'
      },
      {
        programSlug: 'go-viral'
      }
    ]
  },
  "mini-programs": {
    id: "mini-programs",
    slug: "mini-programs",
    title: "AI Mini-Courses (Kits)",
    subtitle: "Short, powerful lessons that teach you one skill at a time. Each mini-course is designed to be practical, hands-on, and instantly useful for your business, marketing, and content creation.",
    price: 1500,
    description: "Short, powerful lessons that teach you one skill at a time. Each mini-course is designed to be practical, hands-on, and instantly useful for your business, marketing, and content creation.",
    longDescription: "Short, powerful lessons that teach you one skill at a time. Each mini-course is designed to be practical, hands-on, and instantly useful for your business, marketing, and content creation.",
    heading: {
      line1: "Learn Fast.",
      line2: "Apply Immediately.",
      highlight: ""
    },
    metrics: {
      hours: "10+",
      funnels: "1",
      level: "Beginner"
    },
    badge: {
      icon: '/images/badges/mini-programs-badge.svg',
      iconWidth: 17,
      iconHeight: 24,
      textColor: '#000',
      bgColor: '#EAF2FF',
      sectionBgColor: '#EAF2FF',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#000',
      badgeBackground: 'linear-gradient(270deg, rgba(143, 186, 255, 0.16) 0%, rgba(193, 154, 255, 0.16) 56.73%, rgba(222, 201, 255, 0.16) 100%)',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/lightspeed-program.svg',
    paymentImage: {
      src: '/images/bundles/miniprogram.svg',
      alt: 'Mini Programs',
      width: 280,
      height: 230
    },
    buttonStyle: 'lightSpeed'
  },
  "bundle": {
    id: "bundle",
    slug: "bundle",
    title: "Bundle",
    subtitle: "Get access to multiple programs at a discounted price.",
    price: 11750,
    description: "Get access to multiple programs at a discounted price.",
    longDescription: "Get access to multiple programs at a discounted price.",
    heading: {
      line1: "Complete",
      line2: "Bundle",
      highlight: "Package"
    },
    metrics: {
      hours: "60+",
      funnels: "6",
      level: "All Levels"
    },
    badge: {
      icon: '/images/badges/lightning.svg',
      iconWidth: 12,
      iconHeight: 12,
      textColor: '#2563EB',
      bgColor: '#EAF2FF',
      sectionBgColor: '#EAF2FF',
      innerBgGradient: 'radial-gradient(70.15% 131.74% at 51.77% 45.19%, rgba(255, 255, 255, 0.11) 1.99%, #FFFFFF 100%)',
      innerBorder: '1px solid rgba(255, 255, 255, 0.44)',
      badgeTextColor: '#2563EB',
      badgeBackground: '#EAF2FF',
      badgeBorderRadius: '9999px'
    },
    programIcon: '/images/program-icons/lightspeed-program.svg',
    paymentImage: {
      src: '/images/bundles/miniprogram.svg',
      alt: 'Bundle',
      width: 280,
      height: 230
    },
    buttonStyle: 'lightSpeed'
  }
};

const slugMap: Record<string, string> = {
  'chat-pro': 'show-time',
};

export const getProductBySlug = (slug: string): Product | undefined => {
  const mappedSlug = slugMap[slug] || slug;
  return products[mappedSlug];
};

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

export const validProductSlugs = Object.keys(products);

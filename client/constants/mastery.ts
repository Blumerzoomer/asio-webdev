export const programNames: Record<string, string> = {
  'light-speed': 'Light Speed',
  'money-machine': 'Money Machine',
  'go-viral': 'Go VIRAL',
  'chat-pro': 'Show time'
};

export const validPrograms = ['light-speed', 'money-machine', 'go-viral', 'chat-pro'] as const;

export const programContent: Record<string, {
  heading: {
    line1: string;
    line2: string;
    highlight: string;
  };
  description: string;
  features: Array<{
    value: string;
    label: string;
  }>;
}> = {
  'light-speed': {
    heading: {
      line1: 'Book your first 100',
      line2: 'meetings',
      highlight: 'fast and simple'
    },
    description: 'Unlock the power of conversational marketing with Messenger. Learn step by step how to launch real campaigns, run ads, and turn chats into booked appointments.',
    features: [
      { value: '30+', label: 'Hours of Content' },
      { value: '3', label: 'Ready Funnels' },
      { value: 'Beginner', label: 'Level' }
    ]
  },
  'money-machine': {
    heading: {
      line1: 'Turn every chat into an',
      line2: '',
      highlight: 'opportunity'
    },
    description: 'Activate generative AI in your business and transform WhatsApp Business into an automated sales, prospecting, and loyalty funnel.',
    features: [
      { value: '30+', label: 'Hours of Content' },
      { value: '3', label: 'Ready Funnels' },
      { value: 'Beginner', label: 'Level' }
    ]
  },
  'go-viral': {
    heading: {
      line1: 'Turn followers into',
      line2: '',
      highlight: 'customers'
    },
    description: 'Activate AI-powered content creation that drives traffic, leads, and sales directly from your Instagram.',
    features: [
      { value: '30+', label: 'Hours of Content' },
      { value: '3', label: 'Ready Funnels' },
      { value: 'Beginner', label: 'Level' }
    ]
  },
  'chat-pro': {
    heading: {
      line1: 'Turn every video into',
      line2: '',
      highlight: 'visibility, followers, and profit'
    },
    description: 'Activate AI-powered storytelling that helps your brand dominate TikTok, attract attention, and drive real business growth — fast.',
    features: [
      { value: '30+', label: 'Hours of Content' },
      { value: '3', label: 'Ready Funnels' },
      { value: 'Beginner', label: 'Level' }
    ]
  }
};

export const programBadges: Record<string, { 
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
}> = {
  'light-speed': {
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
  'money-machine': {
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
  'go-viral': {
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
  'chat-pro': {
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
  }
};


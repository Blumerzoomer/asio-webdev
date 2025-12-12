import { CrmCard, CommunityItem, BankReward } from "./types/types";

export const stats = [
  { icon: "/images/icons/people.svg", alt: "People", value: "18", label: "Leads" },
  {
    icon: "/images/icons/calendar-tick.svg",
    alt: "Calendar",
    value: "33",
    label: "Meetings",
  },
  {
    icon: "/images/icons/tick-circle.svg",
    alt: "Tick",
    value: "2",
    label: "Sales",
  },
  {
    icon: "/images/common/money-recive.svg",
    alt: "Money",
    value: "12%",
    label: "CR",
  },
];

export const communityItems: CommunityItem[] = [
  {
    label: "Insurance Brokers & Agents",
    iconKey: "insurance",
  },
  {
    label: "Real Estate Brokers",
    iconKey: "realEstate",
  },
  {
    label: "Independent Consultants",
    iconKey: "independent",
  },
  {
    label: "Business Coaches & Educators",
    iconKey: "business",
  },
  {
    label: "Software & SaaS Companies",
    iconKey: "software",
  },
  {
    label: "Spas & Beauty Salons",
    iconKey: "spas",
  },
  {
    label: "Network & Multi-Level Marketers",
    iconKey: "network",
  },
];

export const crmCards: CrmCard[] = [
  {
    id: "evan",
    name: "Evan M.",
    subtitle: "Northvale",
    borderColor: "#FFD700",
  },
  {
    id: "lila",
    name: "Lila D.",
    subtitle: "Brightshore",
    bottomText: "Product",
    borderColor: "#FF8C42",
  },
  {
    id: "marcus",
    name: "Marcus E.",
    subtitle: "Silverline",
    bottomText: "$10,000",
    borderColor: "#4CAF50",
  },
];

export const bankRewards: BankReward[] = [
  {
    icon: "/images/icons/bank-card-globe.svg",
    title: "Ad Spend Rewards",
    description: ["Spend $15,000 on ads", "Get $1000 in extra credits."],
  },
  {
    icon: "/images/icons/bank-card-user.svg",
    title: "Lead Generation Bonus",
    description: ["Generate 20 fresh new leads from ads.", "Earn 250 extra credits."],
  },
  {
    icon: "/images/icons/bank-card-rocket.svg",
    title: "Community Contribution",
    description: ["Submit a social post.", "Earn 300 extra credits."],
  },
  {
    icon: "/images/icons/bank-card-diploma.svg",
    title: "Learning Accelerator",
    description: ["Join one of the mastery program", "and launch your first campaign.", "Get 500 extra credits."],
  },
];

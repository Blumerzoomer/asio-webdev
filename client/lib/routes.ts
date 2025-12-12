export const routes = {
  home: "/",
  vibe: "/vibe",
  mastery: "/mastery",
  bank: "/bank",
  guides: "/guides",
  partners: "/partners",
  checkout: "/checkout",
  login: "https://app.asiomarketing.com/login",
  signup: "https://app.asiomarketing.com/login",
} as const;

export const navigationLinks = [
  { href: routes.vibe, label: "Vibe" },
  { href: routes.mastery, label: "Mastery" },
  { href: routes.bank, label: "Bank" },
] as const;


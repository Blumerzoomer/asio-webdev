export interface UpcomingWebinar {
  date: string;
  topic: string;
  status: 'free' | 'members';
}

export const upcomingWebinars: UpcomingWebinar[] = [
  {
    date: "Nov 28, 2025",
    topic: "AI Sales Automation 101",
    status: "free",
  },
  {
    date: "Nov 29, 2025",
    topic: "Advanced Lead Gen Funnels",
    status: "members",
  },
  {
    date: "Dec 01, 2025",
    topic: "Community Growth Hacking",
    status: "free",
  },
];

export const nextWebinarDate = new Date("2025-11-28T00:00:00");


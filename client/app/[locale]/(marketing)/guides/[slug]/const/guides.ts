export interface Guide {
  slug: string;
  badge: string;
  badgeBg: string;
  color: string;
  title: string;
  date: string;
  content: string;
}

export const guides: Record<string, Guide> = {
  "how-to-10x-sales-with-ai-automation-patterns": {
    slug: "how-to-10x-sales-with-ai-automation-patterns",
    badge: "Automation",
    badgeBg: "#FAF5FF",
    color: "#E5D9FF",
    title: "What is ManyChat and why is it the\ntool that is revolutionizing\nconversational marketing in 2025?",
    date: "Nov 24, 2025",
    content: `By 2025, businesses stopped relying solely on calls, manual messages, or late responses. Today, customers want immediate responses, personalized attention, and simple processes. Companies that don't adapt are losing sales daily.

In this context, a tool emerges that transforms the way brands communicate, capture prospects and generate automatic sales: ManyChat.

The world's number one conversational marketing platform, designed to automate conversations, qualify leads, and generate sales without human effort.

In this article you will discover what ManyChat is, how it works on WhatsApp, Instagram and Messenger, why it is indispensable for businesses that sell 1 to 1 and real examples of bots that are generating automatic income today.

What is ManyChat?

ManyChat is a conversational automation platform that allows you to create intelligent bots without the need for programming. With it you can automate:

• Customer service
• Lead capture
• Prospect tracking
• Answers to frequently asked questions
• Sending personalized information
• Appointment scheduling
• The sale of products or services
• After-sales support

It works by connecting your social networks and messaging apps with automated flows that converse with your customers as a human virtual assistant would, but working 24/7, without rest.

ManyChat supports the platforms where most customers interact:
• WhatsApp
• Instagram
• Facebook Messenger
• Websites

How ManyChat Works on Each Platform

1. ManyChat on WhatsApp

WhatsApp is the most powerful channel for sales in Latin America. ManyChat on WhatsApp allows:
• Capture leads automatically with buttons or links
• Send instant replies without typing manually
• Automatically follow up with prospects
• Send information, price lists or PDFs
• Schedule appointments with Calendly integration
• Recover prospects who stopped responding

For businesses selling 1-to-1, this means fewer manual messages, fewer working hours, and more predictable sales.

2. ManyChat on Instagram

Instagram is no longer just a social network: it is a sales channel. ManyChat on Instagram allows:
• Automatically respond to keywords such as "info", "price", "agenda", etc.
• Trigger flows when someone replies to a story
• Capture leads from comments on posts
• Send automated messages to people who use a hashtag
• Qualify prospects before passing them on to WhatsApp or closer

It is ideal for coaches, real estate agents, insurance agents, dentists, courses and professional services.

3. ManyChat on Messenger

Messenger remains the most stable official channel for running Meta Ads to messages. With ManyChat you can:
• Connect your ads to a bot that qualifies the prospect
• Capture email and phone automatically
• Integrate payments, agendas or surveys
• Take the user to book an appointment on Calendly
• Automate post-ad-tracking

The Meta Ads + ManyChat combination is one of the most effective strategies for 1-to-1 sales in 2025.

Why ManyChat is indispensable for businesses that sell 1-on-1

If your business needs to talk to the prospect before selling (insurance, real estate, consultancies, coaches, dentists, professional services), ManyChat is a must today.

1. Respond 24/7: You don't lose prospects by not answering.
2. Qualify leads automatically: Ask smart questions to make sure the prospect is a good fit for your service.
3. Saves time and effort: Reduce repetitive messages that consume hours a day.
4. Increase the number of appointments scheduled: With automatic reminders and follow-up flows.
5. Convert followers into customers: It takes natural interaction and turns it into real opportunities.
6. Reduce the cost per message in Meta Ads: A well-structured bot can reduce costs by up to 70%.
7. Make your business scalable: You no longer depend on one person answering all day.

Real Use Cases (2025)

ManyChat works in hundreds of industries. Here are some examples:

1. Real estate: A bot captures the lead from an ad, rates budget, area of interest and type of property, and finally schedules an appointment with an advisor.
2. Insurance Agents: The bot asks age, type of insurance sought, income and financial goal, filters out unsuitable customers and schedules an informative meeting.
3. Private dentists: The bot responds to prices, services, schedules appointments and sends reminders, reducing no-shows.
4. Coaches and consultants: Connect ads with a stream that validates interests, gets phone and mail, and books a clarity call.
5. Restaurants: Automatic bookings, interactive menu and promotions.
6. E-commerce: Abandoned cart tracking and after-sales support.

Examples of automated bots that are working today

Here are some flows that companies are using successfully:

1. Quick Capture Bot: Greeting, Question of interest, Segmentation, Phone and email capture, Scheduling.
2. Smart Tracking Bot: Message 1: Gentle Reminder, Message 2: Benefits of the service, Message 3: Social proof, Message 4: Final CTA.
3. Cold Lead Recovery Bot: "Are you still interested?", Options: Yes / After / No, Automatic reactivation.
4. Instagram Comment Bot: When someone comments "INFO", the bot sends a DM with all the information and guides them to the conversion.
5. Meta Ads Bot: Key question → Filtering → Data Capture → Scheduling.

ManyChat isn't just a bot: it's a tool that automates your business, reduces costs, eliminates hours of manual work, and converts more prospects into customers.

By 2025, companies that don't integrate conversational automation will be missing out on opportunities every day.

If you're looking to attract more customers, have more efficient processes, and increase your sales without hiring more staff, ManyChat is the platform you should master.`
  },
  "how-to-use-instagram-dm-automation-features": {
    slug: "how-to-use-instagram-dm-automation-features",
    badge: "Social Media",
    badgeBg: "#E6F4FF",
    color: "#D1ECFF",
    title: "How to Use Instagram DM\nAutomation Features",
    date: "Nov 24, 2025",
    content: "Content for this guide will be added here..."
  },
  "how-to-track-key-roi-metrics-in-your-crm": {
    slug: "how-to-track-key-roi-metrics-in-your-crm",
    badge: "Analytics",
    badgeBg: "#F0FFF4",
    color: "#E0FFEB",
    title: "How to Track Key ROI Metrics\nin Your CRM",
    date: "Nov 24, 2025",
    content: "Content for this guide will be added here..."
  },
  "how-to-scale-credit-with-business-growth": {
    slug: "how-to-scale-credit-with-business-growth",
    badge: "Strategy",
    badgeBg: "#FFF5F0",
    color: "#FFD4BF",
    title: "How to Scale Credit with\nBusiness Growth",
    date: "Nov 24, 2025",
    content: "Content for this guide will be added here..."
  },
  "how-to-create-viral-content-loops": {
    slug: "how-to-create-viral-content-loops",
    badge: "Content",
    badgeBg: "#F0FAFF",
    color: "#CDF3FF",
    title: "How to Create Viral Content\nLoops",
    date: "Nov 24, 2025",
    content: "Content for this guide will be added here..."
  },
};

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides[slug];
}

export function getAllGuides(): Guide[] {
  return Object.values(guides);
}


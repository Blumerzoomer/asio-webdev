import { PastWebinarCardProps } from "@/components/ui/pastwebinarcard";

export const pastWebinarVideoUrls: string[] = [
  "https://www.youtube.com/watch?v=t3cZazJg3Fo&list=PLkiuTCY_GLIj_4vuIokjwtGgGYSX_EmV1&index=2",
  "https://www.youtube.com/watch?v=9K8YSIoldho&list=PLkiuTCY_GLIj_4vuIokjwtGgGYSX_EmV1&index=3",
  "https://www.youtube.com/watch?v=TIgnB6qmPOc&list=PLkiuTCY_GLIj_4vuIokjwtGgGYSX_EmV1&index=4",
  "https://youtu.be/RvrAJJZG13M",
  "https://www.youtube.com/watch?v=P6TwyE6NnZA",
  "https://youtu.be/UM2qq2qe344",
  "https://youtu.be/63SaF9IlB3E",
  "https://youtu.be/OvDIZje8f88",
  "https://youtu.be/RAkPJ_FqQXo",
  "https://youtu.be/C99LYyon8zk",
  "https://www.youtube.com/watch?v=kbGtJyzryM8",
];

const gradients = [
  "linear-gradient(45deg, #F3F4F6 0%, #F9FAFB 100%)",
  "linear-gradient(45deg, #BAE6FD 0%, #F9FAFB 100%)",
  "linear-gradient(45deg, #FFDAC1 0%, #F9FAFB 100%)",
  "linear-gradient(45deg, #E0E7FF 0%, #F9FAFB 100%)",
  "linear-gradient(45deg, #FDE68A 0%, #F9FAFB 100%)",
];

export const pastWebinars: PastWebinarCardProps[] = pastWebinarVideoUrls.map((url, idx) => ({
  status: "free",
  title: `Webinar #${idx + 1}`,
  description: "Watch the full replay now.",
  videoPreviewBg: gradients[idx % gradients.length],
  videoUrl: url,
}));


"use client";

import { Timeline, type TimelineStep } from "./Timeline";
import { getTranslations, type Locale } from "@/lib/i18n";
import styles from "../styles/VibePage.module.css";

interface VibeTimelineProps {
  locale: Locale;
}

export function VibeTimeline({ locale }: VibeTimelineProps) {
  const t = getTranslations(locale);
  const steps: TimelineStep[] = t.vibe.timeline.steps.map((step) => ({
    number: step.number,
    title: step.title,
    description: step.description,
    icon: step.icon,
    position: step.position as "left" | "right",
  }));

  return (
    <Timeline steps={steps} />
  );
}


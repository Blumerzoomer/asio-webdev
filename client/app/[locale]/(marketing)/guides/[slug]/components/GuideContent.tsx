"use client";

import { useGuideContentRenderer } from "../hooks/useGuideContentRenderer";

interface GuideContentProps {
  content: string;
}

export default function GuideContent({ content }: GuideContentProps) {
  const renderedContent = useGuideContentRenderer(content);

  return <article>{renderedContent}</article>;
}


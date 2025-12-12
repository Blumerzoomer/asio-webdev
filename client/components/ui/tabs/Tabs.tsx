"use client";

import { useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TabsProps {
  defaultValue?: string;
  tabs: Array<{
    value: string;
    label: string;
    content: ReactNode;
  }>;
  className?: string;
  showFilterButton?: boolean;
}

export default function Tabs({ defaultValue, tabs, className, showFilterButton = false }: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultValue || tabs[0]?.value);

  const activeContent = tabs.find((tab) => tab.value === activeTab)?.content;

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center">
        <div className="flex flex-1 items-center gap-1 flex-wrap md:flex-nowrap">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={cn(
                "px-4 py-2 transition-all relative text-center font-sfpro text-[15.162px] font-bold leading-[22.743px] inline-block",
                "md:px-4 md:py-2 px-3 py-1.5 md:text-[15.162px] text-[13px]",
                activeTab === tab.value
                  ? "text-[#0F172A]"
                  : "text-gray-500 hover:text-gray-700"
              )}
              style={activeTab === tab.value ? { borderBottom: "1.895px solid #A855F7" } : undefined}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-6">{activeContent}</div>
    </div>
  );
}


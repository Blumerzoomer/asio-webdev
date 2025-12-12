"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GradientHeadingProps {
  title: string;
  titleHighlight: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
  mobileSize?: string;
  desktopSize?: string;
}

const GradientHeading: React.FC<GradientHeadingProps> = ({
  title,
  titleHighlight,
  as: Component = "h1",
  className,
  mobileSize = "text-[41px] leading-[49px]",
  desktopSize = "lg:text-[85.3281px] lg:leading-[85px]",
}) => {
  return (
    <Component
      className={cn(
        "font-bold text-center mb-4 lg:mb-6",
        mobileSize,
        desktopSize,
        className
      )}
    >
      <span className="text-[#0F172A]">
        {title}{" "}
      </span>
      <span
        className="bg-gradient-to-r from-[#D2A8FF] to-[#7C3AED] bg-clip-text text-transparent"
        style={{
          background: "linear-gradient(90deg, #D2A8FF 25%, #7C3AED 63.46%), #7C3AED",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        {titleHighlight}
      </span>
    </Component>
  );
};

export default GradientHeading;


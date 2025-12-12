import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface MasteryFeatureCardProps {
  title: string;
  description: string;
  iconSrc?: string;
  iconAlt?: string;
  variant: "green" | "blue" | "purple";
}

const MasteryFeatureCard: React.FC<MasteryFeatureCardProps> = ({
  title,
  description,
  iconSrc,
  iconAlt = title,
  variant,
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case "green":
        return {
          background: "#F0FDF4",
          boxShadow:
            "0px 7px 14.7px rgba(0, 0, 0, 0.07), inset 0px -9px 13.9px rgba(69, 189, 42, 0.24)",
        };
      case "blue":
        return {
          background: "#E7F2FF",
          boxShadow:
            "0px 7px 14.7px rgba(0, 0, 0, 0.07), inset 0px -7px 11px rgba(42, 137, 189, 0.27)",
        };
      case "purple":
        return {
          background: "#F3E8FF",
          boxShadow:
            "0px 7px 14.7px rgba(0, 0, 0, 0.07), inset 0px -7px 11px rgba(189, 42, 142, 0.17)",
        };
    }
  };

  return (
    <li className="flex flex-col lg:flex-row items-center lg:items-start gap-6 lg:gap-8">
      {/* Circle with icon */}
      <div
        className={cn(
          "w-[60px] h-[60px] rounded-full flex items-center justify-center flex-shrink-0"
        )}
        style={{
          ...getVariantStyles(),
          borderRadius: "17774.9px",
        }}
      >
        {iconSrc && (
          <Image
            src={iconSrc}
            alt={iconAlt}
            width={30}
            height={30}
            className="object-contain"
          />
        )}
      </div>

      {/* Text content */}
      <div className="flex-1 text-center lg:text-left">
        <h4 className="font-bold text-[31.998px] leading-[50px] text-[#0F172A] mb-2">
          {title}
        </h4>
        <p className="font-normal text-[28.4427px] leading-[43px] text-black">
          {description}
        </p>
      </div>
    </li>
  );
};

export default MasteryFeatureCard;


"use client";

import React from "react";
import BundleCard from "./BundleCard";
import { cn } from "@/lib/utils";

export interface BundleConfig {
  id: string;
  title: string;
  price: string;
  oldPrice?: string;
  description: string;
  buttonLabel: string;
  buttonVariant: "primary" | "secondary";
  imageSrc: string;
  imageWidth?: number;
  imageHeight?: number;
  backgroundType?: "type1" | "type2";
}

interface BundleSelectorProps {
  bundles?: BundleConfig[];
  className?: string;
}

const defaultBundles: BundleConfig[] = [
  {
    id: "messaging-bundle",
    title: "Messaging Bundle",
    price: "$11,750",
    oldPrice: "$15,000",
    description:
      "Includes Light Speed + WhatsApp Money Machine. Two of the most powerful messaging apps combined to scale your business faster.",
    buttonLabel: "Get Messaging Bundle",
    buttonVariant: "primary",
    imageSrc: "/images/bundles/messaging-bundle.svg",
    imageWidth: 280,
    imageHeight: 230,
    backgroundType: "type1",
  },
  {
    id: "full-growth-bundle",
    title: "Full Growth Bundle",
    price: "$17,000",
    oldPrice: "$22,500",
    description:
      "Includes Go Viral + WhatsApp + Light Speed. All three messaging platforms, powered by AI, working together.",
    buttonLabel: "Join Waitlist",
    buttonVariant: "secondary",
    imageSrc: "/images/bundles/full-growth-bundle.svg",
    imageWidth: 310,
    imageHeight: 340,
    backgroundType: "type2",
  },
  {
    id: "mini-programs",
    title: "Mini Programs",
    price: "$500-$1500",
    description:
      "Want to focus on just one specific topic? Not ready yet for the full program? No problem — try our Mini Program! Fast, precise, and perfect for getting started.",
    buttonLabel: "Join Waitlist",
    buttonVariant: "secondary",
    imageSrc: "/images/bundles/miniprogram.svg",
    backgroundType: "type2",
  },
];

const BundleSelector: React.FC<BundleSelectorProps> = ({
  bundles = defaultBundles,
  className,
}) => {
  return (
    <div
      className={cn(
        "w-full flex flex-col items-center gap-6 lg:gap-8 py-4 lg:py-8",
        className
      )}
    >
      {bundles.map((bundle) => (
        <BundleCard
          key={bundle.id}
          {...bundle}
        />
      ))}
    </div>
  );
};

export default BundleSelector;


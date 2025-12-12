"use client";

import React from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";
import { cn } from "@/lib/utils";

export interface BundleCardProps {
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

const BundleCard: React.FC<BundleCardProps> = ({
  id,
  title,
  price,
  oldPrice,
  description,
  buttonLabel,
  buttonVariant,
  imageSrc,
  imageWidth,
  imageHeight,
  backgroundType = "type1",
}) => {
  const router = useRouter();
  const params = useParams();
  const locale = params.locale as string;

  const handleButtonClick = () => {
    router.push(`/${locale}/mastery/${id}`);
  };
  const calculateSavings = (): string | null => {
    if (!oldPrice) return null;
    
    const oldPriceNum = parseFloat(oldPrice.replace(/[^0-9.]/g, ""));
    const priceNum = parseFloat(price.replace(/[^0-9.]/g, ""));
    
    if (isNaN(oldPriceNum) || isNaN(priceNum) || oldPriceNum <= priceNum) {
      return null;
    }
    
    const savings = oldPriceNum - priceNum;
    return `$${savings.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  };

  const savingsAmount = calculateSavings();

  const getBackgroundStyles = () => {
    if (backgroundType === "type2") {
      return {
        background: "linear-gradient(135deg, #F8FAFC 0%, #F5F3FF 100%)",
        opacity: 0.8,
      };
    }
    // type1 (default)
    return {
      background: "rgba(241, 246, 255, 0.5)",
    };
  };

  const getBorderStyles = () => {
    if (backgroundType === "type2") {
      return "border-[1.65994px] border-[rgba(226,232,240,0.6)]";
    }
    return "border-[1.65994px] border-[#F1F5F9]";
  };

  const getShadowStyles = () => {
    if (backgroundType === "type2") {
      return "shadow-[0px_19.9192px_59.7577px_rgba(139,92,246,0.08),inset_0px_-39px_64.9px_rgba(118,83,183,0.19)]";
    }
    return "shadow-[0px_20px_50px_rgba(63,81,181,0.08),inset_0px_-39px_64.9px_rgba(83,135,183,0.19),0px_16.5994px_24.899px_-4.97981px_rgba(0,0,0,0.1),0px_6.63974px_9.95961px_-6.63974px_rgba(0,0,0,0.1)]";
  };

  const getBorderRadius = () => {
    return "rounded-[66.3974px]";
  };

  return (
    <article
      className={cn(
        "w-full max-w-[1070px] mx-auto transition-all duration-300",
        getBorderStyles(),
        backgroundType === "type1" && "backdrop-blur-[10px]",
        getBorderRadius(),
        "h-auto lg:h-[690px]",
        "flex flex-col lg:flex-row overflow-visible relative",
        getShadowStyles()
      )}
      style={getBackgroundStyles()}
    >
      {/* SAVE Badge */}
      {savingsAmount && (
        <div
          className={cn(
            "absolute top-0 right-0 z-10",
            "w-[210px] h-[70px]",
            "flex items-center justify-center",
            "font-bold text-white",
            "text-[20px] leading-[27px]",
            "rounded-[0px_59.7577px_0px_69.7173px]",
            "shadow-[0px_16.5994px_24.899px_-4.97981px_rgba(0,0,0,0.1),0px_6.63974px_9.95961px_-6.63974px_rgba(0,0,0,0.1)]"
          )}
          style={{
            background: "radial-gradient(71.72% 201.18% at -0.19% 0.51%, #EBE0FF 0%, #B990FF 100%)",
          }}
        >
          SAVE {savingsAmount}
        </div>
      )}

      <div className="w-full lg:w-auto lg:h-full lg:shrink-0 h-[180px] lg:h-[690px] rounded-tl-none lg:rounded-tr-none lg:rounded-bl-none lg:rounded-br-none rounded-tr-[59.7577px] rounded-bl-none rounded-br-none flex items-center justify-center relative overflow-hidden">
        {imageWidth && imageHeight ? (
          <Image
            src={imageSrc}
            alt={title}
            width={imageWidth}
            height={imageHeight}
            className="object-contain"
          />
        ) : (
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
        )}
      </div>

      {/* Second div: All text + button */}
      <div className="flex-1 flex flex-col px-6 py-6 lg:px-10 lg:py-8 overflow-hidden">
        {/* Title */}
        <h2 className="font-bold text-[26px] leading-[34px] lg:text-[49.7981px] lg:leading-[60px] text-[#0F172A] mb-4 lg:mb-6">
          {title}
        </h2>

        <div className="flex items-baseline gap-3 lg:gap-4 mb-4 lg:mb-6">
          <strong
            className={cn(
              "font-bold text-[31px] leading-[37px] lg:text-[60px] lg:leading-[66px]",
              "bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#7C3AED]",
              "bg-clip-text text-transparent",
              "[-webkit-background-clip:text] [-webkit-text-fill-color:transparent]"
            )}
          >
            {price}
          </strong>
          {oldPrice && (
            <span className="font-[510] text-[15px] leading-[26px] lg:text-[29.8788px] lg:leading-[46px] text-[#000000] line-through">
              {oldPrice}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="font-normal text-[14px] leading-[24px] lg:text-[26.559px] lg:leading-[43px] text-[#000000] mb-6 lg:mb-8 flex-1">
          {description}
        </p>

        {/* Button */}
        {buttonVariant === "primary" ? (
          <button
            onClick={handleButtonClick}
            className={cn(
              "font-bold text-white transition-all duration-300 hover:opacity-90 active:scale-[0.98]",
              "w-full lg:w-[370px]",
              "h-[60px] lg:h-[110px]",
              "bg-[#BE98FF]",
              "rounded-[199.631px] lg:rounded-[355.226px]",
              "text-[14.9257px] leading-[22px] lg:text-[26.559px] lg:leading-[40px]",
              "drop-shadow-[0px_12.1271px_12.1271px_rgba(243,224,255,0.17)] drop-shadow-[-5.59714px_43.8443px_17.7243px_rgba(135,82,142,0.02)] drop-shadow-[-2.79857px_24.2543px_14.9257px_rgba(135,82,142,0.05)] drop-shadow-[-0.932857px_11.1943px_11.1943px_rgba(135,82,142,0.09)] drop-shadow-[0px_2.79857px_6.53px_rgba(135,82,142,0.1)]",
              "shadow-[inset_0px_27.9857px_11.1943px_rgba(173,173,173,0.01),inset_0px_15.8586px_9.32857px_rgba(173,173,173,0.05),inset_0px_6.53px_6.53px_rgba(173,173,173,0.09),inset_0px_1.86571px_3.73143px_rgba(173,173,173,0.1)]",
              "lg:shadow-[inset_-16.5994px_-152.714px_43.1583px_rgba(255,255,255,0.01),inset_-9.95961px_-97.9362px_39.8384px_rgba(255,255,255,0.08),inset_-6.63974px_-54.7779px_33.1987px_rgba(255,255,255,0.27),inset_-3.31987px_-24.899px_24.899px_rgba(255,255,255,0.46),inset_0px_-6.63974px_13.2795px_rgba(255,255,255,0.54)]"
            )}
          >
            {buttonLabel}
          </button>
        ) : (
          <button
            onClick={handleButtonClick}
            className={cn(
              "font-bold transition-all duration-300 hover:opacity-90 active:scale-[0.98]",
              "w-full lg:w-auto lg:px-12",
              "h-[50px] lg:h-auto lg:py-6",
              "bg-[#E2E8F0] lg:bg-[#FFFFFF]",
              "border-[0.884181px] lg:border-[1.65994px] border-[rgba(203,213,225,0.5)]",
              "rounded-[37.1356px] lg:rounded-[69.7173px]",
              "text-[#000000]",
              "text-[14.1469px] leading-[21px] lg:text-[26.559px] lg:leading-[40px]",
              // Mobile shadow
              "shadow-[0px_8px_8px_rgba(89,50,0,0.1)]",
              // Desktop shadow with multiple inset shadows
              "lg:shadow-[0px_17.695px_17.695px_rgba(89,50,0,0.17),inset_0px_-85px_24px_rgba(176,176,176,0.01),inset_0px_-55px_22px_rgba(176,176,176,0.06),inset_0px_-31px_18px_rgba(176,176,176,0.2),inset_0px_-14px_14px_rgba(176,176,176,0.34),inset_0px_-3px_8px_rgba(176,176,176,0.39)]"
            )}
          >
            {buttonLabel}
          </button>
        )}
      </div>
    </article>
  );
};

export default BundleCard;

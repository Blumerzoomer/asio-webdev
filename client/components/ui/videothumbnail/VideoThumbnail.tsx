"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface VideoThumbnailProps {
  className?: string;
  href?: string;
  ariaLabel?: string;
  onOpen?: () => void;
}

const VideoThumbnail: React.FC<VideoThumbnailProps> = ({ className, href, ariaLabel, onOpen }) => {
  const handleActivate = () => {
    if (onOpen) {
      onOpen();
      return;
    }
    if (href) window.open(href, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className={cn(
        "flex w-full max-w-[500px] h-[600px] md:h-[700px] lg:h-[840px] bg-[#D9D9D9] rounded-lg items-center justify-center relative overflow-hidden",
        "scale-90 sm:scale-95 md:scale-100",
        href || onOpen ? "cursor-pointer outline-none" : "",
        className
      )}
      role={href || onOpen ? "link" : undefined}
      tabIndex={href || onOpen ? 0 : -1}
      aria-label={ariaLabel ?? (href || onOpen ? "Open video" : undefined)}
      onClick={handleActivate}
      onKeyDown={(e) => {
        if ((href || onOpen) && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleActivate();
        }
      }}
    >
      <div className="w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] lg:w-[210px] lg:h-[210px] bg-[#B5B5B5] rounded-full flex items-center justify-center">
        <Image
          src="/images/unused/playicon.svg"
          alt="Play video"
          width={95}
          height={109}
          className="object-contain w-[60px] h-[70px] sm:w-[75px] sm:h-[85px] lg:w-[95px] lg:h-[109px]"
        />
      </div>
    </div>
  );
};

export default VideoThumbnail;


"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function BrandsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      {
        threshold: 0,
        rootMargin: "0px",
      }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <div 
      ref={sectionRef} 
      className="w-full flex justify-center items-center my-0 mx-auto overflow-hidden"
    >
      <div
        className={`flex justify-center
          transition-all duration-1000 ease-in-out
          ${isVisible 
            ? "opacity-100 translate-y-0 scale-100" 
            : "opacity-0 translate-y-32 scale-95"
          }
        `}
      >
        <Image
          src="/images/icons/brands.svg"
          alt="Brands"
          width={800}
          height={660}
          className="w-[800px] h-[660px] object-contain md:w-[90%] md:max-w-[800px] md:h-auto md:aspect-[800/660] sm:w-[95%] xs:w-full"
        />
      </div>
    </div>
  );
}

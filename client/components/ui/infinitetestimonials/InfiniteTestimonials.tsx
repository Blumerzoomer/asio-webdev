"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { TestimonialCard } from "@/components/ui/testimonialcard";
import styles from "./InfiniteTestimonials.module.css";
import "swiper/css";

interface Testimonial {
  iconLetter: string;
  name: string;
  period: string;
  highlight: string;
}

const testimonials: Testimonial[] = [
  { iconLetter: "R", name: "Raul sold", period: "in the past 46 hours", highlight: "13 products" },
  { iconLetter: "M", name: "Maria closed", period: "in her first 30 days", highlight: "21 sales" },
  { iconLetter: "A", name: "Andres made", period: "in just one week", highlight: "73k" },
  { iconLetter: "C", name: "Carlos made", period: "last week promoting Asio Ma", highlight: "$18,400" },
  { iconLetter: "S", name: "Sarah earned", period: "in her first month", highlight: "$12,500" },
];

// Duplicate testimonials for seamless infinite loop
const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

export const InfiniteTestimonials: React.FC = () => {
  const [swiperInstance, setSwiperInstance] = React.useState<SwiperType | null>(null);

  const handleMouseEnter = () => {
    if (swiperInstance) {
      swiperInstance.autoplay?.stop();
    }
  };

  const handleMouseLeave = () => {
    if (swiperInstance) {
      swiperInstance.autoplay?.start();
    }
  };

  return (
    <div
      className={styles.container}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Swiper
        modules={[Autoplay, FreeMode]}
        freeMode={true}
        loop={true}
        slidesPerView="auto"
        spaceBetween={45}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
          reverseDirection: true,
        }}
        speed={3000}
        onSwiper={setSwiperInstance}
        className={styles.swiper}
        allowTouchMove={true}
        resistance={true}
        resistanceRatio={0}
      >
        {duplicatedTestimonials.map((testimonial, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <TestimonialCard
              iconLetter={testimonial.iconLetter}
              name={testimonial.name}
              period={testimonial.period}
              highlight={testimonial.highlight}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};


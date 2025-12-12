'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import Image from 'next/image';
import TestimonialCard from '@/components/ui/testimonial-card/TestimonialCard';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';

interface Testimonial {
  name: string;
  date: string;
  rating: number;
  text: string;
  avatar: string;
  logo: string;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export default function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative w-full flex items-center gap-2 sm:gap-3 md:gap-4 overflow-hidden">
      <button
        onClick={() => swiperRef.current?.slidePrev()}
        className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 md:w-[28px] md:h-[28px] cursor-pointer hover:opacity-80 transition-opacity z-10"
        aria-label="Previous testimonial"
      >
        <Image 
          src="/images/icons/arrow-left.svg" 
          alt="Previous" 
          width={28} 
          height={28}
          className="w-full h-full"
        />
      </button>

      <div className="flex-1 flex items-center justify-center min-w-0">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="w-full"
          style={{ minHeight: '200px', height: 'auto', width: '100%' }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="flex items-center justify-center">
              <TestimonialCard {...testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <button
        onClick={() => swiperRef.current?.slideNext()}
        className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 md:w-[28px] md:h-[28px] cursor-pointer hover:opacity-80 transition-opacity z-10"
        aria-label="Next testimonial"
      >
        <Image 
          src="/images/icons/arrow-right.svg" 
          alt="Next" 
          width={28} 
          height={28}
          className="w-full h-full"
        />
      </button>
    </div>
  );
}


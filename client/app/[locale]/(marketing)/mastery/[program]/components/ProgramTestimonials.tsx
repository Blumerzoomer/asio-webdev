import TestimonialSlider from "@/components/ui/testimonial-slider/TestimonialSlider";

interface ProgramTestimonialsProps {
  testimonials: Array<{
    name: string;
    date: string;
    rating: number;
    text: string;
    avatar: string;
    logo: string;
  }>;
}

export default function ProgramTestimonials({ testimonials }: ProgramTestimonialsProps) {
  return (
    <section 
      className="w-full max-w-[910px] min-h-[280px] sm:min-h-[300px] md:h-[320px] flex items-center justify-center rounded-[30px] sm:rounded-[45px] md:rounded-[60px] px-2 sm:px-3 md:px-4 py-4 sm:py-6 md:py-0 mt-[100px]"
      style={{
        background: 'radial-gradient(120% 120% at 50% 0%, rgba(58, 0, 97, 1) 0%, rgba(82, 0, 156, 1) 35%, rgba(135, 48, 255, 1) 70%, rgba(190, 82, 255, 1) 100%)'
      }}
    >
      <TestimonialSlider testimonials={testimonials} />
    </section>
  );
}


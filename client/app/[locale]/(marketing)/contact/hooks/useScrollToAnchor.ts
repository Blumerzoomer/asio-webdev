import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function useScrollToAnchor() {
  const searchParams = useSearchParams();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          const elementRect = element.getBoundingClientRect();
          const elementTop = elementRect.top + window.pageYOffset;
          const windowHeight = window.innerHeight;
          const elementHeight = elementRect.height;
          const scrollPosition = elementTop - windowHeight / 2 + elementHeight / 2;

          window.scrollTo({
            top: Math.max(0, scrollPosition),
            behavior: "smooth",
          });
        }, 100);
      }
    }
  }, [searchParams]);
}

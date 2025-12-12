import { useState, useEffect, useRef, RefObject } from "react";

interface UseSlideInAnimationOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useSlideInAnimation<T extends HTMLElement = HTMLElement>(
  options: UseSlideInAnimationOptions = {}
): [RefObject<T | null>, boolean] {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<T | null>(null);

  const { threshold = 0.1, rootMargin = "0px" } = options;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [threshold, rootMargin]);

  return [elementRef, isVisible];
}

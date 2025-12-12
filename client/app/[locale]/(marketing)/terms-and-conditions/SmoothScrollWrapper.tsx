"use client";

import { useEffect } from "react";

export default function SmoothScrollWrapper({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const htmlElement = document.documentElement;
    const originalScrollBehavior = htmlElement.style.scrollBehavior;
    
    htmlElement.style.scrollBehavior = "smooth";
    
    return () => {
      htmlElement.style.scrollBehavior = originalScrollBehavior || "";
    };
  }, []);

  return <>{children}</>;
}


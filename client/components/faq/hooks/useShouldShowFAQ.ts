import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const PAGES_WITHOUT_FAQ = [
  "/guides",
  "/partners",
  "/affiliate",
  "/webinars",
  "/support",
  "/contact",
  "/blog",
  "/privacy",
  "/terms-and-conditions",
  "/checkout",
];

export function useShouldShowFAQ() {
  const pathname = usePathname();
  const [shouldShowFAQ, setShouldShowFAQ] = useState(true);

  useEffect(() => {
    const checkPath = () => {
      const currentPath = pathname || window.location.pathname || "";
      const shouldHide = PAGES_WITHOUT_FAQ.some((page) => currentPath.includes(page));
      setShouldShowFAQ(!shouldHide);
    };

    checkPath();

    window.addEventListener("popstate", checkPath);
    window.addEventListener("hashchange", checkPath);

    return () => {
      window.removeEventListener("popstate", checkPath);
      window.removeEventListener("hashchange", checkPath);
    };
  }, [pathname]);

  return shouldShowFAQ;
}


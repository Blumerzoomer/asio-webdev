"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import styles from "./styles/Header.module.css";
import Logo from "./components/Logo";
import NavigationLinks from "./components/NavigationLinks";
import ActionButtons from "./components/ActionButtons";
import MobileHeaderBar from "./components/MobileHeaderBar";
import MobileMenuOverlay from "./components/MobileMenuOverlay";
import MobileMenuContent from "./components/MobileMenuContent";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const pathname = usePathname();
  const isBank = pathname?.includes("/bank");

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      setIsClosing(false);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const closeMenu = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsMobileMenuOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <header className={isBank ? styles.bankHeader : styles.header}>
      <nav
        className="max-w-[1210px] mx-auto px-2.5"
        aria-label="Main navigation"
      >
        <div className="hidden md:flex items-center justify-between h-[60px]">
          <Logo />
          <NavigationLinks isBank={isBank} />
          <ActionButtons isBank={isBank} />
        </div>

        <MobileHeaderBar
          isMenuOpen={isMobileMenuOpen}
          onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
      </nav>

      {(isMobileMenuOpen || isClosing) && (
        <>
          <MobileMenuOverlay
            isClosing={isClosing}
            onClose={closeMenu}
          />
          <MobileMenuContent
            isClosing={isClosing}
            onClose={closeMenu}
          />
        </>
      )}
    </header>
  );
}

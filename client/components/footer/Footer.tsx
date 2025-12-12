"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { footerSections, socialLinks } from "@/constants/footer";
import styles from "./styles/Footer.module.css";

export default function Footer() {
  const pathname = usePathname();
  const isBank = pathname?.includes("/bank");

  return (
    <footer className={`w-full shrink-0 ${isBank ? styles.bankFooter : styles.footer} ${!isBank ? "bg-white" : ""}`}>
      {!isBank && <div className={styles.footerBottom}></div>}

      <div className="max-w-[1210px] mx-auto px-2.5 pt-8 md:pt-12">
        <div className="mb-[47px] md:mb-8 flex justify-center md:justify-start">
          <Image
            src="/images/logos/asio-footer.svg"
            alt="ASIO Logo"
            width={85}
            height={28}
            className={isBank ? styles.whiteFilter : ""}
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className={isBank ? styles.bankHeader : "mb-4 font-medium text-[18px] leading-6 text-black"}>{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => {
                  const linkLabel = typeof link === "string" ? link : link.label;
                  const linkHref = typeof link === "string" ? undefined : link.href;
                  const linkKey = typeof link === "string" ? `${section.title}-${link}-${linkIndex}` : `${section.title}-${link.label}-${linkIndex}`;

                  if (linkHref) {
                    return (
                      <li key={linkKey}>
                        <a
                          href={linkHref}
                          className={isBank ? styles.bankLink : "hover:text-gray-600 transition-colors font-light text-base leading-6 text-black"}
                        >
                          {linkLabel}
                        </a>
                      </li>
                    );
                  }

                  return (
                    <li key={linkKey}>
                      <span className={isBank ? styles.bankLink : "cursor-default hover:text-gray-600 transition-colors font-light text-base leading-6 text-black"}>{linkLabel}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div
          className={`flex justify-between pt-5 pb-5 md:flex-row md:items-center md:pt-8 md:pb-8 
            ${isBank ? styles.bankBottomSection : styles.bottomSection}`}
        >
          <p className={isBank ? styles.bankCopyright : "font-normal text-sm leading-[17px] text-black"}>© 2025 ASIO. All rights reserved.</p>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <span
                key={social.name}
                className="cursor-default hover:opacity-70 transition-opacity"
                aria-label={social.name}
              >
                <Image
                  src={social.icon}
                  alt={social.name}
                  width={17}
                  height={17}
                  className={isBank ? styles.whiteFilter : ""}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

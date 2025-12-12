"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import FAQItem from "./components/FAQItem";
import { FAQ_CONTENT } from "@/constants/faq-content";
import styles from "./styles/FAQ.module.css";

interface FAQProps {
  items?: ReadonlyArray<{ readonly question: string; readonly answer: string }> | Array<{ question: string; answer: string }>;
}

export default function FAQ({ items = FAQ_CONTENT.HOMEPAGE }: FAQProps) {
  const pathname = usePathname();
  const [isBank, setIsBank] = useState(false);

  useEffect(() => {
    setIsBank(pathname?.includes("/bank") ?? false);
  }, [pathname]);

  return (
    <div className={styles.faqWrapper}>
      <h2 className={isBank ? styles.bankTitle : styles.faqTitle}>FAQ</h2>

      <section
        className={isBank ? styles.bankSection : styles.faqSection}
        style={
          isBank
            ? {
                backgroundImage: "url('/images/icons/bank-background.png')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
              }
            : undefined
        }
      >
        <div className={styles.faqContainer}>
          {items.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              defaultOpen={index === 0}
              isBank={isBank}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

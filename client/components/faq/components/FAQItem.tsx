"use client";

import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import styles from "../styles/FAQItem.module.css";

interface FAQItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
  isBank?: boolean;
}

export default function FAQItem({ question, answer, defaultOpen = false, isBank = false }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(defaultOpen);
  }, [defaultOpen]);

  return (
    <div className={isBank ? styles.bankFaqItem : styles.faqItem}>
      <button
        className={styles.questionButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className={isBank ? styles.bankQuestion : styles.question}>{question}</span>

        {isOpen ? <X className={isBank ? styles.bankIcon : styles.icon} /> : <Plus className={isBank ? styles.bankIcon : styles.icon} />}
      </button>

      {isOpen && <div className={isBank ? styles.bankAnswer : styles.answer}>{answer}</div>}
    </div>
  );
}

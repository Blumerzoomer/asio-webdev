"use client";

import { BlogTabsProps } from "../types/types";
import styles from "../styles/BlogTabs.module.css";

export default function BlogTabs({ tabs, activeTab, onTabChange }: BlogTabsProps) {
  return (
    <div className={styles.tabsContainer}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : styles.tabInactive}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}


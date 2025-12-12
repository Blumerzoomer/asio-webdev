import { useState, useMemo } from "react";
import { BlogPostCardProps } from "../types/types";

interface UseBlogFilterProps {
  posts?: BlogPostCardProps[];
  tabs?: Array<{
    id: string;
    label: string;
    filter?: string;
  }>;
  defaultTab?: string;
}

export function useBlogFilter({ posts = [], tabs = [], defaultTab = "all" }: UseBlogFilterProps) {
  const [activeTab, setActiveTab] = useState<string>(defaultTab);

  const filteredPosts = useMemo(() => {
    if (!posts.length) return [];
    
    if (activeTab === "all") {
      return posts;
    }

    const activeTabData = tabs.find(tab => tab.id === activeTab);
    if (!activeTabData?.filter) return posts;

    return posts.filter(post => 
      post.category.toLowerCase().includes(activeTabData.filter!.toLowerCase())
    );
  }, [posts, tabs, activeTab]);

  return {
    activeTab,
    setActiveTab,
    filteredPosts,
  };
}


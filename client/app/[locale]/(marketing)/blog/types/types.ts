export interface BlogPost {
  date: string;
  category: string;
  title: string;
  description: string;
  buttonText: string;
}

export type BlogPostCardVariant = "blue1" | "green" | "purple" | "gray" | "orange" | "blue2";

export interface BlogPostCardProps {
  category: string;
  date: string;
  title: string;
  description: string;
  linkText: string;
  icon?: string;
  iconWidth?: number;
  iconHeight?: number;
  href?: string;
  variant?: BlogPostCardVariant;
}

export interface BlogPageContentProps {
  translations?: {
    hero: {
      title: string;
      titleHighlight: string;
      subtitle: string;
    };
    searchBar: {
      placeholder: string;
    };
    posts?: BlogPost[];
    tabs?: Array<{
      id: string;
      label: string;
      filter?: string;
    }>;
    postCards?: Array<{
      category: string;
      date: string;
      title: string;
      description: string;
      linkText: string;
      icon?: string;
      iconWidth?: number;
      iconHeight?: number;
      href?: string;
      variant?: BlogPostCardVariant | string;
    }>;
    newsletter: {
      title: string;
      subtitle: string;
      inputPlaceholder: string;
      buttonText: string;
    };
  };
}

export interface SearchBarProps {
  placeholder?: string;
}

export interface BlogTab {
  id: string;
  label: string;
  filter?: string;
}

export interface BlogTabsProps {
  tabs: BlogTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}


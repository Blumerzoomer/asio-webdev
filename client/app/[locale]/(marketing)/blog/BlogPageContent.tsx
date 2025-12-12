"use client";

import BlogHero from "./components/BlogHero";
import BlogPostCard from "./components/BlogPostCard";
import BlogTabs from "./components/BlogTabs";
import FeaturedArticle from "./components/FeaturedArticle";
import NewsletterSection from "./components/NewsletterSection";
import { BlogPageContentProps, BlogPostCardVariant } from "./types/types";
import { useBlogFilter } from "./hooks/useBlogFilter";

export default function BlogPageContent({ translations }: BlogPageContentProps) {
  const { activeTab, setActiveTab, filteredPosts } = useBlogFilter({
    posts: (translations?.postCards || []) as Array<{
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
    }>,
    tabs: translations?.tabs || [],
    defaultTab: "all",
  });

  if (!translations) {
    return null;
  }

  const featuredPost = translations.posts?.[0];

  return (
    <>
      <BlogHero
        title={translations.hero.title}
        titleHighlight={translations.hero.titleHighlight}
        subtitle={translations.hero.subtitle}
        searchPlaceholder={translations.searchBar.placeholder}
      />

      {translations.tabs && translations.tabs.length > 0 && (
        <section className="mt-12 md:mt-16 lg:mt-20 flex justify-center px-4">
          <BlogTabs
            tabs={translations.tabs}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />
        </section>
      )}

      {featuredPost && (
        <section className="mt-12 md:mt-16 lg:mt-20 flex justify-center px-4">
          <FeaturedArticle
            date={featuredPost.date}
            category={featuredPost.category}
            title={featuredPost.title}
            description={featuredPost.description}
            buttonText={featuredPost.buttonText}
          />
        </section>
      )}

      {filteredPosts.length > 0 && (
        <section className="mt-12 md:mt-16 lg:mt-20 flex justify-center px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
            {filteredPosts.map((post, index) => (
              <BlogPostCard
                key={`${post.href || post.title}-${index}`}
                category={post.category}
                date={post.date}
                title={post.title}
                description={post.description}
                linkText={post.linkText}
                icon={post.icon}
                iconWidth={post.iconWidth}
                iconHeight={post.iconHeight}
                href={post.href}
                variant={post.variant as BlogPostCardVariant | undefined}
              />
            ))}
          </div>
        </section>
      )}

      <NewsletterSection
        title={translations.newsletter.title}
        subtitle={translations.newsletter.subtitle}
        inputPlaceholder={translations.newsletter.inputPlaceholder}
        buttonText={translations.newsletter.buttonText}
      />
    </>
  );
}


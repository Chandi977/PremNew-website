import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  BLOG_ARTICLES,
  getBlogArticleBySlug,
  getRelatedBlogArticles,
} from "@/app/_shared/blog-articles";
import { siteConfig } from "@/app/_shared/site";
import BlogArticleTemplate from "@/components/blogs/BlogArticleTemplate";
import SeoPageScripts from "@/components/common/SeoPageScripts";

interface BlogSlugParams {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogSlugParams): Promise<Metadata> {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    return { title: "Blogs & Insights | Prem Industries India Limited" };
  }

  const title = `${article.title} | Prem Industries India Limited`;

  return {
    title,
    description: article.excerpt,
    alternates: {
      canonical: `${siteConfig.url}/blogs/${article.slug}`,
    },
    openGraph: {
      title,
      description: article.excerpt,
      url: `${siteConfig.url}/blogs/${article.slug}`,
      siteName: siteConfig.name,
      type: "article",
      images: [{ url: article.image, alt: article.alt }],
    },
  };
}

export default async function BlogArticleRoute({ params }: BlogSlugParams) {
  const { slug } = await params;
  const article = getBlogArticleBySlug(slug);
  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedBlogArticles(article.slug, 3);
  const title = `${article.title} | Prem Industries India Limited`;

  return (
    <>
      <SeoPageScripts
        route={`/blogs/${article.slug}`}
        title={title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Media Centre", href: "/blogs" },
          { label: article.breadcrumbTitle, href: `/blogs/${article.slug}` },
        ]}
        image={article.image}
      />
      <BlogArticleTemplate
        article={article}
        relatedArticles={relatedArticles}
      />
    </>
  );
}

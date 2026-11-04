import React from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, breadcrumbSchema } from "@/lib/seo";
import { BlogList } from "./components/BlogList";
import { posts } from "./postsData";

export const metadata: Metadata = {
  title: "Blog — PHP, WordPress & WooCommerce Articles",
  description:
    "Practical articles on PHP, Laravel, WordPress and WooCommerce by senior developer Ruslan Kolibabchuk: PHP 8 upgrades, plugin development, store performance and hiring remote PHP developers.",
  keywords: [
    "PHP blog",
    "WordPress development blog",
    "WooCommerce performance",
    "PHP 8 upgrade guide",
    "Laravel vs WordPress",
    "hire PHP developer Ukraine",
  ],
  openGraph: {
    title: "Blog — PHP, WordPress & WooCommerce Articles",
    description: "Practical notes from fifteen years of PHP, Laravel, WordPress and WooCommerce work.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — PHP, WordPress & WooCommerce Articles",
    description: "Practical notes from fifteen years of PHP, Laravel, WordPress and WooCommerce work.",
  },
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": `${SITE_URL}/blog/rss.xml`,
    },
  },
};

const schema = graph([
  {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: `${PERSON.name} — PHP & WordPress Blog`,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#person` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${post.slug}#article`,
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      author: { "@id": `${SITE_URL}/#person` },
    })),
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ]),
]);

const BlogPage = () => (
  <>
    <JsonLd data={schema} />
    <BlogList />
  </>
);

export default BlogPage;

import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, graph, breadcrumbSchema } from "@/lib/seo";
import { stripMarkup } from "@/app/services/components/RichText";
import { PostDetail } from "../components/PostDetail";
import { posts, getPost, readingMinutes } from "../postsData";

type Params = { slug: string };

type Props = {
  params: Promise<Params>;
};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {};
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: { absolute: post.metaTitle },
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: "Ruslan Kolibabchuk", url: SITE_URL }],
    openGraph: {
      title: post.metaTitle,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified,
      authors: ["Ruslan Kolibabchuk"],
      section: post.category,
      tags: post.keywords,
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.description,
    },
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

const PostPage = async ({ params }: Props) => {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blog/${post.slug}`;

  const nodes: object[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      image: `${url}/opengraph-image`,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      inLanguage: "en",
      articleSection: post.category,
      keywords: post.keywords.join(", "),
      timeRequired: `PT${readingMinutes(post)}M`,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#person` },
      isPartOf: { "@id": `${SITE_URL}/blog#blog` },
    },
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  ];

  if (post.faq.length > 0) {
    nodes.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: post.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: stripMarkup(item.answer) },
      })),
    });
  }

  return (
    <>
      <JsonLd data={graph(nodes)} />
      <PostDetail post={post} />
    </>
  );
};

export default PostPage;

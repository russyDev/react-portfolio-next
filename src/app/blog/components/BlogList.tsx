import React, { FC } from "react";
import Link from "next/link";
import { SitePage, SiteFooter } from "@/components/site";
import { posts, formatDate, readingMinutes } from "../postsData";
import "./blog.css";

export const BlogList: FC = () => (
  <SitePage>
    <section className="blog-header">
      <div className="site-eyebrow">{"// blog"}</div>
      <h1 className="site-page-title">
        Notes on PHP, WordPress and <span className="site-title-accent-italic">shipping</span> web projects.
      </h1>
      <p className="site-lead blog-lead">
        Practical articles from fifteen years of PHP, Laravel, WordPress and WooCommerce work: upgrades, performance,
        architecture decisions and hiring remote developers.
      </p>
    </section>

    <section className="blog-grid">
      {posts.map((post) => (
        <Link key={post.slug} href={`/blog/${post.slug}`} className="blog-card">
          <span className="blog-card-category">{post.category}</span>
          <h2 className="blog-card-title">{post.title}</h2>
          <p className="blog-card-excerpt">{post.excerpt}</p>
          <span className="blog-card-meta">
            {formatDate(post.dateModified)} · {readingMinutes(post)} min read
          </span>
        </Link>
      ))}
    </section>

    <SiteFooter note="Have a PHP or WordPress project?" />
  </SitePage>
);

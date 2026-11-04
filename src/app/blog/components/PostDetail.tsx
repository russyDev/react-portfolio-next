import React, { FC } from "react";
import Link from "next/link";
import { SitePage, SiteFooter } from "@/components/site";
import { RichText } from "@/app/services/components/RichText";
import { getService, Service } from "@/app/services/servicesData";
import { Post, PostBlock, posts, formatDate, readingMinutes } from "../postsData";
import "@/app/services/components/services.css";
import "@/app/services/components/serviceDetail.css";
import "./blog.css";

const Block: FC<{ block: PostBlock }> = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      );
    case "code":
      return (
        <pre className="blog-code" data-lang={block.lang}>
          <code>{block.code}</code>
        </pre>
      );
    case "note":
      return (
        <aside className="blog-note">
          <RichText text={block.text} />
        </aside>
      );
    default:
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
  }
};

type Props = {
  post: Post;
};

export const PostDetail: FC<Props> = ({ post }) => {
  const services = post.relatedServices
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));

  const morePosts = posts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <SitePage>
      <div className="service-detail-body">
        <article className="service-detail-main">
          <header className="service-detail-header">
            <nav className="service-detail-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/blog">Blog</Link>
              <span>/</span>
              <span>{post.category}</span>
            </nav>
            <h1 className="blog-post-title">{post.title}</h1>
            <div className="blog-meta">
              <span>By Ruslan Kolibabchuk</span>
              <span>·</span>
              <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
              <span>·</span>
              <span>{readingMinutes(post)} min read</span>
            </div>
          </header>

          <div className="blog-content">
            {post.blocks.map((block, index) => (
              <Block key={index} block={block} />
            ))}
          </div>

          {post.faq.length > 0 && (
            <section className="service-detail-faq">
              <h2 className="site-section-title">Frequently asked questions</h2>
              <div className="service-detail-faq-list">
                {post.faq.map((item) => (
                  <details key={item.question} className="service-detail-faq-item">
                    <summary>{item.question}</summary>
                    <p>
                      <RichText text={item.answer} />
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="service-detail-aside">
          <h2>{post.cta}</h2>
          <p className="blog-aside-text">
            I&apos;m Ruslan, a senior PHP and WordPress developer from Ukraine working with US and EU teams.
          </p>
          <Link href="/hire-php-developer" className="site-link-accent">
            How hiring me works →
          </Link>
          <Link href="/contact" className="site-link-accent">
            Discuss your project →
          </Link>
          {services.length > 0 && (
            <>
              <h2 className="blog-aside-subtitle">Related services</h2>
              <ul className="service-detail-list">
                {services.map((service) => (
                  <li key={service.slug}>
                    <span className="service-detail-check">→</span>
                    <Link href={`/services/${service.slug}`} className="blog-aside-link">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      {morePosts.length > 0 && (
        <section className="service-detail-related">
          <h2 className="site-section-title">More articles</h2>
          <div className="service-detail-related-grid">
            {morePosts.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="service-detail-related-card">
                <span className="blog-card-category">{item.category}</span>
                <span className="service-detail-related-title">{item.title}</span>
                <span className="service-detail-related-desc">{item.excerpt}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SiteFooter note={post.cta} />
    </SitePage>
  );
};

import React, { FC } from "react";
import Link from "next/link";
import { SitePage } from "@/components/site";
import { formatDate, getPost, posts, readingMinutes } from "../postsData";
import { PostFilter } from "./PostFilter";

export const BlogList: FC = () => {
  const featured = getPost("why-is-my-woocommerce-store-slow") ?? posts[0];

  return (
    <SitePage>
      <section className="w hero">
        <p className="eyebrow rise r1">Writing</p>
        <h1 className="d1 rise r2">Notes from the codebase.</h1>
        <p className="lead rise r3 mw-700">
          Practical write-ups on PHP, WordPress, performance, headless and shipping with AI agents. Only what worked.
        </p>
      </section>

      <section className="w" style={{ paddingTop: 56, paddingBottom: 40 }}>
        <div className="zoom">
          <Link href={`/blog/${featured.slug}`} className="tile featured">
            <div className="mono featured-code" aria-hidden="true">
              <div>
                <b>SELECT</b> option_name, LENGTH(option_value)
              </div>
              <div>
                <b>FROM</b> wp_options
              </div>
              <div>
                <b>WHERE</b> autoload = &apos;yes&apos;
              </div>
              <div>
                <b>ORDER BY</b> 2 <b>DESC LIMIT</b> 20; <span className="cur" style={{ color: "#F5F5F7" }} />
              </div>
            </div>
            <div className="featured-text">
              <span className="lab">Featured · {featured.category}</span>
              <h2 className="d3">{featured.title}</h2>
              <p className="copy">{featured.excerpt}</p>
              <span className="meta">
                {formatDate(featured.dateModified)} · {readingMinutes(featured)} min read
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="w stack" style={{ paddingTop: 56, paddingBottom: 130, gap: 28 }}>
        <PostFilter items={posts.map(({ slug, title, category }) => ({ slug, title, category }))} />
      </section>

      <section className="band-mist">
        <div className="w pad intro reveal">
          <h2 className="d2">Get new articles by RSS.</h2>
          <p className="lead">One entry when something is published. Nothing else.</p>
          <a href="/blog/rss.xml" className="pill pill-d">
            Subscribe
          </a>
        </div>
      </section>
    </SitePage>
  );
};

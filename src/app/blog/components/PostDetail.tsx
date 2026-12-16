import React, { FC } from "react";
import Link from "next/link";
import { Arrow, SitePage } from "@/components/site";
import { Faq } from "@/components/site/Faq";
import { RichText } from "@/app/services/components/RichText";
import { Post, PostBlock, posts, formatDate, readingMinutes } from "../postsData";
import { CodeBlock } from "./CodeBlock";
import { Toc } from "./Toc";

const headingId = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const faqHeading = { id: "faq", text: "FAQ" };

const Block: FC<{ block: PostBlock }> = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2 id={headingId(block.text)}>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "code":
      return <CodeBlock lang={block.lang} code={block.code} />;
    case "note":
      return (
        <aside className="note">
          <span className="mark" aria-hidden="true">i</span>
          <p>
            <RichText text={block.text} />
          </p>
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

export const PostDetail: FC<{ post: Post }> = ({ post }) => {
  const headings = post.blocks.flatMap((block) =>
    block.type === "h2" ? [{ id: headingId(block.text), text: block.text }] : [],
  );
  const toc = post.faq.length > 0 ? [...headings, faqHeading] : headings;

  const others = posts.filter((item) => item.slug !== post.slug);
  const morePosts = [
    ...others.filter((item) => item.category === post.category),
    ...others.filter((item) => item.category !== post.category),
  ].slice(0, 2);

  return (
    <SitePage>
      <div className="progress" aria-hidden="true" />
      <header className="wn hero hero-center">
        <p className="eyebrow rise r1">
          <Link href="/blog">Writing</Link> › {post.category}
        </p>
        <h1 className="post-title rise r2">{post.title}</h1>
        <p className="lead rise r3">{post.excerpt}</p>
        <div className="post-author rise r4">
          <span className="mark mark-round" aria-hidden="true">RK</span>
          <span>
            <b>Ruslan Kolibabchuk</b>
            <time dateTime={post.dateModified}>{formatDate(post.dateModified)}</time>
            <span> · {readingMinutes(post)} min read</span>
          </span>
        </div>
      </header>

      <div className="ww post-body">
        <Toc items={toc} />
        <article className="prose">
          {post.blocks.map((block, index) => (
            <Block key={index} block={block} />
          ))}
          {post.faq.length > 0 && (
            <>
              <h2 id={faqHeading.id}>Frequently asked questions</h2>
              <Faq items={post.faq} />
            </>
          )}
        </article>
      </div>

      <section className="band-mist">
        <div className="w pad stack" style={{ gap: 40 }}>
          <h2 className="d2 reveal">Keep reading.</h2>
          <div className="grid stagger">
            {morePosts.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="tile tile-link">
                <span className="lab">{item.category}</span>
                <h3 className="d4">{item.title}</h3>
              </Link>
            ))}
            <Link href="/contact" className="tile tile-link dk">
              <span className="lab">Work with me</span>
              <h3 className="d4">{post.cta}</h3>
              <span className="chev">
                Discuss your project <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </SitePage>
  );
};

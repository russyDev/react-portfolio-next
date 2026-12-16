import React, { CSSProperties, FC } from "react";
import Link from "next/link";
import { Arrow, SiteCta, SitePage } from "@/components/site";
import { Faq } from "@/components/site/Faq";
import { RedirectRows } from "@/components/site/RedirectRows";
import { posts } from "@/app/blog/postsData";
import { Service, getService } from "../servicesData";
import { DetailSections } from "./DetailSections";
import { RichText } from "./RichText";

type Showcase = {
  headline: string;
  lead: string;
  processTitle: string;
  steps: { label: string; title: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
};

const migrationSlug = "wordpress-to-nextjs-migration";

const migration: Showcase = {
  headline: "WordPress to Next.js. Without losing a ranking.",
  lead: "Speed is the easy part. The real risk is organic traffic: changed permalinks, missing redirects, lost structured data. So I migrate a section at a time and measure every step.",
  processTitle: "No big-bang launch.",
  steps: [
    {
      label: "01 · Inventory",
      title: "Map every URL Google knows.",
      text: "Sitemap, Search Console and server logs. An agent does the crawling; I make the calls.",
    },
    {
      label: "02 · Rollout",
      title: "One section at a time.",
      text: "Blog first, then landing pages. The old site serves the rest until each route proves itself.",
    },
    {
      label: "03 · Measure",
      title: "Weeks of watching.",
      text: "Impressions, position, Core Web Vitals and coverage against a pre-launch baseline.",
    },
  ],
  ctaTitle: "Let's map your URLs first.",
  ctaText: "A migration starts with an inventory. It's also the cheapest way to find out what you have.",
};

export const ServiceDetail: FC<{ service: Service }> = ({ service }) => {
  const showcase = service.slug === migrationSlug ? migration : undefined;

  const related = service.related
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));

  const articles = posts.filter((post) => post.relatedServices.includes(service.slug)).slice(0, 3);

  return (
    <SitePage>
      <section className="w hero hero-center">
        <p className="eyebrow rise r1">
          <Link href="/services">Services</Link> › {service.ogEyebrow}
        </p>
        <h1 className={showcase ? "d1 rise r2" : "d1 d1-sm rise r2"}>{showcase?.headline ?? service.h1}</h1>
        <p className="lead rise r3 mw-700">{showcase?.lead ?? service.desc}</p>
        <div className="actions rise r4">
          <Link href="/contact" className="pill pill-d">
            Discuss your project
          </Link>
          <a href="#faq" className="chev">
            Read the FAQ <Arrow />
          </a>
        </div>
      </section>

      <section className="ww hero-media">
        <div className="float-card zoom">
          {showcase ? (
            <>
              <div className="float-card-head">
                <span className="lab">Redirect map</span>
                <span className="lab">Every known URL: keep · redirect · retire</span>
              </div>
              <RedirectRows detailed />
            </>
          ) : (
            <>
              <span className="lab">Overview</span>
              <p style={{ margin: 0, fontSize: 19, lineHeight: 1.65, color: "#424245" }}>{service.intro}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="band-dark">
        <div className="w pad-lg stack stack-lg">
          <div className="intro">
            <p className="eyebrow reveal">{showcase ? "Process" : "The approach"}</p>
            <h2 className="d1 grad reveal">{showcase?.processTitle ?? "How I approach it."}</h2>
          </div>
          <div className="grid grid-tight stagger">
            {showcase
              ? showcase.steps.map((step) => (
                  <div key={step.label} className="panel">
                    <span className="num">{step.label}</span>
                    <h3 className="d3">{step.title}</h3>
                    <p className="copy">{step.text}</p>
                  </div>
                ))
              : service.sections.map((section, index) => (
                  <div key={section.heading} className="panel">
                    <span className="num">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="d4">{section.heading}</h3>
                    <p className="copy">
                      <RichText text={section.body} />
                    </p>
                  </div>
                ))}
          </div>
        </div>
      </section>

      <section className="band-mist">
        <div className="ww pad stack">
          <h2 className="d2 reveal center">What you get.</h2>
          <div className="grid stagger" style={{ "--min": "340px" } as CSSProperties}>
            {service.deliverables.map((item, index) => (
              <div key={item} className="tile">
                <span className="mono meta">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="d4">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showcase && <DetailSections sections={service.sections} />}

      <section id="faq" className="band-paper">
        <div className="wn pad stack stack-sm" style={showcase && { paddingTop: 0 }}>
          <h2 className="d2 reveal">Questions.</h2>
          <Faq items={service.faq} />
          {related.length > 0 && (
            <div className="chips" style={{ marginTop: 24 }}>
              <span className="lab" style={{ width: "100%", marginBottom: 4 }}>
                Related
              </span>
              {related.map((item) => (
                <Link key={item.slug} href={`/services/${item.slug}`} className="pill pill-o">
                  {item.title}
                </Link>
              ))}
            </div>
          )}
          {articles.length > 0 && (
            <div style={{ marginTop: 24 }}>
              <span className="lab">Further reading</span>
              <div className="rows" style={{ marginTop: 16 }}>
                {articles.map((post) => (
                  <Link key={post.slug} href={`/blog/${post.slug}`} className="rowl">
                    <span className="t">{post.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <SiteCta
        title={showcase?.ctaTitle ?? "Let's talk it through."}
        text={showcase?.ctaText ?? "Describe the problem. You get a written scope and an honest estimate."}
        action="Discuss your project"
      />
    </SitePage>
  );
};

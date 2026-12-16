import React, { CSSProperties, FC } from "react";
import Link from "next/link";
import { Arrow, SiteCta, SitePage } from "@/components/site";
import { RedirectRows } from "@/components/site/RedirectRows";
import { services } from "@/app/services/servicesData";
import { testimonials } from "@/app/testimonials/testimonialsData";
import { formatDate, getPost, Post, readingMinutes } from "@/app/blog/postsData";

const checks = [
  { label: "Static analysis", value: "Clean" },
  { label: "End-to-end tests", value: "Passing" },
  { label: "Diff read line by line", value: "Done" },
  { label: "Core Web Vitals", value: "Re-measured" },
];

const stats = [
  { value: 15, text: "years of PHP, since 2011" },
  { value: services.length, text: "services, from legacy to headless" },
  { value: 5, text: "engineering teams shipped with" },
  { value: 24, suffix: "h", text: "typical reply, US hours overlap" },
];

const stack = [
  "PHP 8",
  "Laravel",
  "WordPress",
  "WooCommerce",
  "Next.js",
  "React",
  "TypeScript",
  "GraphQL",
  "MySQL",
  "Tailwind",
  "Cypress",
  "Jest",
  "Claude Code",
  "Cursor",
  "MCP",
];

const MARQUEE_COPIES = 5;
const marquee = Array.from({ length: MARQUEE_COPIES }, () => stack).flat();

const approach = [
  { title: "Spec first", text: "Scope, acceptance criteria and tests before a line of code." },
  { title: "Agent drafts", text: "Claude Code and Cursor work on a branch, in small diffs." },
  { title: "Human review", text: "Every line read. Typed, linted, tested in CI." },
  { title: "Measured", text: "Vitals and Search Console against a baseline." },
];

const writing = ["why-is-my-woocommerce-store-slow", "upgrade-php-7-4-to-php-8", "laravel-vs-wordpress"]
  .map(getPost)
  .filter((post): post is Post => Boolean(post));

const AgentSession: FC = () => (
  <div className="win zoom">
    <div className="win-bar" aria-hidden="true">
      <i />
      <i />
      <i />
      <span>woo-store — agent session</span>
    </div>
    <div className="win-body">
      <div className="mono type">
        <div>
          <span style={{ color: "#0066CC" }}>›</span> <b>claude &quot;why is checkout slow?&quot;</b>
        </div>
        <div className="dim in">reading theme, plugins, wp_options…</div>
        <div className="in">found cart-fragments on every template</div>
        <div className="in">found autoloaded options, 3 plugins</div>
        <div className="in">found no persistent object cache</div>
        <div className="in">
          <b>patch dequeue + Redis config</b>
        </div>
        <div className="in">
          tests <b>all passing</b>
        </div>
        <div style={{ marginTop: 8 }}>
          <b>
            › review &amp; merge <span className="cur" />
          </b>
        </div>
      </div>
      <div className="review">
        <span className="lab">Review</span>
        <div className="chk">
          {checks.map((check) => (
            <div key={check.label}>
              <span>{check.label}</span>
              <span>{check.value}</span>
            </div>
          ))}
        </div>
        <div className="approve">
          <span className="mark mark-round" aria-hidden="true">RK</span>
          <span>
            <b>Approved by Ruslan</b>
            <span style={{ color: "#6E6E73" }}>Merged to main</span>
          </span>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#30A14E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
      </div>
    </div>
  </div>
);

const Build: FC = () => (
  <div className="grid build stagger">
    <Link href="/services/wordpress-to-nextjs-migration" className="tile tile-main">
      <span className="lab">Headless &amp; migration</span>
      <h3>WordPress to Next.js. Without losing a ranking.</h3>
      <span className="chev">
        Learn more <Arrow />
      </span>
      <div className="bottom">
        <RedirectRows />
      </div>
    </Link>
    <Link href="/services" className="tile dk">
      <span className="lab">New</span>
      <h3 className="d3">AI features for your site.</h3>
      <p className="copy">Semantic search, RAG over your content, LLM tools in the admin.</p>
      <svg aria-hidden="true" viewBox="0 0 200 60" className="bottom" style={{ width: "100%", height: 60 }}>
        <g fill="none" stroke="#636366" strokeWidth="1.5">
          <circle cx="20" cy="30" r="6" />
          <circle cx="70" cy="12" r="6" />
          <circle cx="70" cy="48" r="6" />
          <circle cx="130" cy="30" r="6" />
          <path className="flow" d="M26 28 64 14M26 32 64 46M76 14 124 28M76 46 124 32M136 30H171" />
        </g>
        <circle className="float" cx="180" cy="30" r="9" fill="none" stroke="#F5F5F7" strokeWidth="1.5" />
      </svg>
    </Link>
    <Link href="/services/web-performance-optimization" className="tile">
      <span className="lab">Performance</span>
      <h3 className="d3">Slow stores, made quick.</h3>
      <svg aria-hidden="true" viewBox="0 0 120 70" className="bottom" style={{ width: 150, height: 88 }}>
        <path d="M10 64 A50 50 0 0 1 110 64" fill="none" stroke="#E8E8ED" strokeWidth="10" strokeLinecap="round" />
        <path
          className="draw"
          d="M10 64 A50 50 0 0 1 110 64"
          fill="none"
          stroke="#1D1D1F"
          strokeWidth="10"
          strokeLinecap="round"
          style={{ "--off": 30 } as CSSProperties}
        />
      </svg>
    </Link>
    <Link href="/services/wordpress-development" className="tile">
      <span className="lab">WordPress &amp; WooCommerce</span>
      <h3 className="d3">Themes, plugins, stores. Built to last.</h3>
    </Link>
    <Link href="/services/laravel-php-development" className="tile tile-soft">
      <span className="lab">Laravel &amp; PHP 8</span>
      <h3 className="d3">Legacy, upgraded. No rewrite.</h3>
      <span className="mono versions bottom" aria-hidden="true">
        7.4 → <b>8.x</b>
      </span>
    </Link>
    <Link href="/services/test-automation" className="tile">
      <span className="lab">Test automation</span>
      <h3 className="d3">Ship AI-written code with confidence.</h3>
      <div className="bar bottom" aria-hidden="true">
        <div className="grow" />
      </div>
    </Link>
  </div>
);

export const HomeContent: FC = () => {
  const [testimonial] = testimonials;

  return (
    <SitePage>
      <section className="w hero hero-center">
        <p className="eyebrow eyebrow-status rise r1">
          <span className="pulse" />
          Senior PHP &amp; Next.js Engineer · Available
        </p>
        <h1 className="d1 rise r2">
          Engineering,
          <br />
          amplified.
        </h1>
        <p className="lead rise r3 mw-700">
          Fifteen years of WordPress, Laravel and React. Now with AI agents doing the heavy lifting, and every line
          still reviewed by hand.
        </p>
        <div className="actions rise r4">
          <Link href="/contact" className="pill pill-d">
            Start a project
          </Link>
          <a href="#approach" className="chev">
            See how I work <Arrow />
          </a>
        </div>
      </section>

      <section className="ww hero-media">
        <AgentSession />
      </section>

      <section className="band-mist">
        <div className="w stats">
          {stats.map((stat) => (
            <div key={stat.text} className="reveal">
              <div className="stat-num">
                <span className="count" aria-hidden="true" style={{ "--to": stat.value } as CSSProperties} />
                <span className="sr-only">{stat.value}</span>
                {stat.suffix}
              </div>
              <div className="stat-text">{stat.text}</div>
            </div>
          ))}
        </div>
        <div className="mq-wrap" aria-hidden="true">
          <div className="mq mono" style={{ "--copies": MARQUEE_COPIES } as CSSProperties}>
            {marquee.map((item, index) => (
              <span key={index}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="band-dark">
        <div className="w pad-lg stack stack-lg">
          <div className="intro">
            <p className="eyebrow reveal">The approach</p>
            <h2 className="d1 grad reveal">AI writes the first draft. I write the last word.</h2>
            <p className="lead reveal mw-700">
              Agents handle scaffolding, migrations and test coverage. Architecture, security and every merge stay with
              a senior human.
            </p>
          </div>
          <div className="grid grid-tight stagger" style={{ "--min": "210px" } as CSSProperties}>
            {approach.map((step, index) => (
              <div key={step.title} className="panel">
                <span className="num">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="d4">{step.title}</h3>
                <p className="copy">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-mist">
        <div className="ww pad stack">
          <div className="head reveal">
            <h2 className="d2">What I build.</h2>
            <Link href="/services" className="chev">
              All {services.length} services <Arrow />
            </Link>
          </div>
          <Build />
        </div>
      </section>

      <section className="band-paper">
        <div className="w pad intro reveal">
          <p className="eyebrow">From the people I&apos;ve shipped with</p>
          <blockquote className="quote">“{testimonial.highlight}”</blockquote>
          <p className="meta">
            {testimonial.name} · {testimonial.relation}
          </p>
          <Link href="/testimonials" className="chev">
            Read all recommendations <Arrow />
          </Link>
        </div>
      </section>

      <section className="band-mist">
        <div className="w pad stack">
          <div className="head reveal">
            <h2 className="d2">Writing.</h2>
            <Link href="/blog" className="chev">
              All articles <Arrow />
            </Link>
          </div>
          <div className="rows stagger">
            {writing.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="rowl">
                <span className="t">{post.title}</span>
                <span className="meta">
                  {formatDate(post.dateModified)} · {readingMinutes(post)} min
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteCta
        title="Let's build something precise."
        text="Start with a small paid task. NDA, IP assignment and USD invoicing included."
        action="Start a project"
      />
    </SitePage>
  );
};

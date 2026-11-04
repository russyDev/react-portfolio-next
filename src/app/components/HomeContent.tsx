"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SitePage, socialLinks } from "@/components/site";
import { services } from "@/app/services/servicesData";
import { posts } from "@/app/blog/postsData";
import { TestimonialsStrip } from "@/components/testimonials";
import "./home.css";

const TERM_SCRIPT =
  "$ composer create-project laravel/laravel your-idea\n$ wp plugin install woocommerce --activate\nRunning PHP 8.3... ✓\n✓ Ready. Let's build something great.";

const usReasons = [
  { title: "Senior, not junior", blurb: "15 years of PHP and WordPress for agencies and product teams. You get a developer who has seen your problem before." },
  { title: "US hours overlap", blurb: "My afternoon is your morning: a daily window for calls and stand-ups, with progress waiting when you log in." },
  { title: "Direct, no middlemen", blurb: "No agency markup or account managers. You talk to the person writing the code, in fluent English." },
  { title: "Low-risk start", blurb: "Begin with a small paid task. NDA, IP assignment and USD invoicing are standard." },
];

const jobs = [
  { years: "2022 — now", company: "Svitla Systems", blurb: "Senior Frontend Developer building a React platform." },
  { years: "2018 — 2022", company: "Hero Teams", blurb: "Full-stack engineer, React apps + Cypress testing." },
  { years: "2013 — 2018", company: "Loud & Clear", blurb: "Custom WordPress themes & plugins for global clients." },
  { years: "2011 — 2013", company: "Early years", blurb: "PixelTeh & BestWebSoft — where WordPress became a superpower." },
];

export const HomeContent: React.FC = () => {
  const [typed, setTyped] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTyped((prev) => {
        if (prev >= TERM_SCRIPT.length) {
          if (timerRef.current) clearInterval(timerRef.current);
          return prev;
        }
        return prev + 1;
      });
    }, 28);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <SitePage>
      <section className="home-hero">
        <div className="home-badge">
          <span className="home-badge-dot" />
          Open to US & EU clients · PHP · WordPress · Laravel
        </div>
        <h1 className="home-title">
          Senior <span className="home-title-accent">PHP & WordPress</span> developer for US teams.
        </h1>
        <div className="home-hero-row">
          <p className="home-hero-text">
            I&apos;m Ruslan, a full-stack developer from Ukraine. I&apos;ve been writing PHP since 2011: custom
            WordPress themes and plugins, WooCommerce stores and Laravel APIs, with React and Next.js on the frontend.
            My working day overlaps with US business hours.
          </p>
          <div className="home-hero-actions">
            <Link href="/hire-php-developer" className="home-btn-primary">
              Hire me →
            </Link>
            <Link href="/contact" className="home-btn-outline">
              Start a project
            </Link>
            <a href="/CV-Kolibabchuk.pdf" download className="home-btn-outline">
              Download CV
            </a>
          </div>
        </div>
      </section>

      <section className="home-bento">
        <div className="home-terminal">
          <div className="home-terminal-path">~/projects $</div>
          <div className="home-terminal-body">
            {TERM_SCRIPT.slice(0, typed)}
            <span className="home-terminal-cursor" />
          </div>
          <div className="home-terminal-caption">From composer install to production, I handle the whole stack.</div>
        </div>
        <div className="home-stat">
          <div className="home-stat-number">15</div>
          <div className="home-stat-text">years of PHP & WordPress, across agencies, product teams and freelance</div>
        </div>
        <div className="home-stat">
          <div className="home-stat-number">{services.length}</div>
          <div className="home-stat-text">services, from custom WordPress plugins to Laravel APIs and Next.js</div>
        </div>
        <div className="home-stack">
          <div className="home-stack-title">PHP 8 · Laravel · WordPress · WooCommerce · MySQL · React · Next.js</div>
          <div className="home-stack-text">The stack I use daily, plus whatever your project needs.</div>
        </div>
      </section>

      <section className="home-services">
        <div className="home-section-head">
          <h2 className="site-section-title">What I can do for you</h2>
          <Link href="/services" className="site-link-accent">
            All services →
          </Link>
        </div>
        <div className="home-services-grid">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="home-service">
              <span className="home-service-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="home-service-body">
                <div className="home-service-title">{s.title}</div>
                <div className="home-service-blurb">{s.desc}</div>
              </div>
              <span className="home-service-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <TestimonialsStrip />

      <section className="home-services">
        <div className="home-section-head">
          <h2 className="site-section-title">Hiring a PHP developer from Ukraine?</h2>
          <Link href="/hire-php-developer" className="site-link-accent">
            How it works →
          </Link>
        </div>
        <div className="home-jobs-grid">
          {usReasons.map((r) => (
            <div key={r.title} className="home-job">
              <div className="home-job-company">{r.title}</div>
              <div className="home-job-blurb">{r.blurb}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="home-services">
        <div className="home-section-head">
          <h2 className="site-section-title">From the blog</h2>
          <Link href="/blog" className="site-link-accent">
            All articles →
          </Link>
        </div>
        <div className="home-services-grid">
          {posts.slice(0, 4).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="home-service">
              <div className="home-service-body">
                <div className="home-service-num">{post.category}</div>
                <div className="home-service-title">{post.title}</div>
                <div className="home-service-blurb">{post.excerpt}</div>
              </div>
              <span className="home-service-arrow">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-experience">
        <h2 className="site-section-title">15 years, 5 teams</h2>
        <div className="home-jobs-grid">
          {jobs.map((j) => (
            <div key={j.company} className="home-job">
              <div className="home-job-years">{j.years}</div>
              <div className="home-job-company">{j.company}</div>
              <div className="home-job-blurb">{j.blurb}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="home-footer">
        <div className="home-footer-title">Let&apos;s make something good.</div>
        <div className="home-footer-text">Need a PHP or WordPress developer? Tell me about your project. I usually reply within a day.</div>
        <a href="mailto:ruslan.kolibabchuk@gmail.com" className="home-footer-cta">
          ruslan.kolibabchuk@gmail.com
        </a>
        <div className="home-footer-links">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer-link"
            >
              {link.label}
            </a>
          ))}
          <span>© 2026 Ruslan K.</span>
        </div>
      </footer>
    </SitePage>
  );
};

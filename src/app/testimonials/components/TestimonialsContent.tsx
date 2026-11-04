import React, { FC } from "react";
import Link from "next/link";
import { SitePage, SiteFooter } from "@/components/site";
import { TestimonialCard, TestimonialFeature } from "@/components/testimonials";
import { testimonials, LINKEDIN_RECOMMENDATIONS_URL } from "../testimonialsData";
import "./testimonialsPage.css";

const themes = [
  { label: "Delivers on time", source: "Maxim Markin, my direct manager" },
  { label: "Cares about quality", source: "Roman Kukin, teammate" },
  { label: "Thinks through design", source: "Alexander Galvez, Sphera" },
];

export const TestimonialsContent: FC = () => {
  const [featured, ...rest] = testimonials;

  return (
    <SitePage>
      <section className="tp-header">
        <div className="site-eyebrow">{"// recommendations"}</div>
        <h1 className="site-page-title">
          Don&apos;t take my word for it, <span className="site-title-accent-italic">take theirs</span>.
        </h1>
        <p className="site-lead tp-lead">
          Recommendations from managers, product leads and engineers I&apos;ve worked with, copied word for word from
          LinkedIn, where you can check every one of them.
        </p>
        <div className="tp-themes">
          {themes.map((theme) => (
            <div key={theme.label} className="tp-theme">
              <span className="tp-theme-label">{theme.label}</span>
              <span className="tp-theme-source">{theme.source}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="tp-section">
        <TestimonialFeature item={featured} />
      </section>

      <section className="tp-section tp-grid">
        {rest.map((item) => (
          <TestimonialCard key={item.id} item={item} full />
        ))}
      </section>

      <section className="tp-verify">
        <div>
          <h2 className="site-section-title">Every word is verifiable.</h2>
          <p className="tp-verify-text">
            These recommendations are public on my LinkedIn profile, and each author&apos;s profile is linked above.
          </p>
        </div>
        <div className="tp-verify-actions">
          <a href={LINKEDIN_RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer" className="tp-btn-outline">
            See them on LinkedIn ↗
          </a>
          <Link href="/hire-php-developer" className="tp-btn">
            Hire me →
          </Link>
        </div>
      </section>

      <SiteFooter note="Want to work together?" />
    </SitePage>
  );
};

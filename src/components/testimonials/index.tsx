import React, { FC } from "react";
import Link from "next/link";
import {
  Testimonial,
  testimonials,
  formatTestimonialDate,
  LINKEDIN_RECOMMENDATIONS_URL,
} from "@/app/testimonials/testimonialsData";
import "./testimonials.css";

const QuoteIcon: FC<{ className: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 32 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M0 24V14.4C0 6.4 4.3 1.6 12 0l1.4 3.3C9 4.6 6.7 7.3 6.4 11H12v13H0Zm19 0V14.4C19 6.4 23.3 1.6 31 0l1 3.3c-4.4 1.3-6.7 4-7 7.7H31v13H19Z" />
  </svg>
);

const Author: FC<{ item: Testimonial; light?: boolean }> = ({ item, light }) => (
  <div className={`tm-author ${light ? "tm-author-light" : ""}`}>
    <span className="tm-avatar" aria-hidden="true">
      {item.initials}
    </span>
    <span className="tm-author-text">
      <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="tm-name">
        {item.name}
        {item.verified && (
          <span className="tm-verified" title="Verified on LinkedIn">
            ✓
          </span>
        )}
      </a>
      <span className="tm-title">{item.title}</span>
    </span>
  </div>
);

export const TestimonialCard: FC<{ item: Testimonial; full?: boolean }> = ({ item, full }) => (
  <figure className="tm-card">
    <QuoteIcon className="tm-mark" />
    <blockquote className="tm-quote">
      {full ? item.quote.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : <p>{item.highlight}</p>}
    </blockquote>
    <figcaption className="tm-caption">
      <Author item={item} />
      <span className="tm-meta">
        {item.relation} · {formatTestimonialDate(item.date)} · via LinkedIn
      </span>
    </figcaption>
  </figure>
);

export const TestimonialFeature: FC<{ item: Testimonial }> = ({ item }) => (
  <figure className="tm-feature">
    <div className="tm-feature-highlight">
      <QuoteIcon className="tm-feature-mark" />
      <p>{item.highlight}</p>
    </div>
    <div className="tm-feature-body">
      <blockquote className="tm-feature-quote">
        {item.quote.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </blockquote>
      <figcaption className="tm-caption">
        <Author item={item} light />
        <span className="tm-meta tm-meta-light">
          {item.relation} · {formatTestimonialDate(item.date)} · via LinkedIn
        </span>
      </figcaption>
    </div>
  </figure>
);

type StripProps = {
  title?: string;
};

export const TestimonialsStrip: FC<StripProps> = ({ title = "What people I've worked with say" }) => (
  <section className="tm-strip">
    <div className="tm-strip-head">
      <h2 className="site-section-title">{title}</h2>
      <Link href="/testimonials" className="site-link-accent">
        Read full recommendations →
      </Link>
    </div>
    <div className="tm-grid">
      {testimonials.map((item) => (
        <TestimonialCard key={item.id} item={item} />
      ))}
    </div>
    <a href={LINKEDIN_RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer" className="tm-source">
      All recommendations are public on LinkedIn ↗
    </a>
  </section>
);

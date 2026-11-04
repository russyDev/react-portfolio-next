import React, { FC } from "react";
import Link from "next/link";
import {
  Testimonial,
  testimonials,
  formatTestimonialDate,
  LINKEDIN_RECOMMENDATIONS_URL,
} from "@/app/testimonials/testimonialsData";
import "./testimonials.css";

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
    <span className="tm-mark" aria-hidden="true">
      “
    </span>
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
      <span className="tm-feature-mark" aria-hidden="true">
        “
      </span>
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

import React, { CSSProperties, FC } from "react";
import { Arrow, SiteCta, SitePage } from "@/components/site";
import {
  Testimonial,
  testimonials,
  formatTestimonialDate,
  LINKEDIN_RECOMMENDATIONS_URL,
} from "../testimonialsData";

const Person: FC<{ item: Testimonial }> = ({ item }) => (
  <div className="person">
    <span className="mark" aria-hidden="true">
      {item.initials}
    </span>
    <span>
      <a href={item.linkedin} target="_blank" rel="noopener noreferrer">
        {item.name}
      </a>
      <span className="person-meta">
        {item.relation} · {formatTestimonialDate(item.date)}
      </span>
    </span>
  </div>
);

const FullText: FC<{ item: Testimonial }> = ({ item }) => (
  <details className="full">
    <summary>
      Read the full recommendation <Arrow />
    </summary>
    {item.quote.map((paragraph) => (
      <p key={paragraph}>{paragraph}</p>
    ))}
  </details>
);

export const TestimonialsContent: FC = () => {
  const [featured, ...rest] = testimonials;

  return (
    <SitePage>
      <section className="w hero hero-center">
        <p className="eyebrow rise r1">Testimonials</p>
        <h1 className="d1 rise r2">People I&apos;ve shipped with.</h1>
        <p className="lead rise r3 mw-620">
          Recommendations from managers and colleagues, published on LinkedIn.
        </p>
        <a href={LINKEDIN_RECOMMENDATIONS_URL} target="_blank" rel="noopener noreferrer" className="chev rise r4">
          View all on LinkedIn <Arrow />
        </a>
      </section>

      <section className="band-dark" style={{ marginTop: 90 }}>
        <div className="w pad-lg intro" style={{ gap: 30 }}>
          <blockquote className="quote quote-xl grad reveal">“{featured.highlight}”</blockquote>
          <Person item={featured} />
          <FullText item={featured} />
        </div>
      </section>

      <section className="band-mist">
        <div className="w pad grid stagger" style={{ "--min": "420px" } as CSSProperties}>
          {rest.map((item) => (
            <figure key={item.id} className="tile testimonial">
              <blockquote>“{item.highlight}”</blockquote>
              <FullText item={item} />
              <figcaption>
                <Person item={item} />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <SiteCta
        title="Want to be next?"
        text="Start with a small paid task and see how it feels."
        action="Let's talk"
      />
    </SitePage>
  );
};

import React, { FC } from "react";
import Link from "next/link";
import { SitePage, SiteFooter } from "@/components/site";
import { Service, getService } from "../servicesData";
import { RichText } from "./RichText";
import "./services.css";
import "./serviceDetail.css";

type Props = {
  service: Service;
};

export const ServiceDetail: FC<Props> = ({ service }) => {
  const related = service.related
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));

  return (
    <SitePage>
      <div className="service-detail-body">
        <div className="service-detail-main">
          <header className="service-detail-header">
            <nav className="service-detail-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">Services</Link>
              <span>/</span>
              <span>{service.title}</span>
            </nav>
            <h1 className="site-page-title">{service.h1}</h1>
            <p className="service-detail-intro">{service.intro}</p>
            <div className="service-detail-tags">
              {service.tags.map((tag) => (
                <span key={tag} className="services-tag">
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {service.sections.map((section) => (
            <section key={section.heading} className="service-detail-section">
              <h2>{section.heading}</h2>
              <p>
                <RichText text={section.body} />
              </p>
            </section>
          ))}

          <section className="service-detail-faq">
            <h2 className="site-section-title">Frequently asked questions</h2>
            <div className="service-detail-faq-list">
              {service.faq.map((item) => (
                <details key={item.question} className="service-detail-faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        <aside className="service-detail-aside">
          <h2>What you get</h2>
          <ul className="service-detail-list">
            {service.deliverables.map((item) => (
              <li key={item}>
                <span className="service-detail-check">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link href="/contact" className="site-link-accent">
            Discuss your project →
          </Link>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="service-detail-related">
          <h2 className="site-section-title">Related services</h2>
          <div className="service-detail-related-grid">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="service-detail-related-card"
              >
                <span className="service-detail-related-title">{item.title}</span>
                <span className="service-detail-related-desc">{item.desc}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <SiteFooter note={`Need ${service.title.toLowerCase()}?`} />
    </SitePage>
  );
};

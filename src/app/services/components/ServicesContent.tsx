"use client";
import React, { useState } from "react";
import Link from "next/link";
import { SitePage, SiteFooter } from "@/components/site";
import { services } from "../servicesData";
import { faq } from "../faqData";
import "./services.css";

const steps = [
  { num: "step 1", title: "Talk it through", blurb: "A friendly call to understand your goals, users and constraints." },
  { num: "step 2", title: "Plan & estimate", blurb: "Clear scope, honest timeline, no surprises down the road." },
  { num: "step 3", title: "Build & show", blurb: "Short iterations with regular demos — you see progress weekly." },
  { num: "step 4", title: "Ship & support", blurb: "Tested, deployed, documented — and I stick around after launch." },
];

export const ServicesContent: React.FC = () => {
  const [open, setOpen] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);

  return (
    <SitePage>
      <section className="services-header">
        <div className="site-eyebrow">{"// services"}</div>
        <h1 className="site-page-title">
          Everything your project needs, <span className="site-title-accent-italic">under one roof</span>.
        </h1>
        <p className="site-lead services-lead">
          Next.js and React builds, headless WordPress, Laravel backends, performance work and test automation —
          fifteen years of it. Open a service to see what&apos;s included, or read the full page for how I approach it.
        </p>
      </section>

      <section className="services-accordion">
        {services.map((s, i) => {
          const isOpen = open === i;
          return (
            <div key={s.title} className="services-item">
              <button
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="services-toggle"
                aria-expanded={isOpen}
              >
                <span className="services-num">0{i + 1}</span>
                <span className="services-title">{s.title}</span>
                <span className={`services-sign ${isOpen ? "services-sign-open" : ""}`}>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div className="services-panel">
                  <span className="services-panel-spacer" />
                  <div className="services-panel-body">
                    <div className="services-desc">{s.desc}</div>
                    <div className="services-tags">
                      {s.tags.map((tag) => (
                        <span key={tag} className="services-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link href={`/services/${s.slug}`} className="site-link-accent">
                      More on {s.title.toLowerCase()} →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section className="services-steps">
        <h2 className="site-section-title">How we&apos;ll work together</h2>
        <div className="services-steps-grid">
          {steps.map((step) => (
            <div key={step.num} className="services-step">
              <div className="services-step-num">{step.num}</div>
              <div className="services-step-title">{step.title}</div>
              <div className="services-step-blurb">{step.blurb}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="services-faq">
        <h2 className="site-section-title">Frequently asked questions</h2>
        <div className="services-faq-list">
          {faq.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={item.question} className="services-item">
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : i)}
                  className="services-toggle services-faq-toggle"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className="services-title">{item.question}</span>
                  <span className={`services-sign ${isOpen ? "services-sign-open" : ""}`}>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div id={`faq-answer-${i}`} className="services-faq-panel" hidden={!isOpen}>
                  <p className="services-desc">{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SiteFooter note="Found what you need?" />
    </SitePage>
  );
};

import React, { CSSProperties, FC } from "react";
import { SiteCta, SitePage } from "@/components/site";
import { Faq } from "@/components/site/Faq";
import { faq } from "../faqData";
import { ServicesGrid } from "./ServicesGrid";

const included = [
  "Code in your repo from day one",
  "Written scope and estimate",
  "Tests in CI for what I touch",
  "NDA and IP assignment",
  "USD invoicing",
  "A small paid trial to start",
];

export const ServicesContent: FC = () => (
  <SitePage>
    <section className="w hero hero-center">
      <p className="eyebrow rise r1">Services</p>
      <h1 className="d1 rise r2">Twelve ways to help.</h1>
      <p className="lead rise r3 mw-700">
        From legacy PHP to headless and AI-powered, all delivered with the same AI-assisted, test-first workflow.
      </p>
    </section>

    <section className="band-mist" style={{ marginTop: 60 }}>
      <ServicesGrid />
    </section>

    <section className="band-paper">
      <div className="w pad stack center">
        <h2 className="d2 reveal">Included, always.</h2>
        <div className="grid stagger" style={{ "--min": "280px", gap: 16 } as CSSProperties}>
          {included.map((item) => (
            <div key={item} className="check fact">
              <span aria-hidden="true">✓</span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>

    <section id="faq" className="band-paper">
      <div className="wn stack stack-sm" style={{ paddingBottom: 130 }}>
        <h2 className="d2 reveal">Questions.</h2>
        <Faq items={faq} />
      </div>
    </section>

    <SiteCta
      title="Not sure which fits?"
      text="Describe the problem. I'll suggest the shortest path."
      action="Discuss your project"
    />
  </SitePage>
);

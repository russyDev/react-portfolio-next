import React, { FC } from "react";
import { SitePage, socialLinks } from "@/components/site";
import { PERSON } from "@/lib/seo";
import { ContactForm } from "./ContactForm";

export const ContactContent: FC = () => (
  <SitePage>
    <section className="ww contact">
      <div className="contact-left">
        <p className="eyebrow eyebrow-status rise r1">
          <span className="pulse" />
          Taking new projects
        </p>
        <h1 className="d1 rise r2">Say hello.</h1>
        <p className="lead rise r3">
          A project, a question, or a conversation about PHP and AI tooling. I usually reply within a day.
        </p>
        <div className="rows rise r4" style={{ marginTop: 16 }}>
          <div className="contact-row">
            <span className="lab">Email</span>
            <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a>
          </div>
          <div className="contact-row">
            <span className="lab">Location</span>
            <span>Ukraine · Remote worldwide</span>
          </div>
          <div className="contact-row">
            <span className="lab">Elsewhere</span>
            <div className="contact-links">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <ContactForm />
    </section>
  </SitePage>
);

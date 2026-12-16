import React, { CSSProperties, FC } from "react";
import Link from "next/link";
import { Arrow, CV_URL, SiteCta, SitePage } from "@/components/site";
import { Faq } from "@/components/site/Faq";
import { DetailSections } from "@/app/services/components/DetailSections";
import { hirePhpDeveloper } from "./hireData";

const reasons = [
  { label: "Senior", title: "15 years of PHP.", text: "WordPress, WooCommerce, Laravel, legacy takeovers, white-label agency work." },
  { label: "Reliable", title: "Always online.", text: "Backup power and internet. Uninterrupted remote work for international clients." },
  { label: "Transparent", title: "Your repo. Your docs.", text: "Code lives with you from the start, documented as we go." },
  { label: "AI-native", title: "Faster. Still reviewed.", text: "Agents for boilerplate and tests; senior judgment for everything that matters.", dark: true },
];

const steps = [
  { title: "Intro call", text: "Your stack, your problem, your timeline." },
  { title: "Scope or hours", text: "A written estimate, or a weekly commitment for ongoing work." },
  { title: "Paid trial", text: "A small task to see how I work. Low risk." },
  { title: "Ongoing", text: "Hourly, part-time or full-time, inside your process." },
];

const hours = (from: number, to: number, delay: number): CSSProperties => ({
  left: `${(from / 24) * 100}%`,
  width: `${((to - from) / 24) * 100}%`,
  animationDelay: `${delay}s`,
});

export const HireContent: FC = () => (
  <SitePage>
    <section className="w hero hero-center">
      <p className="eyebrow rise r1">Hire a PHP developer</p>
      <h1 className="d1 rise r2">Senior PHP. Directly.</h1>
      <p className="lead rise r3 mw-700">
        Fifteen years of PHP, working straight with your team. No agency markup, more output per hour, and the same
        senior review on every change.
      </p>
      <div className="actions rise r4">
        <Link href="/contact" className="pill pill-d">
          Book an intro call
        </Link>
        <a href={CV_URL} download className="chev">
          Download CV <Arrow />
        </a>
      </div>
    </section>

    <section className="ww hero-media">
      <div className="float-card zoom">
        <div className="float-card-head">
          <span className="lab">Your day, my day</span>
          <span className="lab">Overlap: your morning → my evening</span>
        </div>
        <div className="overlap">
          <span>US East</span>
          <div className="overlap-track">
            <div className="grow" style={hours(14, 22, 0.9)} />
          </div>
          <span>Ukraine</span>
          <div className="overlap-track">
            <div className="grow" style={hours(8, 18, 1.1)} />
            <div className="grow hit" style={hours(14, 18, 1.5)} />
          </div>
          <div className="overlap-axis" aria-hidden="true">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>24:00 UTC</span>
          </div>
        </div>
        <p className="copy">
          Ukraine is 7 hours ahead of US Eastern and 10 ahead of Pacific. Fixed meeting times, priority for urgent
          production issues.
        </p>
      </div>
    </section>

    <section className="band-mist">
      <div className="ww pad stack">
        <h2 className="d2 reveal center">Why teams hire me.</h2>
        <div className="grid stagger" style={{ "--min": "260px" } as CSSProperties}>
          {reasons.map((reason) => (
            <div key={reason.label} className={reason.dark ? "tile dk" : "tile"} style={{ minHeight: 240 }}>
              <span className="lab">{reason.label}</span>
              <h3 className="d3">{reason.title}</h3>
              <p className="copy">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band-dark">
      <div className="w pad-lg stack stack-lg">
        <div className="intro">
          <p className="eyebrow reveal">How we start</p>
          <h2 className="d1 grad reveal">Hello to first merged PR.</h2>
        </div>
        <div className="grid grid-tight stagger" style={{ "--min": "230px" } as CSSProperties}>
          {steps.map((step, index) => (
            <div key={step.title} className="panel">
              <span className="big">{index + 1}</span>
              <h3 className="d4">{step.title}</h3>
              <p className="copy">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <DetailSections sections={hirePhpDeveloper.sections} />

    <section id="faq" className="band-paper">
      <div className="wn pad stack stack-sm" style={{ paddingTop: 0 }}>
        <h2 className="d2 reveal">Before you hire.</h2>
        <Faq items={hirePhpDeveloper.faq} />
      </div>
    </section>

    <SiteCta
      title="Ready when your team is."
      text="Book a 20-minute intro. No pitch deck, just your problem and an honest answer."
      action="Book an intro call"
    />
  </SitePage>
);

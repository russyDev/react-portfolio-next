import React, { CSSProperties, FC } from "react";
import Image from "next/image";
import Link from "next/link";
import portrait from "@/assets/user-removebg.png";
import { Arrow, CV_URL, SiteCta, SitePage } from "@/components/site";
import { PERSON } from "@/lib/seo";

const principles = [
  { title: "AI drafts. I decide.", text: "I own the architecture, the security and every merge." },
  {
    title: "Tests are the contract.",
    text: "If it isn't covered by a test, it isn't done. Especially when a model wrote the first version.",
  },
  {
    title: "Incremental, always.",
    text: "Ship a route at a time, measure, continue. Rankings and revenue stay intact.",
  },
  {
    title: "Your repo, day one.",
    text: "Code, docs and decisions live with you. Not with me, not with an agency.",
  },
];

const toolbox = [
  { title: "Backend", items: ["PHP 8", "Laravel", "WordPress", "WooCommerce", "MySQL", "GraphQL"] },
  { title: "Frontend", items: ["Next.js", "React", "JavaScript", "Tailwind CSS", "HTML & CSS"] },
  { title: "Quality", items: ["Cypress", "Jest", "Core Web Vitals", "SEO tooling"] },
  { title: "AI workflow", items: ["Claude Code", "Cursor", "MCP", "LLM APIs"], dark: true },
];

const jobs = [
  {
    years: "2022 — now",
    company: "Svitla Systems",
    role: "Senior Frontend Developer",
    blurb: "Building a new website with React — robust, scalable frontend architecture in close collaboration with the team.",
  },
  {
    years: "2018 — 2022",
    company: "Hero Teams",
    role: "Full-Stack Engineer",
    blurb: "Visually appealing, highly functional React apps, with Cypress autotests keeping every release stable.",
  },
  {
    years: "2013 — 2018",
    company: "Loud & Clear",
    role: "Full-Stack Developer",
    blurb: "Custom WordPress themes and plugins for agency clients, plus Laravel backend APIs.",
  },
  {
    years: "2013",
    company: "PixelTeh",
    role: "Full-Stack Developer",
    blurb: "A year of intense agency work: custom WordPress themes and plugins, and CodeIgniter applications.",
  },
  {
    years: "2011 — 2013",
    company: "BestWebSoft",
    role: "WordPress Developer",
    blurb: "Where it all began — themes, plugins, and a lasting love of clean, purposeful code.",
  },
];

export const AboutContent: FC = () => (
  <SitePage>
    <section className="w hero hero-center">
      <p className="eyebrow rise r1">About</p>
      <h1 className="d1 rise r2">Hi, I&apos;m Ruslan.</h1>
      <p className="lead rise r3 mw-700">
        A senior PHP and WordPress developer in Ukraine. Fifteen years shipping for US and European teams, now with AI
        agents as a power tool, never a replacement for judgment.
      </p>
      <div className="actions rise r4">
        <Link href="/contact" className="pill pill-d">
          Let&apos;s talk
        </Link>
        <a href={CV_URL} download className="chev">
          Download CV <Arrow />
        </a>
      </div>
    </section>

    <section className="ww hero-media">
      <div className="zoom" style={{ maxWidth: 1080, margin: "0 auto" }}>
        <div className="portrait">
          <Image src={portrait} alt="Ruslan Kolibabchuk" priority sizes="(max-width: 600px) 90vw, 440px" />
        </div>
        <div className="grid facts" style={{ "--min": "220px" } as CSSProperties}>
          <div className="fact">
            <div className="lab">Location</div>
            <div className="fact-value">Ukraine · Remote</div>
          </div>
          <div className="fact">
            <div className="lab">Status</div>
            <div className="fact-value">
              <span className="pulse" />
              Available
            </div>
          </div>
          <div className="fact">
            <div className="lab">Languages</div>
            <div className="fact-value">Ukrainian · English</div>
          </div>
          <div className="fact">
            <div className="lab">Email</div>
            <div className="fact-value">
              <a href={`mailto:${PERSON.email}`}>
                Write to me <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="band-dark">
      <div className="w pad-lg stack stack-lg">
        <div className="intro">
          <p className="eyebrow reveal">Principles</p>
          <h2 className="d1 grad reveal">Leverage, not authorship.</h2>
        </div>
        <div className="grid grid-tight stagger" style={{ "--min": "440px" } as CSSProperties}>
          {principles.map((item) => (
            <div key={item.title} className="panel">
              <h3 className="d3">{item.title}</h3>
              <p className="copy">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band-mist">
      <div className="ww pad stack">
        <h2 className="d2 reveal">Toolbox.</h2>
        <div className="grid stagger" style={{ "--min": "270px" } as CSSProperties}>
          {toolbox.map((group) => (
            <div key={group.title} className={group.dark ? "tile dk" : "tile"}>
              <h3 className="lab">{group.title}</h3>
              <div className="tags">
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="band-paper">
      <div className="w pad split">
        <div className="reveal stack stack-sm" style={{ gap: 16 }}>
          <h2 className="d2">Experience.</h2>
          <p className="lead">From agency WordPress to senior front end at a global engineering company.</p>
        </div>
        <div className="rows stagger">
          {jobs.map((job) => (
            <div key={job.company} className="job">
              <span className="meta">{job.years}</span>
              <div>
                <h3 className="job-company">{job.company}</h3>
                <div className="meta">{job.role}</div>
                <p className="copy">{job.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <SiteCta
      title="Want the full story?"
      text="Grab the CV, or just say hello. I usually reply within a day."
      action="Say hello"
    />
  </SitePage>
);

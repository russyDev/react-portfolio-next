import React, { FC, ReactNode } from "react";
import Link from "next/link";
import { PERSON } from "@/lib/seo";
import { SiteNav } from "./SiteNav";
import "./site.css";

export const CV_URL = "/CV-Kolibabchuk.pdf";

export const socialLinks = [
  { href: "https://www.linkedin.com/in/ruslan-kolibabchuk/", label: "LinkedIn" },
  { href: "https://x.com/r_kodev/", label: "X" },
  { href: "https://www.facebook.com/ruslan.kolibabcuk/", label: "Facebook" },
];

const footerColumns = [
  {
    title: "Services",
    links: [
      { href: "/services/wordpress-to-nextjs-migration", label: "WordPress to Next.js" },
      { href: "/services/wordpress-development", label: "WordPress & WooCommerce" },
      { href: "/services/laravel-php-development", label: "Laravel & PHP" },
      { href: "/services", label: "All services" },
    ],
  },
  {
    title: "Writing",
    links: [
      { href: "/blog", label: "All articles" },
      { href: "/blog/why-is-my-woocommerce-store-slow", label: "Performance" },
      { href: "/blog/upgrade-php-7-4-to-php-8", label: "PHP upgrades" },
    ],
  },
];

export const Arrow: FC = () => (
  <span className="ar" aria-hidden="true">›</span>
);

const FooterColumn: FC<{ title: string; children: ReactNode }> = ({ title, children }) => (
  <div className="foot-col">
    <span>{title}</span>
    {children}
  </div>
);

const SiteFooter: FC = () => {
  const [servicesColumn, writingColumn] = footerColumns.map((column) => (
    <FooterColumn key={column.title} title={column.title}>
      {column.links.map((link) => (
        <Link key={link.href} href={link.href}>
          {link.label}
        </Link>
      ))}
    </FooterColumn>
  ));

  return (
    <footer className="foot">
      <div className="w foot-in">
        <div className="foot-cols">
          {servicesColumn}
          <FooterColumn title="Work with me">
            <Link href="/hire-php-developer">Hire a PHP developer</Link>
            <Link href="/testimonials">Testimonials</Link>
            <a href={CV_URL} download>Download CV</a>
          </FooterColumn>
          {writingColumn}
          <FooterColumn title="Elsewhere">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            ))}
            <a href={`mailto:${PERSON.email}`}>Email</a>
          </FooterColumn>
        </div>
        <div className="foot-end">
          <span>Copyright © 2026 Ruslan Kolibabchuk. Designed and built in Ukraine.</span>
          <span>Ukraine · Remote worldwide</span>
        </div>
      </div>
    </footer>
  );
};

export const SitePage: FC<{ children: ReactNode }> = ({ children }) => (
  <div className="site">
    <SiteNav />
    <main>{children}</main>
    <SiteFooter />
  </div>
);

type CtaProps = {
  title: string;
  text: string;
  action: string;
};

export const SiteCta: FC<CtaProps> = ({ title, text, action }) => (
  <section className="band-dark">
    <div className="w pad-lg intro">
      <h2 className="d1 grad reveal">{title}</h2>
      <p className="lead reveal mw-620">{text}</p>
      <div className="actions reveal">
        <Link href="/contact" className="pill pill-l">
          {action}
        </Link>
        <a href={`mailto:${PERSON.email}`} className="chev">
          {PERSON.email} <Arrow />
        </a>
      </div>
    </div>
  </section>
);

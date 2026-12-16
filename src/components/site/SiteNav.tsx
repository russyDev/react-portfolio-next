"use client";
import React, { FC } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Overview" },
  { href: "/#approach", label: "Approach" },
  { href: "/services", label: "Services" },
  { href: "/hire-php-developer", label: "Hire" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const SiteNav: FC = () => {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="hdr">
      <div className="ww hdr-in">
        <Link href="/" className="logo">
          <span className="mark" aria-hidden="true">RK</span>Ruslan K.
        </Link>
        <nav className="nv" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "on" : undefined}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="pill pill-d pill-sm">
          Say hello
        </Link>
      </div>
    </header>
  );
};

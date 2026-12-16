import React from 'react';
import Link from 'next/link';
import { Arrow, SitePage } from '@/components/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 - Page Not Found',
  description: 'The page you are looking for could not be found. Return to the homepage or contact Ruslan Kolibabchuk.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <SitePage>
      <section className="w hero hero-center pad-lg">
        <p className="eyebrow rise r1">404</p>
        <h1 className="d1 rise r2">Page not found.</h1>
        <p className="lead rise r3 mw-620">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="actions rise r4">
          <Link href="/" className="pill pill-d">
            Go home
          </Link>
          <Link href="/services" className="chev">
            See services <Arrow />
          </Link>
          <Link href="/contact" className="chev">
            Contact me <Arrow />
          </Link>
        </div>
      </section>
    </SitePage>
  );
}

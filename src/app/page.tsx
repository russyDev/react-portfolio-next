import React from "react";
import { HomeContent } from "@/app/components/HomeContent";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Ruslan Kolibabchuk — Full-Stack Developer | React, Next.js & Laravel",
  },
  description:
    "Portfolio of Ruslan Kolibabchuk, freelance full-stack developer with 15 years of experience: Next.js and React frontends, headless WordPress, Laravel and Node.js backends. Available for new projects.",
  keywords: [
    "Ruslan Kolibabchuk",
    "Frontend Developer Portfolio",
    "React Developer",
    "Next.js Developer",
    "Web Developer Portfolio",
    "Full Stack Developer",
    "TypeScript Developer",
    "Ukraine Developer",
    "Freelance Developer",
  ],
  openGraph: {
    title: "Ruslan Kolibabchuk — Full-Stack Developer Portfolio",
    description:
      "15 years turning ideas into fast, maintainable web apps — React, Next.js, Laravel and headless WordPress. Available for new projects.",
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruslan Kolibabchuk — Full-Stack Developer Portfolio",
    description:
      "15 years turning ideas into fast, maintainable web apps — React, Next.js, Laravel and headless WordPress.",
  },
  alternates: {
    canonical: "/",
  },
};

const homeSchema = graph([
  {
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${PERSON.name} — ${PERSON.jobTitle}`,
    description:
      "Portfolio of Ruslan Kolibabchuk, full-stack developer specializing in React, Next.js, Laravel and headless WordPress.",
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
    primaryImageOfPage: `${SITE_URL}/opengraph-image`,
  },
  breadcrumbSchema([{ name: "Home", path: "/" }]),
]);

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema} />
      <HomeContent />
    </>
  );
}

import React from "react";
import { HomeContent } from "@/app/components/HomeContent";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Ruslan Kolibabchuk — Senior Frontend Developer | React & Next.js",
  },
  description:
    "Portfolio of Ruslan Kolibabchuk, Senior Frontend Developer with 12+ years of experience in React, Next.js, TypeScript and full-stack development. Available for freelance projects and consulting.",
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
    title: "Ruslan Kolibabchuk — Senior Frontend Developer Portfolio",
    description:
      "12+ years turning ideas into fast, maintainable web apps with React, Next.js and TypeScript. Available for freelance projects.",
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruslan Kolibabchuk — Senior Frontend Developer Portfolio",
    description:
      "12+ years turning ideas into fast, maintainable web apps with React, Next.js and TypeScript.",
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
      "Portfolio of Ruslan Kolibabchuk, Senior Frontend Developer specializing in React, Next.js and TypeScript.",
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

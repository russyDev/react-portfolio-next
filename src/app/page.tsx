import React from "react";
import { HomeContent } from "@/app/components/HomeContent";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Ruslan Kolibabchuk — Senior PHP & WordPress Developer | Laravel, WooCommerce",
  },
  description:
    "Senior PHP and WordPress developer from Ukraine with 15 years of experience: custom WordPress themes and plugins, WooCommerce, Laravel APIs and React/Next.js frontends. Working with US and EU clients.",
  keywords: [
    "Ruslan Kolibabchuk",
    "hire PHP developer",
    "senior PHP developer",
    "PHP developer Ukraine",
    "hire WordPress developer",
    "WordPress developer Ukraine",
    "WooCommerce developer",
    "Laravel developer",
    "remote PHP developer for US",
    "full stack developer",
    "Next.js developer",
  ],
  openGraph: {
    title: "Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
    description:
      "15 years of PHP: custom WordPress themes and plugins, WooCommerce, Laravel APIs and React frontends. Remote from Ukraine, working with US teams.",
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
    description:
      "15 years of PHP: custom WordPress themes and plugins, WooCommerce, Laravel APIs and React frontends.",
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
      "Portfolio of Ruslan Kolibabchuk, senior PHP and WordPress developer specializing in custom WordPress, WooCommerce, Laravel and React/Next.js.",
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

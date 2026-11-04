import React from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, PERSON, graph, breadcrumbSchema } from "@/lib/seo";
import { TestimonialsContent } from "./components/TestimonialsContent";

const description =
  "Recommendations for Ruslan Kolibabchuk, senior PHP and WordPress developer, from managers, product leads and engineers he has worked with — verifiable on LinkedIn.";

export const metadata: Metadata = {
  title: "Recommendations & Testimonials",
  description,
  keywords: [
    "Ruslan Kolibabchuk recommendations",
    "PHP developer testimonials",
    "WordPress developer reviews",
    "remote developer references",
  ],
  openGraph: {
    title: `Recommendations — ${PERSON.name}`,
    description,
    url: `${SITE_URL}/testimonials`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Recommendations — ${PERSON.name}`,
    description,
  },
  alternates: {
    canonical: "/testimonials",
  },
};

const schema = graph([
  {
    "@type": "WebPage",
    "@id": `${SITE_URL}/testimonials#webpage`,
    url: `${SITE_URL}/testimonials`,
    name: `Recommendations — ${PERSON.name}`,
    description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Recommendations", path: "/testimonials" },
  ]),
]);

const TestimonialsPage = () => (
  <>
    <JsonLd data={schema} />
    <TestimonialsContent />
  </>
);

export default TestimonialsPage;

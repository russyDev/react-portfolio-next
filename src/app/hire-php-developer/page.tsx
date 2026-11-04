import React from "react";
import type { Metadata } from "next";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, graph, breadcrumbSchema } from "@/lib/seo";
import { ServiceDetail } from "@/app/services/components/ServiceDetail";
import { stripMarkup } from "@/app/services/components/RichText";
import { hirePhpDeveloper as page } from "./hireData";
import { TestimonialsStrip } from "@/components/testimonials";

const url = `${SITE_URL}/hire-php-developer`;

export const metadata: Metadata = {
  title: { absolute: page.metaTitle },
  description: page.metaDescription,
  keywords: page.keywords,
  openGraph: {
    title: page.metaTitle,
    description: page.metaDescription,
    url,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: page.metaTitle,
    description: page.metaDescription,
  },
  alternates: {
    canonical: "/hire-php-developer",
  },
};

const schema = graph([
  {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${url}#service` },
    mainEntity: { "@id": `${SITE_URL}/#person` },
    primaryImageOfPage: `${url}/opengraph-image`,
  },
  {
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.h1,
    description: page.metaDescription,
    serviceType: "PHP and WordPress development",
    url,
    provider: { "@id": `${SITE_URL}/#person` },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Place", name: "Worldwide" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_URL}/contact`,
      availableLanguage: ["English", "Ukrainian"],
    },
    keywords: page.keywords.join(", "),
  },
  {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: page.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMarkup(item.answer),
      },
    })),
  },
  breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: page.title, path: "/hire-php-developer" },
  ]),
]);

const HirePhpDeveloperPage = () => (
  <>
    <JsonLd data={schema} />
    <ServiceDetail
      service={page}
      crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      footerNote="Looking for a senior PHP developer?"
      extra={<TestimonialsStrip />}
    />
  </>
);

export default HirePhpDeveloperPage;

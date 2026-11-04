import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/jsonLd";
import { SITE_URL, graph, breadcrumbSchema } from "@/lib/seo";
import { services, getService } from "../servicesData";
import { ServiceDetail } from "../components/ServiceDetail";
import { stripMarkup } from "../components/RichText";

type Params = { slug: string };

type Props = {
  params: Promise<Params>;
};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {};
  }

  const url = `${SITE_URL}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
    alternates: {
      canonical: `/services/${service.slug}`,
    },
  };
}

const ServicePage = async ({ params }: Props) => {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const url = `${SITE_URL}/services/${service.slug}`;

  const schema = graph([
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: service.metaTitle,
      description: service.metaDescription,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${url}#service` },
      primaryImageOfPage: `${url}/opengraph-image`,
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.h1,
      description: service.metaDescription,
      serviceType: service.title,
      url,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: { "@type": "Place", name: "Worldwide" },
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${SITE_URL}/contact`,
        availableLanguage: ["English", "Ukrainian"],
      },
      keywords: service.keywords.join(", "),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${service.title} deliverables`,
        itemListElement: service.deliverables.map((item, index) => ({
          "@type": "Offer",
          position: index + 1,
          itemOffered: { "@type": "Service", name: item },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: service.faq.map((item) => ({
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
      { name: "Services", path: "/services" },
      { name: service.title, path: `/services/${service.slug}` },
    ]),
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <ServiceDetail service={service} />
    </>
  );
};

export default ServicePage;

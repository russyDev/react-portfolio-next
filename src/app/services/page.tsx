import React from 'react';
import { ServicesContent } from './components/ServicesContent';
import type { Metadata } from 'next'
import { JsonLd } from '@/components/jsonLd';
import { SITE_URL, PERSON, graph, breadcrumbSchema } from '@/lib/seo';
import { services } from './servicesData';
import { faq } from './faqData';

export const metadata: Metadata = {
    title: "Web Development Services",
    description: "Full-stack web development services by Ruslan Kolibabchuk: Next.js and React builds, headless WordPress with WPGraphQL, Laravel and PHP backends, Core Web Vitals optimization, e-commerce and Cypress test automation.",
    keywords: [
        "web development services",
        "full stack development services",
        "hire freelance full stack developer",
        "Next.js development services",
        "React development services",
        "headless WordPress development",
        "Laravel development services",
        "web performance optimization services",
        "e-commerce development services",
        "test automation services",
    ],
    openGraph: {
        title: "Web Development Services — Ruslan Kolibabchuk",
        description: "Frontend, backend and full-stack delivery: React apps, APIs, WordPress, testing & technical consulting.",
        url: `${SITE_URL}/services`,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Web Development Services — Ruslan Kolibabchuk",
        description: "Frontend, backend and full-stack delivery: React apps, APIs, WordPress, testing & technical consulting.",
    },
    alternates: {
        canonical: "/services",
    },
};

const servicesSchema = graph([
    {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/services#webpage`,
        url: `${SITE_URL}/services`,
        name: `Web Development Services — ${PERSON.name}`,
        description:
            "Frontend, backend and full-stack web development services, testing, CMS & e-commerce and technical consulting.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/services/opengraph-image`,
    },
    {
        "@type": "ItemList",
        "@id": `${SITE_URL}/services#servicelist`,
        name: "Web development services",
        numberOfItems: services.length,
        itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${SITE_URL}/services/${service.slug}`,
            item: {
                "@type": "Service",
                "@id": `${SITE_URL}/services/${service.slug}#service`,
                name: service.h1,
                description: service.desc,
                serviceType: service.title,
                url: `${SITE_URL}/services/${service.slug}`,
                provider: { "@id": `${SITE_URL}/#person` },
                areaServed: { "@type": "Place", name: "Worldwide" },
                availableChannel: {
                    "@type": "ServiceChannel",
                    serviceUrl: `${SITE_URL}/contact`,
                },
                keywords: service.keywords.join(", "),
            },
        })),
    },
    {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/services#faq`,
        mainEntity: faq.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    },
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
    ]),
]);

const ServicesPage = () => {
    return (
        <>
            <JsonLd data={servicesSchema} />
            <ServicesContent />
        </>
    );
};

export default ServicesPage;

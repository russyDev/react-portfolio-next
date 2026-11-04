import React from 'react';
import { ServicesContent } from './components/ServicesContent';
import type { Metadata } from 'next'
import { JsonLd } from '@/components/jsonLd';
import { SITE_URL, PERSON, graph, breadcrumbSchema } from '@/lib/seo';
import { services } from './servicesData';
import { faq } from './faqData';

export const metadata: Metadata = {
    title: "PHP, WordPress & Full-Stack Development Services",
    description: "PHP and WordPress development services by Ruslan Kolibabchuk: custom PHP, Laravel APIs, WordPress themes and plugins, WooCommerce, headless WordPress, Next.js and React, performance optimization and test automation.",
    keywords: [
        "PHP development services",
        "WordPress development services",
        "WordPress plugin development",
        "WooCommerce development services",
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
        title: "PHP, WordPress & Full-Stack Development Services — Ruslan Kolibabchuk",
        description: "Custom PHP, Laravel, WordPress themes and plugins, WooCommerce, plus React and Next.js frontends.",
        url: `${SITE_URL}/services`,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "PHP, WordPress & Full-Stack Development Services — Ruslan Kolibabchuk",
        description: "Custom PHP, Laravel, WordPress themes and plugins, WooCommerce, plus React and Next.js frontends.",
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
            "PHP, Laravel, WordPress and WooCommerce development, React and Next.js frontends, performance optimization and test automation.",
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

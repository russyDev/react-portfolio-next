import React from 'react';
import { AboutContent } from './components/AboutContent';
import type { Metadata } from 'next'
import { JsonLd } from '@/components/jsonLd';
import { SITE_URL, PERSON, graph, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
    title: "About",
    description: "About Ruslan Kolibabchuk, senior PHP and WordPress developer from Ukraine with 15 years of experience: WordPress themes and plugins, WooCommerce, Laravel, plus React and Next.js. Skills and work history.",
    keywords: [
        "Ruslan Kolibabchuk About",
        "senior PHP developer",
        "PHP developer Ukraine",
        "WordPress developer Ukraine",
        "Laravel developer",
        "React Developer Skills",
        "Next.js Developer",
        "Web Developer Background",
        "Full Stack Developer Experience",
        "Ukraine Developer",
        "15 years experience developer",
        "WordPress Developer",
        "TypeScript Developer",
    ],
    openGraph: {
        title: "About Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
        description: "15 years, 5 teams, PHP and WordPress since 2011. Skills, work history and the tools I reach for every day.",
        url: `${SITE_URL}/about`,
        type: "profile",
        firstName: PERSON.givenName,
        lastName: PERSON.familyName,
    },
    twitter: {
        card: "summary_large_image",
        title: "About Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
        description: "15 years, 5 teams, PHP and WordPress since 2011. Skills, work history and expertise.",
    },
    alternates: {
        canonical: "/about",
    },
};

const aboutSchema = graph([
    {
        "@type": "AboutPage",
        "@id": `${SITE_URL}/about#webpage`,
        url: `${SITE_URL}/about`,
        name: `About ${PERSON.name} — ${PERSON.jobTitle}`,
        description:
            "Senior PHP and WordPress developer with 15 years of experience: WordPress, WooCommerce, Laravel, plus React and Next.js frontends.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/about/opengraph-image`,
    },
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
    ]),
]);

const AboutPage = () => {
    return (
        <>
            <JsonLd data={aboutSchema} />
            <AboutContent />
        </>
    );
};

export default AboutPage;

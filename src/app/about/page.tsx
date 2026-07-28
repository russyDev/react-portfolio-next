import React from 'react';
import { AboutContent } from './components/AboutContent';
import type { Metadata } from 'next'
import { JsonLd } from '@/components/jsonLd';
import { SITE_URL, PERSON, graph, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
    title: "About",
    description: "Learn more about Ruslan Kolibabchuk — Senior Frontend Developer with 12+ years of experience. Technical skills, work history and expertise in React, Next.js, TypeScript, WordPress and full-stack development.",
    keywords: [
        "Ruslan Kolibabchuk About",
        "Frontend Developer Experience",
        "React Developer Skills",
        "Next.js Developer",
        "Web Developer Background",
        "Full Stack Developer Experience",
        "Ukraine Developer",
        "12 years experience developer",
        "WordPress Developer",
        "TypeScript Developer",
    ],
    openGraph: {
        title: "About Ruslan Kolibabchuk — Senior Frontend Developer",
        description: "12 years, 5 teams, one obsession: shipping good software. Skills, work history and the tools I reach for every day.",
        url: `${SITE_URL}/about`,
        type: "profile",
        firstName: PERSON.givenName,
        lastName: PERSON.familyName,
    },
    twitter: {
        card: "summary_large_image",
        title: "About Ruslan Kolibabchuk — Senior Frontend Developer",
        description: "12 years, 5 teams, one obsession: shipping good software. Skills, work history and expertise.",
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
            "Senior Frontend Developer with 12+ years of experience building modern, scalable web applications with React, Next.js, TypeScript and TailwindCSS.",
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

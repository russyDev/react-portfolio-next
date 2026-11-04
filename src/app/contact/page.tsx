import React from 'react';
import { ContactContent } from './components/ContactContent';
import {Metadata} from "next";
import { JsonLd } from '@/components/jsonLd';
import { SITE_URL, PERSON, graph, breadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = {
    title: "Contact",
    description: "Hire Ruslan Kolibabchuk, senior PHP and WordPress developer from Ukraine. Available for PHP, Laravel, WordPress and WooCommerce projects with US and EU clients, part-time or long-term. I usually reply within a day.",
    keywords: [
        "Contact Ruslan Kolibabchuk",
        "Hire PHP Developer",
        "Hire WordPress Developer",
        "Hire Laravel Developer",
        "Hire Frontend Developer",
        "Freelance Developer",
        "Web Developer Contact",
        "Hire React Developer",
        "Ukraine Developer Contact",
        "Frontend Developer Available",
    ],
    openGraph: {
        title: "Contact Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
        description: "Get in touch for freelance projects, consulting and new opportunities. Based in Ukraine, working worldwide and remote.",
        url: `${SITE_URL}/contact`,
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact Ruslan Kolibabchuk — Senior PHP & WordPress Developer",
        description: "Get in touch for freelance projects, consulting and new opportunities. I usually reply within a day.",
    },
    alternates: {
        canonical: "/contact",
    },
};

const contactSchema = graph([
    {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact#webpage`,
        url: `${SITE_URL}/contact`,
        name: `Contact ${PERSON.name} — ${PERSON.jobTitle}`,
        description:
            "Contact Ruslan Kolibabchuk for freelance projects, consulting and new opportunities.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        primaryImageOfPage: `${SITE_URL}/contact/opengraph-image`,
        mainEntity: {
            "@type": "ContactPoint",
            contactType: "Business enquiries",
            email: PERSON.email,
            availableLanguage: ["English", "Ukrainian"],
            areaServed: "Worldwide",
        },
    },
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
    ]),
]);

const ContactPage = () => {
    return (
        <>
            <JsonLd data={contactSchema} />
            <ContactContent />
        </>
    );
};

export default ContactPage;

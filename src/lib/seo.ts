export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ruslan-dev.com";

export const PERSON = {
  name: "Ruslan Kolibabchuk",
  givenName: "Ruslan",
  familyName: "Kolibabchuk",
  jobTitle: "Senior Frontend Developer",
  email: "ruslan.kolibabchuk@gmail.com",
  country: "Ukraine",
  countryCode: "UA",
  twitterHandle: "@r_kodev",
  sameAs: [
    "https://www.linkedin.com/in/ruslan-kolibabchuk/",
    "https://x.com/r_kodev/",
    "https://www.facebook.com/ruslan.kolibabcuk/",
  ],
  knowsAbout: [
    "Frontend Development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "GraphQL",
    "Node.js",
    "PHP",
    "Laravel",
    "WordPress Development",
    "Headless CMS",
    "E-commerce Development",
    "Cypress",
    "Web Performance Optimization",
    "Responsive Web Design",
    "Web Accessibility",
  ],
} as const;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON.name,
  givenName: PERSON.givenName,
  familyName: PERSON.familyName,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  email: `mailto:${PERSON.email}`,
  jobTitle: PERSON.jobTitle,
  description:
    "Senior Frontend Developer with 12+ years of experience building fast, maintainable web applications with React, Next.js and TypeScript.",
  address: {
    "@type": "PostalAddress",
    addressCountry: PERSON.countryCode,
  },
  nationality: {
    "@type": "Country",
    name: PERSON.country,
  },
  worksFor: {
    "@type": "Organization",
    name: "Svitla Systems",
  },
  alumniOf: [
    { "@type": "Organization", name: "Hero Teams" },
    { "@type": "Organization", name: "Loud & Clear" },
  ],
  knowsLanguage: [
    { "@type": "Language", name: "Ukrainian" },
    { "@type": "Language", name: "English" },
  ],
  knowsAbout: [...PERSON.knowsAbout],
  sameAs: [...PERSON.sameAs],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: `${PERSON.name} — ${PERSON.jobTitle}`,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: `${SITE_URL}${crumb.path}`,
  })),
});

export const graph = (nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ruslan-dev.com";

export const PERSON = {
  name: "Ruslan Kolibabchuk",
  givenName: "Ruslan",
  familyName: "Kolibabchuk",
  jobTitle: "Senior PHP & WordPress Developer",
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
    "PHP",
    "PHP 8",
    "WordPress Development",
    "WordPress Plugin Development",
    "WordPress Theme Development",
    "Gutenberg Blocks",
    "Advanced Custom Fields",
    "WooCommerce",
    "Laravel",
    "MySQL",
    "Composer",
    "Legacy PHP Modernization",
    "Full-Stack Development",
    "Frontend Development",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "GraphQL",
    "WPGraphQL",
    "Node.js",
    "Express",
    "CodeIgniter",
    "Headless WordPress",
    "Headless CMS",
    "PrestaShop",
    "E-commerce Development",
    "Cypress",
    "Jest",
    "React Testing Library",
    "Test Automation",
    "Web Performance Optimization",
    "Core Web Vitals",
    "Tailwind CSS",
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
    "Senior PHP and WordPress developer from Ukraine with 15 years of experience: custom WordPress themes and plugins, WooCommerce, Laravel APIs and React/Next.js frontends, working remotely with US and EU clients.",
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

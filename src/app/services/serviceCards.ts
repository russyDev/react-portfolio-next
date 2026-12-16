export type ServiceCategory = "ai" | "php" | "wp" | "js" | "qa";

export type ServiceCard = {
  slug?: string;
  category: ServiceCategory;
  tag: string;
  title: string;
  text: string;
};

export const serviceFilters: { id: ServiceCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI" },
  { id: "php", label: "PHP & Laravel" },
  { id: "wp", label: "WordPress" },
  { id: "js", label: "React & Next.js" },
  { id: "qa", label: "Performance & QA" },
];

export const serviceCards: ServiceCard[] = [
  { category: "ai", tag: "New", title: "AI features & integrations", text: "Semantic search, RAG over your content and LLM-powered admin tools for WordPress and Laravel." },
  { slug: "wordpress-to-nextjs-migration", category: "js", tag: "Migration", title: "WordPress to Next.js", text: "Route-by-route rollout with a full redirect map. Rankings intact." },
  { slug: "php-development", category: "php", tag: "PHP", title: "PHP development", text: "Custom PHP apps, legacy takeovers and PHP 7 to 8 upgrades." },
  { slug: "wordpress-development", category: "wp", tag: "WordPress", title: "WordPress development", text: "Block themes and Gutenberg blocks editors enjoy using." },
  { slug: "wordpress-plugin-development", category: "wp", tag: "WordPress", title: "Plugin development", text: "One custom plugin in place of a pile of off-the-shelf ones." },
  { slug: "woocommerce-development", category: "wp", tag: "WooCommerce", title: "WooCommerce development", text: "Stores, checkout customisation, HPOS and integrations." },
  { slug: "laravel-php-development", category: "php", tag: "Laravel", title: "Laravel development", text: "APIs, admin panels and back-office tools on modern Laravel." },
  { slug: "nextjs-development", category: "js", tag: "Next.js", title: "Next.js development", text: "Fast, SEO-safe React front ends with server rendering." },
  { slug: "react-development", category: "js", tag: "React", title: "React development", text: "Component libraries, dashboards and interactive UIs." },
  { slug: "headless-wordpress-development", category: "js", tag: "Headless", title: "Headless WordPress", text: "WordPress as the CMS via WPGraphQL, Next.js on the front." },
  { slug: "web-performance-optimization", category: "qa", tag: "Performance", title: "Web performance", text: "Core Web Vitals, caching, queries and image pipelines." },
  { slug: "ecommerce-development", category: "wp", tag: "E-commerce", title: "E-commerce development", text: "PrestaShop, WordPress commerce and headless storefronts." },
  { slug: "test-automation", category: "qa", tag: "Cypress · Jest", title: "Test automation", text: "E2E and unit suites that make AI-assisted changes safe." },
];

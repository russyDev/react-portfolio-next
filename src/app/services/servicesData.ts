export type Service = {
  title: string;
  desc: string;
  tags: string[];
};

export const services: Service[] = [
  {
    title: "Frontend Development",
    desc: "Modern, scalable and responsive user interfaces built with the latest frontend technologies. Pixel-accurate implementation, accessibility baked in, and performance budgets that keep your pages fast on any device.",
    tags: ["React", "Next.js", "TypeScript", "TailwindCSS", "accessibility"],
  },
  {
    title: "Backend Development",
    desc: "Robust and secure backend solutions — RESTful APIs and server-side applications with a strong focus on performance, scalability and clean architecture.",
    tags: ["Node.js", "REST", "GraphQL", "PHP", "security"],
  },
  {
    title: "Full-Stack Development",
    desc: "Frontend and backend expertise combined into complete end-to-end solutions. One person owning the whole product means fewer handoffs, faster decisions and a codebase that fits together.",
    tags: ["architecture", "end-to-end", "deployment"],
  },
  {
    title: "Testing & Quality Assurance",
    desc: "Automated and manual testing strategies that make software reliable and robust. E2E coverage with Cypress, unit tests where they matter, and CI pipelines that catch regressions before your users do.",
    tags: ["Cypress", "e2e", "unit tests", "CI"],
  },
  {
    title: "Tools & Workflow",
    desc: "Streamlined development processes with modern tools and practices — efficient collaboration and continuous delivery in both small and large teams.",
    tags: ["Git", "Webpack", "CI/CD", "code review"],
  },
  {
    title: "CMS & E-commerce",
    desc: "Content management systems and e-commerce platforms developed and customized to your exact requirements — seamless user experiences that are easy for your team to manage.",
    tags: ["WordPress", "headless CMS", "WooCommerce", "SEO"],
  },
];

export type ServiceSection = {
  heading: string;
  body: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type Service = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  desc: string;
  intro: string;
  deliverables: string[];
  sections: ServiceSection[];
  faq: ServiceFaq[];
  tags: string[];
  related: string[];
  ogEyebrow: string;
  ogSubtitle: string;
};

export const services: Service[] = [
  {
    slug: "php-development",
    title: "PHP Development",
    h1: "Custom PHP Development Services",
    metaTitle: "Hire a Senior PHP Developer — Custom PHP Development Services",
    metaDescription:
      "Senior PHP developer with 15 years of experience: custom PHP 8 applications, APIs, legacy code modernization and PHP version upgrades. Remote from Ukraine, working with US and EU teams.",
    keywords: [
      "hire PHP developer",
      "senior PHP developer",
      "freelance PHP developer",
      "remote PHP developer",
      "PHP developer Ukraine",
      "custom PHP development services",
      "PHP 8 upgrade",
      "legacy PHP modernization",
      "offshore PHP developer for US companies",
    ],
    desc:
      "Custom PHP applications, APIs and integrations — plus upgrades and refactoring for legacy PHP code that still runs the business.",
    intro:
      "I have been writing PHP since 2011 — WordPress themes and plugins first, then CodeIgniter applications, then Laravel APIs. That is long enough to have worked on PHP from every era: procedural scripts with SQL in the templates, home-grown MVC frameworks, and modern typed PHP 8 with Composer and strict types. Most of the PHP work I get today falls into two buckets: building something new that should be maintainable for years, and taking over an existing PHP codebase that works but nobody on the team wants to touch any more.",
    deliverables: [
      "Custom PHP 8 applications structured with Composer, PSR autoloading and clear layers",
      "REST APIs and third-party integrations: payments, CRMs, email, shipping, internal tools",
      "PHP version upgrades (7.x to 8.x) with deprecations fixed before they become outages",
      "Refactoring of legacy and procedural PHP into testable, modular code — incrementally",
      "Database work: MySQL schema design, query optimization, safe data migrations",
      "Code audits with a written report: security, performance and maintainability risks",
    ],
    sections: [
      {
        heading: "Modern PHP is a different language",
        body:
          "PHP 8 has typed properties, enums, readonly classes, match expressions and a JIT. A codebase written to take advantage of that — strict types, value objects, dependency injection — is as pleasant to maintain as anything in the JavaScript world. When I build new PHP I write it that way, and when the project calls for a framework I reach for [Laravel](/services/laravel-php-development) rather than reinventing routing and queues.",
      },
      {
        heading: "Taking over a PHP codebase nobody wants to touch",
        body:
          "A lot of US companies run on PHP written years ago by a developer or agency that has since moved on. It works, it makes money, and every change feels risky. I start by getting it under version control, into a reproducible local environment and behind a deployment process that is not FTP. Then I add tests around the parts that matter and refactor in small, shippable steps. No rewrite fantasy — just a codebase that gets safer to change every week.",
      },
      {
        heading: "PHP upgrades before your host forces them",
        body:
          "Hosting providers retire old PHP versions on their own schedule, and an application stuck on PHP 7.4 is one control-panel update away from a white screen. I run static analysis to find incompatibilities, fix deprecations, update dependencies, and verify the upgrade on staging against real traffic patterns. The same applies to [WordPress sites](/services/wordpress-development) carrying old plugins and themes.",
      },
    ],
    faq: [
      {
        question: "Do you work with plain PHP, or only frameworks?",
        answer:
          "Both. Laravel is my default for new applications, but I regularly work in plain PHP, CodeIgniter, WordPress and custom in-house frameworks. The goal is to improve what you have, not to force a framework onto it.",
      },
      {
        question: "Can you upgrade our application to PHP 8?",
        answer:
          "Yes. I audit the codebase and its dependencies for incompatibilities, fix them on a branch, and test on a staging environment before switching production. Most upgrades are a matter of days to a couple of weeks, depending on how many outdated dependencies are involved.",
      },
      {
        question: "Why hire a PHP developer from Ukraine?",
        answer:
          "You get senior-level experience — fifteen years of shipping PHP for agencies and product teams — at a rate that is usually well below a comparable US contractor, with fluent English and working hours that overlap with the US business day. I explain the practical details on the [hire a PHP developer](/hire-php-developer) page.",
      },
      {
        question: "Can you also build the frontend?",
        answer:
          "Yes. I am a full-stack developer: the PHP backend and a React or Next.js frontend, or a server-rendered PHP frontend if that suits the project better. One person owning both sides means fewer handoffs.",
      },
    ],
    tags: ["PHP 8", "Composer", "MySQL", "REST API", "legacy modernization", "PHP upgrades"],
    related: ["laravel-php-development", "wordpress-development", "wordpress-plugin-development"],
    ogEyebrow: "PHP",
    ogSubtitle: "Custom PHP 8 applications, APIs and legacy modernization.",
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    h1: "Custom WordPress Development Services",
    metaTitle: "Hire a WordPress Developer — Custom Themes, Blocks & Maintenance",
    metaDescription:
      "Senior WordPress developer since 2011: custom themes, Gutenberg blocks, ACF, performance, security and maintenance. Remote WordPress developer from Ukraine for US agencies and businesses.",
    keywords: [
      "hire WordPress developer",
      "custom WordPress development",
      "senior WordPress developer",
      "freelance WordPress developer",
      "WordPress developer Ukraine",
      "custom WordPress theme development",
      "Gutenberg block development",
      "ACF developer",
      "WordPress maintenance services",
      "white label WordPress developer for agencies",
    ],
    desc:
      "Custom WordPress themes, Gutenberg blocks and ACF builds that editors enjoy using — plus speed, security and ongoing maintenance.",
    intro:
      "WordPress was where my career started in 2011, and I have been building with it ever since — custom themes and plugins for agencies and their clients, then headless setups where WordPress feeds a Next.js frontend. What I bring to a WordPress project is the thing most WordPress sites are missing: a developer's discipline. Version control, a staging environment, a theme built from components rather than page-builder soup, and no plugin installed without asking what it costs in speed and security.",
    deliverables: [
      "Custom WordPress themes built from your design — no bloated multipurpose theme underneath",
      "Custom Gutenberg blocks and ACF field groups that make editing safe and predictable",
      "Custom post types, taxonomies and content models shaped around your business",
      "Speed optimization: Core Web Vitals, caching, image delivery, plugin cleanup",
      "Security hardening, updates and backups as an ongoing maintenance plan",
      "White-label development for US agencies that need a reliable senior WordPress developer",
    ],
    sections: [
      {
        heading: "Themes built for editors, not just for launch day",
        body:
          "A WordPress site lives or dies on how it feels to edit six months after launch. I build themes from a set of reusable blocks with sensible ACF fields, so your marketing team can assemble new pages without breaking the layout or calling a developer. The design stays consistent because the editor only offers options that actually work.",
      },
      {
        heading: "Fast WordPress is possible",
        body:
          "WordPress is not slow — the average WordPress site is slow, because of a heavy page builder, thirty plugins and an uncompressed hero image. I profile the site on real user data, remove what is not earning its place, and fix the [LCP, INP and CLS issues](/services/web-performance-optimization) at their cause. When a site genuinely outgrows a classic theme, [headless WordPress with Next.js](/services/headless-wordpress-development) is the next step.",
      },
      {
        heading: "A white-label partner for agencies",
        body:
          "Many of my long-term WordPress clients are agencies. I spent five years at a web agency building custom WordPress themes and plugins for its clients, so I know the rhythm: tight deadlines, design handoffs from Figma, client feedback rounds and sites that must be handed over cleanly. I can work under your brand, inside your project management tools, and in your Slack.",
      },
    ],
    faq: [
      {
        question: "Do you use page builders like Elementor?",
        answer:
          "I can work on existing Elementor or Divi sites, but for new builds I recommend custom Gutenberg blocks or ACF-based templates. They are faster, easier to maintain, and do not lock your content into a builder's shortcode format.",
      },
      {
        question: "Can you take over and fix an existing WordPress site?",
        answer:
          "Yes, and it is one of the most common requests. I audit the theme, plugins, hosting and performance, give you a prioritized list of problems, and fix them in order of business impact — without taking the site offline.",
      },
      {
        question: "Do you offer WordPress maintenance?",
        answer:
          "Yes: core, theme and plugin updates tested on staging first, backups, uptime and security monitoring, plus a block of development hours each month for small changes. It is the cheapest insurance a WordPress business site can buy.",
      },
      {
        question: "Do you work with agencies in the US?",
        answer:
          "Yes. I work white-label with agencies, overlapping with the US business day for calls and stand-ups, and communicate in English via Slack, email and video calls.",
      },
    ],
    tags: ["WordPress", "custom themes", "Gutenberg", "ACF", "maintenance", "white label"],
    related: ["wordpress-plugin-development", "woocommerce-development", "headless-wordpress-development"],
    ogEyebrow: "WordPress",
    ogSubtitle: "Custom themes, Gutenberg blocks and ACF — built by a WordPress developer since 2011.",
  },
  {
    slug: "wordpress-plugin-development",
    title: "WordPress Plugin Development",
    h1: "Custom WordPress Plugin Development",
    metaTitle: "Custom WordPress Plugin Development — Hire a WordPress Plugin Developer",
    metaDescription:
      "Custom WordPress plugins built to WordPress coding standards: integrations with CRMs and APIs, custom admin tools, WooCommerce extensions and fixes for plugins that broke after an update.",
    keywords: [
      "custom WordPress plugin development",
      "WordPress plugin developer",
      "hire WordPress plugin developer",
      "WordPress API integration",
      "WordPress custom admin dashboard",
      "fix WordPress plugin",
      "WordPress REST API development",
      "WooCommerce extension development",
    ],
    desc:
      "Custom plugins for the features no off-the-shelf plugin gets quite right — API integrations, admin tools and business logic done properly.",
    intro:
      "Every WordPress business eventually hits the feature that no plugin in the directory quite covers. The usual workaround is stacking three plugins and a snippet from a forum, which works until the next update. A small custom plugin, written for exactly your workflow, is often cheaper over a year than the licences it replaces — and it does not break when a vendor changes direction. I have been writing WordPress plugins since 2011, from small utilities to integrations that sync thousands of records with external systems.",
    deliverables: [
      "Custom plugins following WordPress coding standards, with hooks instead of core edits",
      "Integrations with CRMs, ERPs, marketing tools and payment providers via their APIs",
      "Custom admin screens, settings pages and reports for your team",
      "Custom REST API endpoints and WPGraphQL extensions for headless and mobile clients",
      "Background processing with WP-Cron or Action Scheduler for heavy or scheduled jobs",
      "Rescue work: fixing, securing or replacing abandoned and conflicting plugins",
    ],
    sections: [
      {
        heading: "Built the WordPress way",
        body:
          "A good plugin plays well with everything else on the site. That means actions and filters instead of edits to core or the theme, capability checks on every admin action, nonces on every form, escaped output and prepared queries. Those are the habits that separate a plugin you can update safely from one that becomes a security incident.",
      },
      {
        heading: "Integrations that survive bad days",
        body:
          "External APIs time out, rate-limit and change. A plugin that syncs orders to a CRM or leads to HubSpot has to queue work, retry failures, log what happened and alert someone when it cannot recover. I design for the failure cases first, because those are what the business actually notices. Need the store side too? See [WooCommerce development](/services/woocommerce-development).",
      },
      {
        heading: "When a plugin broke after an update",
        body:
          "A common call: a plugin was abandoned by its author, a PHP or WordPress update broke it, and the site depends on it. I diagnose the failure, patch it so the site is stable, and then recommend whether to maintain a fork, replace it with a maintained alternative, or rewrite the small part you actually use as a lean custom plugin. The underlying [PHP upgrade work](/services/php-development) is often part of the same job.",
      },
    ],
    faq: [
      {
        question: "Who owns the plugin code?",
        answer:
          "You do. The code is delivered in your repository, documented, and yours to modify or hand to another developer. No licence keys or lock-in.",
      },
      {
        question: "Can you extend an existing commercial plugin?",
        answer:
          "Usually yes, through the hooks and APIs the plugin exposes, without editing its files — so it stays updatable. If the plugin offers no extension points, I will tell you what the realistic options are.",
      },
      {
        question: "How much does a custom plugin cost?",
        answer:
          "It depends on scope. A focused plugin with a settings page and one integration is typically a few days of work; a plugin with custom data models, admin reports and several integrations is measured in weeks. I give a fixed written estimate after a short scoping call.",
      },
    ],
    tags: ["WordPress plugins", "PHP", "REST API", "WPGraphQL", "integrations", "WP-CLI"],
    related: ["wordpress-development", "woocommerce-development", "php-development"],
    ogEyebrow: "WordPress plugins",
    ogSubtitle: "Custom plugins and integrations built to WordPress standards.",
  },
  {
    slug: "woocommerce-development",
    title: "WooCommerce Development",
    h1: "WooCommerce Development Services",
    metaTitle: "WooCommerce Development Services — Hire a WooCommerce Developer",
    metaDescription:
      "WooCommerce developer for custom stores, checkout customization, payment and shipping integrations, performance fixes and custom extensions. Senior PHP and WordPress developer since 2011.",
    keywords: [
      "WooCommerce development services",
      "hire WooCommerce developer",
      "WooCommerce developer",
      "WooCommerce customization",
      "WooCommerce checkout customization",
      "WooCommerce speed optimization",
      "custom WooCommerce plugin",
      "WooCommerce payment gateway integration",
    ],
    desc:
      "Custom WooCommerce stores, checkout and product customization, integrations and speed fixes for catalogues that have outgrown their theme.",
    intro:
      "WooCommerce runs a huge share of online stores because it is flexible and it lives inside WordPress, where your content already is. That flexibility is also its trap: after a few years most stores carry a dozen extensions fighting over the checkout, a theme that loads every script on every page, and an order table that makes the admin crawl. I build and fix WooCommerce stores with the same rules as any other PHP application — custom code where it pays off, extensions only where they earn their place, and performance measured rather than assumed.",
    deliverables: [
      "Custom WooCommerce themes and product, category and cart templates",
      "Checkout customization: fields, steps, upsells, B2B pricing and validation",
      "Payment, shipping, tax, ERP and inventory integrations",
      "Custom WooCommerce extensions using hooks, not edits to core plugin files",
      "Store speed optimization: catalogue queries, HPOS, caching, script cleanup",
      "Product schema markup and SEO foundations for category and product pages",
    ],
    sections: [
      {
        heading: "The checkout is where money is lost",
        body:
          "Every unnecessary field, slow AJAX refresh and surprise shipping cost at checkout loses customers who had already decided to buy. I customize the checkout through WooCommerce hooks and blocks — removing friction, adding what your business genuinely needs, and keeping it updatable. Anything with custom business logic is packaged as a [custom plugin](/services/wordpress-plugin-development) rather than dumped into functions.php.",
      },
      {
        heading: "Stores that stay fast at real product counts",
        body:
          "A store that was quick with fifty products can grind with five thousand. Slow category filters, uncached cart fragments and heavy admin order screens are the usual suspects. I profile queries, move to high-performance order storage where it makes sense, and fix the [Core Web Vitals](/services/web-performance-optimization) on the pages where customers browse.",
      },
      {
        heading: "Headless when the theme is the limit",
        body:
          "For stores with serious traffic or a design a theme cannot express, a headless storefront in Next.js can sit in front of WooCommerce while it keeps handling orders, payments and stock. It is a real gain in the right situation and overkill in many others — the broader trade-offs are on the [e-commerce development](/services/ecommerce-development) page.",
      },
    ],
    faq: [
      {
        question: "Can you fix a slow WooCommerce store without rebuilding it?",
        answer:
          "Almost always. Most of the slowness comes from a few sources — extensions, uncached queries, theme scripts and images — that can be fixed on the existing store. A rebuild is a last resort.",
      },
      {
        question: "Can you integrate a payment provider or ERP that has no plugin?",
        answer:
          "Yes. I build the integration as a custom extension against the provider's API, with logging and retries, so failures are visible and recoverable instead of silently losing orders.",
      },
      {
        question: "Do you work on WooCommerce subscriptions and B2B stores?",
        answer:
          "Yes — subscription flows, role-based and wholesale pricing, quote requests, minimum order rules and custom approval steps are all common WooCommerce customization work.",
      },
    ],
    tags: ["WooCommerce", "WordPress", "PHP", "checkout", "payment gateways", "HPOS"],
    related: ["wordpress-plugin-development", "ecommerce-development", "wordpress-development"],
    ogEyebrow: "WooCommerce",
    ogSubtitle: "Custom stores, smoother checkouts and integrations that do not lose orders.",
  },
  {
    slug: "laravel-php-development",
    title: "Laravel Development",
    h1: "Laravel Development Services — APIs & Backends",
    metaTitle: "Hire a Laravel Developer — Laravel API & Backend Development",
    metaDescription:
      "Backend development in Laravel and PHP: REST and GraphQL APIs, database design, integrations and legacy modernization — including CodeIgniter applications that need a way forward.",
    keywords: [
      "Laravel development services",
      "PHP backend development",
      "hire Laravel developer",
      "Laravel developer Ukraine",
      "remote Laravel developer",
      "Laravel API development",
      "CodeIgniter to Laravel migration",
      "REST API development",
      "GraphQL API development",
    ],
    desc:
      "Laravel and PHP backends — REST and GraphQL APIs, database design, third-party integrations, and a path forward for legacy applications.",
    intro:
      "PHP pays a lot of bills and runs a lot of businesses, and a well-structured Laravel application is a genuinely pleasant thing to work in. I build backends where the domain logic lives in the domain rather than in controllers, where the database schema was designed rather than accumulated, and where the API contract is something a frontend team can rely on. I also take on the less glamorous version of this: CodeIgniter and legacy PHP applications that still work but nobody wants to touch.",
    deliverables: [
      "Laravel applications with domain logic out of controllers and into services",
      "REST or GraphQL APIs with versioning, validation and error contracts a client can trust",
      "Database schema design and migrations, including indexing for the queries you actually run",
      "Authentication, authorization and role handling that survives audit",
      "Third-party integrations: payments, email, storage, external APIs",
      "Legacy modernization paths for CodeIgniter and older PHP without a full rewrite",
    ],
    sections: [
      {
        heading: "APIs the frontend can rely on",
        body:
          "Most friction between frontend and backend teams comes from contracts that change silently. I define response shapes and error formats up front, validate at the boundary, and version anything public. Being full-stack — the [React frontend](/services/react-development) as well as the API behind it — means I have been on the receiving end of the alternative often enough to care.",
      },
      {
        heading: "Legacy PHP without the rewrite fantasy",
        body:
          "A ten-year-old CodeIgniter application that processes real orders is not going to be rewritten in one go, whatever the plan says. The realistic path is strangling it gradually — new features in a modern Laravel service, old routes moved across one at a time, both running side by side until the old one is empty — with [regression tests](/services/test-automation) proving each moved route still behaves. Less dramatic, far more likely to finish.",
      },
      {
        heading: "Databases designed, not accumulated",
        body:
          "Schema problems are the most expensive kind to fix late, because data has already accumulated in whatever shape you allowed. I would rather spend a day on the schema and the indexes at the start than a week on query optimization once the table has millions of rows.",
      },
    ],
    faq: [
      {
        question: "Do you work with legacy PHP that is not Laravel?",
        answer:
          "Yes. CodeIgniter, older custom PHP, and applications where the framework is essentially whatever the previous developer invented. I audit it, get it under version control and into a sane deployment pipeline, and then we talk about modernization.",
      },
      {
        question: "Can you build both the API and the frontend that consumes it?",
        answer:
          "That is the usual arrangement. One person owning both sides means the API is shaped by what the frontend actually needs, and there is nobody to blame when something does not line up.",
      },
      {
        question: "REST or GraphQL?",
        answer:
          "REST for straightforward resource access and public APIs. GraphQL when clients need wildly different slices of the same data — content-heavy frontends being the classic case. I will recommend one and explain why rather than defaulting to whichever is fashionable.",
      },
    ],
    tags: ["Laravel", "PHP", "Node.js", "REST", "GraphQL", "CodeIgniter"],
    related: ["php-development", "wordpress-plugin-development", "react-development"],
    ogEyebrow: "Backend",
    ogSubtitle: "Laravel, PHP and Node APIs with contracts you can rely on.",
  },
  {
    slug: "nextjs-development",
    title: "Next.js Development",
    h1: "Next.js Development Services",
    metaTitle: "Next.js Development Services — Hire a Next.js Developer",
    metaDescription:
      "Freelance Next.js developer with 15 years of web experience. App Router, Server Components, SSR, SSG and ISR — production applications that load fast and stay cheap to host.",
    keywords: [
      "Next.js development services",
      "hire Next.js developer",
      "freelance Next.js developer",
      "Next.js App Router developer",
      "React Server Components",
      "Next.js SSR SSG ISR",
      "Next.js consultant",
    ],
    desc:
      "Production Next.js applications on the App Router — Server Components, streaming, ISR and caching strategies that keep pages fast and hosting bills predictable.",
    intro:
      "Most Next.js projects I inherit are not slow because of Next.js — they are slow because everything became a client component, every request refetched, and nothing was cached. I build Next.js applications the other way around: server-first, with rendering decided per route rather than per habit. Static where content rarely changes, ISR where it changes on a schedule, dynamic only where the request genuinely differs per user.",
    deliverables: [
      "App Router architecture with a rendering strategy chosen route by route",
      "Server Components by default, client components only where interaction demands them",
      "Data fetching with explicit caching and revalidation, not accidental defaults",
      "Route handlers and Server Actions for mutations, with proper validation",
      "SEO foundations: generated metadata, sitemap, robots, JSON-LD structured data",
      "Deployment on Vercel with preview environments and Core Web Vitals under budget",
    ],
    sections: [
      {
        heading: "Rendering decided per route, not per project",
        body:
          "A marketing page, a dashboard and a product listing have nothing in common in how they should be rendered. I map every route to a strategy up front — static, incrementally regenerated, or dynamic — and document why. That single decision usually does more for perceived speed than any amount of [bundle shaving and performance optimization](/services/web-performance-optimization) afterwards.",
      },
      {
        heading: "Caching you can reason about",
        body:
          "Next.js caching is powerful and easy to get wrong in ways that only show up in production. I set explicit revalidation and cache tags, so content updates land when they should and nothing serves stale data by accident. When something does go stale, there is a documented way to invalidate it rather than a redeploy.",
      },
      {
        heading: "Working with what you already have",
        body:
          "Plenty of the Next.js work I take on is not greenfield. It is an existing app on the Pages Router, a [WordPress site being replatformed](/services/wordpress-to-nextjs-migration), or a half-finished App Router migration where the previous team left mid-refactor. I audit first, deliver a written list of what is costing you performance and maintainability, then migrate incrementally so the site keeps shipping the whole time.",
      },
    ],
    faq: [
      {
        question: "Can you migrate an existing app from the Pages Router to the App Router?",
        answer:
          "Yes, and incrementally — both routers can coexist while the migration runs, so there is no big-bang release. I usually start with the routes that benefit most from Server Components, prove the pattern, then move the rest.",
      },
      {
        question: "Do you work only with Vercel hosting?",
        answer:
          "Vercel is where Next.js works with the least friction, and it is my default recommendation. But I have deployed Next.js to self-hosted Node and Docker setups too. If you already have infrastructure, I will work with it rather than push you to move.",
      },
      {
        question: "How long does a typical Next.js project take?",
        answer:
          "A focused marketing site with a CMS behind it is usually three to five weeks. A full application with authentication, dashboards and integrations is measured in months. After a scoping call I give you a written estimate with the assumptions spelled out.",
      },
    ],
    tags: ["Next.js", "App Router", "Server Components", "ISR", "TypeScript", "Vercel"],
    related: ["react-development", "headless-wordpress-development", "web-performance-optimization"],
    ogEyebrow: "Next.js",
    ogSubtitle: "App Router, Server Components, ISR and caching done deliberately.",
  },
  {
    slug: "react-development",
    title: "React Development",
    h1: "React Development Services",
    metaTitle: "React Development Services — Hire a Freelance React Developer",
    metaDescription:
      "Freelance React developer building maintainable React 18/19 applications with TypeScript — component architecture, state management, accessibility and test coverage that survives handover.",
    keywords: [
      "React development services",
      "hire React developer",
      "freelance React developer",
      "React 19 developer",
      "React TypeScript developer",
      "React consultant",
      "custom React application development",
    ],
    desc:
      "React 18/19 applications with TypeScript — component architecture, state that stays predictable, accessibility built in rather than retrofitted.",
    intro:
      "I have been writing React since class components were the only option, which mostly means I have seen every way an application becomes unmaintainable. The pattern is always the same: state scattered across contexts nobody can trace, components that do four things, effects firing in orders nobody intended. I build React applications that a different developer can pick up in a week — clear component boundaries, state kept as close to where it is used as possible, and TypeScript doing real work instead of decorating the code with `any`.",
    deliverables: [
      "Component architecture with clear boundaries and no prop drilling through six layers",
      "TypeScript types that actually constrain — discriminated unions, no escape hatches",
      "State management sized to the problem, not a Redux store for three booleans",
      "Accessible components: keyboard navigation, focus management, correct ARIA",
      "Test coverage with React Testing Library and Jest where it prevents regressions",
      "Documented patterns so your team can extend the codebase without me",
    ],
    sections: [
      {
        heading: "State management sized to the problem",
        body:
          "Not every application needs a global store. Most need server state handled properly, a small amount of URL state, and local component state for the rest. I pick the lightest tool that solves your actual problem, and I will tell you when the answer is that you do not need another dependency.",
      },
      {
        heading: "Accessibility from the first component",
        body:
          "Retrofitting accessibility costs several times what building it in costs. Focus traps in modals, keyboard paths through every interactive element, form labels that screen readers announce correctly — these are decisions made when the component is written, not in an audit six months later.",
      },
      {
        heading: "Rescuing codebases that grew too fast",
        body:
          "A lot of my React work starts with an application that shipped fast, grew, and is now expensive to change. I audit it, quantify what is actually hurting — [render cascades and wasted re-renders](/services/web-performance-optimization), duplicated logic, untyped boundaries — and then refactor in slices that ship independently, each one landing behind [tests that catch the regression](/services/test-automation). No three-month rewrite where nothing is released.",
      },
    ],
    faq: [
      {
        question: "Do you work with existing React codebases or only new projects?",
        answer:
          "Both, and honestly most of my work is existing codebases. Joining a running product, auditing it, fixing what hurts and modernizing gradually is a large part of what fifteen years gets you.",
      },
      {
        question: "Which state management do you recommend?",
        answer:
          "It depends on what the state is. Server data belongs in a data-fetching layer, not a global store. Navigation state often belongs in the URL. For genuinely global client state I keep it minimal. I would rather explain the tradeoff than hand you a default answer.",
      },
      {
        question: "Can you also handle the backend?",
        answer:
          "Yes — Node.js and Express, or PHP and Laravel, plus REST and GraphQL APIs. Being full-stack means fewer handoffs and no arguments about where a bug lives.",
      },
    ],
    tags: ["React 19", "TypeScript", "Testing Library", "accessibility", "Vue.js", "state management"],
    related: ["nextjs-development", "test-automation", "web-performance-optimization"],
    ogEyebrow: "React",
    ogSubtitle: "Maintainable React 18/19 with TypeScript, tests and accessibility.",
  },
  {
    slug: "headless-wordpress-development",
    title: "Headless WordPress",
    h1: "Headless WordPress Development with Next.js",
    metaTitle: "Headless WordPress Development — Next.js & WPGraphQL",
    metaDescription:
      "Headless WordPress builds using WPGraphQL and Next.js: your editors keep the WordPress admin they know, your visitors get a fast static frontend with ISR.",
    keywords: [
      "headless WordPress development",
      "WordPress Next.js frontend",
      "WPGraphQL developer",
      "headless CMS development",
      "decoupled WordPress",
      "WordPress REST API Next.js",
      "hire headless WordPress developer",
    ],
    desc:
      "WordPress as a content backend, Next.js as the frontend — editors keep the admin they know, visitors get a statically served site.",
    intro:
      "Headless WordPress is the right answer more often than people expect. Your marketing team already knows the WordPress admin, your content already lives there, and the plugin ecosystem solves problems you would otherwise rebuild. What WordPress is bad at is delivering that content quickly to a browser. So keep the admin, replace the theme layer with Next.js, and pull content through WPGraphQL at build time or on a revalidation schedule.",
    deliverables: [
      "WPGraphQL schema design, including ACF field groups exposed cleanly to the frontend",
      "Next.js frontend consuming content with ISR so publishes go live without a rebuild",
      "Preview mode so editors see drafts on the real frontend before publishing",
      "Menus, taxonomies, media and SEO metadata mapped from WordPress to the frontend",
      "Redirect and permalink parity so existing URLs and rankings survive the switch",
      "Editor documentation, because a headless setup nobody understands gets abandoned",
    ],
    sections: [
      {
        heading: "Editors should not notice the architecture",
        body:
          "The failure mode of headless WordPress is a setup that is technically elegant and miserable to write in. Preview stops working, ACF fields do not map to anything visible, and the team quietly goes back to the old site. I treat the editing experience as part of the deliverable: working previews, sensible field groups, and a written guide for the people who publish.",
      },
      {
        heading: "WPGraphQL over REST, usually",
        body:
          "WPGraphQL lets the [Next.js frontend](/services/nextjs-development) ask for exactly the fields a page needs, which matters when a single post carries dozens of ACF fields. It also makes ACF and custom post types far less painful to consume. Where a project already leans on the REST API I will work with that instead — the point is fewer round trips, not a particular library.",
      },
      {
        heading: "Keeping the SEO you already earned",
        body:
          "The riskiest part of going headless is not the build, it is the switchover, which is why I plan it as a full [WordPress to Next.js migration](/services/wordpress-to-nextjs-migration) in its own right. Permalinks, redirects, canonical tags, structured data and whatever Yoast was emitting all have to be reproduced on the new frontend. I map them explicitly before launch and verify in Search Console afterwards, so traffic does not dip.",
      },
    ],
    faq: [
      {
        question: "Will my editors still use the WordPress admin?",
        answer:
          "Yes — that is most of the point. They write in the same admin with the same ACF fields. What changes is that the public site is served by Next.js instead of a PHP theme, and it is considerably faster.",
      },
      {
        question: "Do drafts and previews still work?",
        answer:
          "They do, once wired up. Next.js draft mode plus an authenticated WPGraphQL query means an editor clicks Preview in WordPress and lands on the real frontend rendering the unpublished draft. I consider this non-negotiable in a headless build.",
      },
      {
        question: "What happens to my existing plugins?",
        answer:
          "Admin-side and content-side plugins keep working — ACF, custom post types, editorial workflow. Plugins that inject frontend markup or scripts do not, because there is no theme to inject into. I audit your plugin list before the project starts and tell you which ones need a frontend equivalent.",
      },
      {
        question: "Is headless WordPress worth it for a small site?",
        answer:
          "Often not. If you have a dozen pages and no performance problem, a well-built classic theme is cheaper and simpler. Headless earns its keep when you have real traffic, a content team, and a frontend that needs to do more than a theme comfortably can.",
      },
    ],
    tags: ["WordPress", "WPGraphQL", "Next.js", "ACF", "headless CMS", "ISR"],
    related: ["wordpress-to-nextjs-migration", "nextjs-development", "ecommerce-development"],
    ogEyebrow: "Headless WordPress",
    ogSubtitle: "WPGraphQL content, Next.js frontend, editors keep their admin.",
  },
  {
    slug: "wordpress-to-nextjs-migration",
    title: "WordPress to Next.js Migration",
    h1: "WordPress to Next.js Migration Services",
    metaTitle: "WordPress to Next.js Migration — Without Losing Your Rankings",
    metaDescription:
      "Migrate a WordPress site to Next.js with permalinks, redirects and structured data preserved. Incremental rollout, Search Console verification, no traffic cliff after launch.",
    keywords: [
      "WordPress to Next.js migration",
      "migrate WordPress to React",
      "WordPress replatforming",
      "Next.js migration service",
      "WordPress site speed migration",
      "migrate WordPress without losing SEO",
    ],
    desc:
      "Moving off a slow WordPress theme onto Next.js — with permalinks, redirects and structured data preserved so rankings survive the switch.",
    intro:
      "The question with a WordPress migration is never whether Next.js will be faster. It will be. The question is whether you will still have your organic traffic in month three. Most migrations that go wrong go wrong in exactly the same places: permalinks that changed shape, redirects that were never mapped, structured data that Yoast used to emit and nothing replaced, and pagination or archive URLs that quietly stopped existing. I plan the migration around those risks first and the rebuild second.",
    deliverables: [
      "Full URL inventory from your sitemap, Search Console and server logs before anything moves",
      "Redirect map covering every changed URL, including archives, pagination and attachments",
      "Structured data and metadata parity with what your SEO plugin currently outputs",
      "Content migration through WPGraphQL or the REST API, with media handled properly",
      "Incremental rollout by route section, so you are never one release away from disaster",
      "Post-launch Search Console monitoring and a fix list for anything that regresses",
    ],
    sections: [
      {
        heading: "Inventory before rebuild",
        body:
          "Before a single component is written I pull every URL Google knows about — sitemap, Search Console coverage report, server logs — and classify it: keep, redirect, or retire deliberately. Sites almost always have more indexed URLs than anyone remembers, and the forgotten ones are exactly where traffic leaks after a launch.",
      },
      {
        heading: "Migrate a section at a time",
        body:
          "A full cutover on launch night means every problem arrives simultaneously. I prefer routing one section at a time to the new [Next.js frontend](/services/nextjs-development) — blog first, then landing pages, then the rest — with the old site serving everything else. Problems show up one at a time and in a scope you can reason about.",
      },
      {
        heading: "Measuring whether it worked",
        body:
          "The migration is not finished at deploy. For the following weeks I watch impressions, average position, [Core Web Vitals](/services/web-performance-optimization) and coverage errors in Search Console, and compare against the pre-launch baseline I captured. If something dropped, we find out in days rather than discovering it in a quarterly report.",
      },
    ],
    faq: [
      {
        question: "Will I lose my Google rankings?",
        answer:
          "Not if the migration is planned around URLs and redirects rather than treated as an afterthought. Expect some volatility for two to four weeks while Google recrawls — that is normal. A sustained drop is not, and it is what the redirect map and Search Console monitoring exist to prevent.",
      },
      {
        question: "Can I keep WordPress as the CMS?",
        answer:
          "Yes, and it is usually what I recommend. Going headless keeps your content, editors and workflow in place while replacing only the frontend. Migrating content out of WordPress entirely is a bigger project and only worth it if WordPress itself is the problem.",
      },
      {
        question: "How long does a migration take?",
        answer:
          "For a content site of a few hundred pages, typically four to eight weeks including the inventory work and a staged rollout. Sites with heavy plugin dependencies or e-commerce take longer, because each plugin's frontend behaviour needs an equivalent.",
      },
    ],
    tags: ["WordPress", "Next.js", "redirects", "SEO migration", "WPGraphQL", "Search Console"],
    related: ["headless-wordpress-development", "nextjs-development", "web-performance-optimization"],
    ogEyebrow: "Migration",
    ogSubtitle: "WordPress to Next.js with your rankings intact.",
  },
  {
    slug: "web-performance-optimization",
    title: "Web Performance Optimization",
    h1: "Web Performance Optimization & Core Web Vitals",
    metaTitle: "Web Performance Optimization Services — Core Web Vitals & LCP",
    metaDescription:
      "Fix slow websites and failing Core Web Vitals. Profiling-led optimization of LCP, INP and CLS in React, Next.js and WordPress — measured before and after, on real user data.",
    keywords: [
      "web performance optimization services",
      "Core Web Vitals optimization",
      "improve LCP",
      "fix INP score",
      "website speed optimization",
      "Next.js performance optimization",
      "React performance consultant",
      "PageSpeed Insights optimization",
    ],
    desc:
      "Failing Core Web Vitals fixed at the cause — LCP, INP and CLS profiled on real user data, optimized, and verified after.",
    intro:
      "Almost every performance engagement starts the same way: someone ran PageSpeed Insights, got a red score, and started applying the suggestions from top to bottom. That rarely works, because the tool lists symptoms in the order it found them, not in order of impact. I profile first — real user data from Search Console and field metrics, then traces — and fix the two or three things actually holding your numbers down. Usually it is render-blocking resources, an unoptimized hero image, or a hydration cost nobody measured.",
    deliverables: [
      "Baseline from field data (CrUX, Search Console) rather than a single lab run",
      "Profiling to identify the actual LCP element and the real INP contributors",
      "Image, font and script loading strategy — formats, sizing, priority, preloading",
      "JavaScript reduction: bundle analysis, code splitting, removing what ships unused",
      "Layout shift elimination at the source, not with reserved-space patches",
      "Before and after measurements, plus a written list of what remains and what it would cost",
    ],
    sections: [
      {
        heading: "Field data over lab scores",
        body:
          "A Lighthouse run on your laptop over fibre tells you very little about a user on a mid-range Android phone. Core Web Vitals are assessed on field data, so that is where I start — Search Console's Core Web Vitals report and CrUX, segmented by device. Lab tools are for diagnosing causes once the field data has told us where to look.",
      },
      {
        heading: "The two or three things that matter",
        body:
          "Performance work has severe diminishing returns, whether the site is [WordPress or a Next.js application](/services/nextjs-development). Two or three fixes usually account for most of the available gain, and the remaining forty audit items account for very little. I would rather hand you a short list with measured impact than a long one that keeps you busy without moving the numbers.",
      },
      {
        heading: "Keeping it fast after I leave",
        body:
          "Sites regress, because someone adds a tag manager container or a hero video and nobody notices until the next audit. I set up budgets and monitoring so a regression shows up in [CI](/services/test-automation) or in your dashboard rather than in a ranking drop three months later.",
      },
    ],
    faq: [
      {
        question: "How much faster can you realistically make my site?",
        answer:
          "It depends entirely on what is wrong. Sites that have never been optimized frequently see LCP halve, because the cause is one oversized image or a render-blocking script. Sites that already had attention paid get smaller gains. I will tell you after the audit, before you commit to the work.",
      },
      {
        question: "Do Core Web Vitals actually affect rankings?",
        answer:
          "They are a ranking signal, but a modest one — relevance beats speed. The stronger argument is conversion: slow pages lose users before they see your content. I would not sell performance work purely as an SEO play.",
      },
      {
        question: "Can you optimize a WordPress site, or only React ones?",
        answer:
          "Both. WordPress performance work looks different — plugin bloat, unoptimized queries, theme scripts loading everywhere — but the method is the same: measure, find the real cause, fix that.",
      },
    ],
    tags: ["Core Web Vitals", "LCP", "INP", "Lighthouse", "bundle analysis", "CDN caching"],
    related: ["nextjs-development", "react-development", "wordpress-to-nextjs-migration"],
    ogEyebrow: "Performance",
    ogSubtitle: "LCP, INP and CLS fixed at the cause, measured on real users.",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    h1: "E-commerce Development Services",
    metaTitle: "E-commerce Development Services — PrestaShop & Headless Storefronts",
    metaDescription:
      "E-commerce development and customization: PrestaShop stores, WordPress commerce, and headless storefronts built on Next.js where catalogue speed drives conversion.",
    keywords: [
      "e-commerce development services",
      "PrestaShop developer",
      "headless commerce development",
      "custom online store development",
      "e-commerce site speed",
      "Next.js storefront development",
      "hire e-commerce developer",
    ],
    desc:
      "PrestaShop stores, WordPress commerce and headless Next.js storefronts — catalogues that load fast and checkouts that do not lose people.",
    intro:
      "In e-commerce, performance is not a technical nicety, it is revenue. A catalogue page that takes four seconds on mobile loses people who were ready to buy. I work on the parts of a store where that actually gets decided: catalogue and search rendering, image delivery, and the path from product page to completed checkout. Sometimes that means optimizing the PrestaShop store you already have; sometimes it means putting a Next.js storefront in front of it.",
    deliverables: [
      "PrestaShop customization: modules, themes, catalogue and checkout adjustments",
      "Headless storefronts in Next.js consuming your existing commerce backend",
      "Catalogue and category pages built for speed at real product counts",
      "Product schema markup so listings qualify for rich results in search",
      "Checkout flow work — fewer steps, fewer abandonment points, accessible forms",
      "Payment, shipping and ERP integrations against real APIs",
    ],
    sections: [
      {
        heading: "The catalogue is where you win or lose",
        body:
          "Most stores obsess over the product page and neglect the category and search pages, which is where browsing customers actually spend their time. Those pages have to render dozens of images and filters quickly on a phone. Getting [image formats, sizes and lazy-loading](/services/web-performance-optimization) right there moves conversion more than most redesigns.",
      },
      {
        heading: "Headless when it earns its keep",
        body:
          "A headless storefront gives you a fast, fully controlled [Next.js frontend](/services/nextjs-development) while the commerce backend keeps handling orders, inventory and payments. It is a real gain for stores with traffic and a design that a theme cannot express. It is overkill for a small catalogue running fine on a standard theme, and I will say so.",
      },
      {
        heading: "Structured data that earns rich results",
        body:
          "Product, offer, availability and review markup are how your listings get prices and stock status in the search result itself. That is a click-through difference on queries you already rank for — the cheapest organic win available to a store, and one that is very often simply missing.",
      },
    ],
    faq: [
      {
        question: "Which e-commerce platforms do you work with?",
        answer:
          "PrestaShop and [WooCommerce](/services/woocommerce-development) are where I have the most depth, plus headless setups where a Next.js frontend sits on top of a commerce API. If you are on a platform I have not named, tell me which — the frontend and integration work transfers.",
      },
      {
        question: "Can you improve my store without rebuilding it?",
        answer:
          "Usually yes, and it is the first thing worth trying. Catalogue rendering, image delivery, script bloat and checkout friction can all be addressed on the existing platform. A rebuild is a last resort, not an opening move.",
      },
      {
        question: "Do you handle payment integrations?",
        answer:
          "Yes — payment providers, shipping calculators and ERP or inventory synchronization. This is backend work against documented APIs, with proper handling of the failure cases that only appear in production.",
      },
    ],
    tags: ["PrestaShop", "headless commerce", "Next.js", "product schema", "checkout", "integrations"],
    related: ["woocommerce-development", "headless-wordpress-development", "web-performance-optimization"],
    ogEyebrow: "E-commerce",
    ogSubtitle: "Fast catalogues, clean checkouts, storefronts that convert.",
  },
  {
    slug: "test-automation",
    title: "Test Automation",
    h1: "Test Automation Services for Web Applications",
    metaTitle: "Test Automation Services — Cypress, Jest & React Testing Library",
    metaDescription:
      "End-to-end and unit test automation for web applications: Cypress E2E suites, Jest and React Testing Library coverage, and CI pipelines that catch regressions before users do.",
    keywords: [
      "test automation services",
      "Cypress testing services",
      "hire Cypress developer",
      "React Testing Library",
      "end to end testing service",
      "automated testing consultant",
      "CI pipeline testing",
    ],
    desc:
      "Cypress E2E suites and Jest coverage wired into CI — tests that catch real regressions instead of breaking on every refactor.",
    intro:
      "A test suite that fails randomly is worse than no test suite, because the team learns to ignore red builds. Most suites get there by testing implementation details — asserting on internal state and class names that change every time someone refactors. I write tests against what a user can actually observe, cover the flows where a bug would cost you money, and leave the rest uncovered on purpose. Coverage percentage is not the goal; catching the regressions that matter is.",
    deliverables: [
      "Cypress end-to-end suites covering your critical revenue and signup paths",
      "Unit and component tests with Jest and React Testing Library where they earn their cost",
      "Flake elimination — proper waiting, deterministic fixtures, isolated test data",
      "CI integration so tests gate merges rather than run somewhere nobody looks",
      "A written testing strategy your team can follow after the engagement ends",
      "Coverage of the specific bugs that have already bitten you, as regression tests",
    ],
    sections: [
      {
        heading: "Test what a user does",
        body:
          "Tests that query by role and visible text survive refactors. Tests that reach into [React component internals](/services/react-development) or match generated class names break constantly and teach everyone to distrust the suite. This one distinction accounts for most of the difference between a suite people rely on and one they skip.",
      },
      {
        heading: "Flake is a bug, not a fact of life",
        body:
          "Intermittent failures almost always trace to arbitrary waits, shared test data, or an assertion racing an async update. Each has a fix. I would rather spend the time making twenty tests deterministic than let two hundred flaky ones erode the team's willingness to look at CI.",
      },
      {
        heading: "Coverage where it pays",
        body:
          "[Checkout and payment flows](/services/ecommerce-development), authentication and anything touching data integrity get thorough coverage. A marketing page that changes weekly does not. Deciding this explicitly, in writing, is what keeps a test suite from becoming a maintenance burden larger than the application.",
      },
    ],
    faq: [
      {
        question: "Cypress or Playwright?",
        answer:
          "Cypress is where my depth is and it remains an excellent choice, particularly for its debugging experience. Playwright has real advantages in cross-browser and parallelization. If you already have a suite in one of them, I would keep it rather than migrate for its own sake.",
      },
      {
        question: "What coverage percentage should we aim for?",
        answer:
          "I do not target a percentage. A suite at forty percent covering every checkout path is worth far more than eighty percent achieved by testing getters. I would rather agree with you on which flows must never break and cover those properly.",
      },
      {
        question: "Can you fix our existing flaky test suite?",
        answer:
          "Yes, and it is a common request. I triage which tests fail intermittently, trace each to its cause, and fix the underlying race or shared-state problem. Tests that test nothing useful get deleted rather than repaired.",
      },
    ],
    tags: ["Cypress", "Jest", "React Testing Library", "E2E", "CI/CD", "Enzyme"],
    related: ["react-development", "nextjs-development", "laravel-php-development"],
    ogEyebrow: "Testing",
    ogSubtitle: "Cypress and Jest suites your team will actually trust.",
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

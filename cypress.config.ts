const { defineConfig } = require("cypress");

const fetchSitemapPaths = async (sitemapUrl: string) => {
  const response = await fetch(sitemapUrl, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; cypress-sitemap-check)' },
  });

  if (!response.ok) {
    throw new Error(`Failed to load sitemap ${sitemapUrl}: ${response.status} ${response.statusText}`);
  }

  const xml = await response.text();
  const locations = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((match) => match[1]);
  const paths = locations
    .filter((location) => !/\.(png|jpe?g|gif|webp|svg|pdf)$/i.test(location))
    .map((location) => new URL(location).pathname);

  return [...new Set(paths)].sort();
};

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    async setupNodeEvents(o: any, config: any) {
      const [pages] = await Promise.all([
        fetchSitemapPaths(config.env.sitemap),
       
      ]);
      config.env.pages = pages;
      return config;
    },
  },
  env: {
    testUrl: 'https://ruslan-dev.com/',
    sitemap: 'https://ruslan-dev.com/sitemap.xml',
  },

  viewportWidth: 1920,
  viewportHeight: 1080,
});

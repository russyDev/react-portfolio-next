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
  e2e: {
    baseUrl: 'https://ruslan-dev.com',
    async setupNodeEvents(_on: any, config: any) {
      const sitemap = new URL('/sitemap.xml', config.baseUrl).href;
      config.expose = { ...config.expose, pages: await fetchSitemapPaths(sitemap) };
      return config;
    },
  },

  viewportWidth: 1920,
  viewportHeight: 1080,
});

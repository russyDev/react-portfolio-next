import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { services } from './services/servicesData'
import { posts } from './blog/postsData'

const lastModified = {
  home: new Date('2026-11-05'),
  about: new Date('2026-11-05'),
  services: new Date('2026-11-05'),
  hire: new Date('2026-11-05'),
  blog: new Date('2026-11-05'),
  contact: new Date('2026-07-04'),
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: lastModified.home,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/hire-php-developer`,
      lastModified: lastModified.hire,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: lastModified.services,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...services.map((service) => ({
      url: `${SITE_URL}/services/${service.slug}`,
      lastModified: lastModified.services,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${SITE_URL}/testimonials`,
      lastModified: new Date('2026-11-05'),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: lastModified.blog,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/about`,
      lastModified: lastModified.about,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: lastModified.contact,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]
}

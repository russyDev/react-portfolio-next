import { MetadataRoute } from 'next'
import { PERSON } from '@/lib/seo'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} — ${PERSON.jobTitle}`,
    short_name: 'Ruslan K.',
    description:
      'Portfolio of Ruslan Kolibabchuk, full-stack developer specializing in React, Next.js, Laravel and headless WordPress.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FBFBFD',
    theme_color: '#FBFBFD',
    lang: 'en',
    categories: ['business', 'productivity'],
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}

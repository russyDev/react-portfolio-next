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
    background_color: '#0F0F0F',
    theme_color: '#FFB400',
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
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
    ],
  }
}

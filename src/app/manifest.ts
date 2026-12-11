import type { MetadataRoute } from 'next';
import { PERSON } from '@/lib/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${PERSON.name} — System Architect & Full-Stack Developer`,
    short_name: PERSON.name,
    description: PERSON.shortBio,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    categories: ['technology', 'developer', 'portfolio', 'engineering'],
    icons: [
      {
        src: '/favicon.ico',
        sizes: '48x48',
        type: 'image/x-icon',
      },
      {
        src: '/avtar-cat.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}

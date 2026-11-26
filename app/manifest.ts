import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/config/constants';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_CONFIG.brand.name} – Tiger365 Online`,
    short_name: 'Tiger365',
    description: SITE_CONFIG.description,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: SITE_CONFIG.theme.background,
    theme_color: SITE_CONFIG.theme.primary,
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/favicon.ico',
        sizes: '32x32 48x48',
        type: 'image/x-icon',
      },
    ],
  };
}

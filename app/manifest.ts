import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Paylio demo',
    short_name: 'Paylio',
    description: 'A portfolio banking demo by Apex Code Studio.',
    start_url: '/demo/home',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#8fd0ca',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}

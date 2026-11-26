import type { MetadataRoute } from 'next'

/** Web app manifest: name, colours and icons for "add to home screen" and browser UI. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Standout: Exhibition Marketing Agency',
    short_name: 'Standout',
    description: 'Exhibition marketing in Dubai and the UAE, before, during and after the show.',
    start_url: '/',
    display: 'browser',
    background_color: '#050A18',
    theme_color: '#050A18',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}

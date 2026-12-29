import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Red Stag Painting',
    short_name: 'Red Stag',
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#1A1413',
    icons: [{ src: '/icon1.png', sizes: '512x512', type: 'image/png' }, { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  };
}

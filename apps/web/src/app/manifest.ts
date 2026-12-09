import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PLAYNEX',
    short_name: 'PLAYNEX',
    description: 'Tarayıcıda oynanan oyun platformu.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0c0b14',
    theme_color: '#0c0b14',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}

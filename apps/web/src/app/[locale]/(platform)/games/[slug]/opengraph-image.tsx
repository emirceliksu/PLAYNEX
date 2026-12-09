import { ImageResponse } from 'next/og';

import { getGameCopy } from '@/lib/catalog/game-copy';
import { findGame } from '@/lib/catalog/games';

export const alt = 'PLAYNEX';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Accent colours as plain hex: the image renderer does not read CSS variables or oklch().
const accents: Record<string, string> = {
  brand: '#8b7bff',
  cyan: '#4cc3ff',
  yellow: '#ffd23f',
  pink: '#ff6fb5',
  mint: '#3ddc97',
  coral: '#ff6b57',
};

interface ImageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export default async function GameOpenGraphImage({ params }: ImageProps) {
  const { locale, slug } = await params;
  const game = findGame(slug);
  const tagline = game ? (await getGameCopy(locale))(game.slug).tagline : '';
  const accent = accents[game?.accent ?? ''] ?? accents.brand;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: 'linear-gradient(135deg, #14122a 0%, #0c0b14 100%)',
        color: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 32 }}>
        <div style={{ width: 20, height: 20, borderRadius: 6, background: accent }} />
        <span style={{ letterSpacing: 4, fontWeight: 700 }}>PLAYNEX</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1.05 }}>
          {game?.title ?? 'PLAYNEX'}
        </div>
        <div style={{ fontSize: 36, color: '#c9c6e6', maxWidth: 900 }}>{tagline}</div>
      </div>
      <div style={{ height: 12, width: 240, borderRadius: 6, background: accent }} />
    </div>,
    size,
  );
}

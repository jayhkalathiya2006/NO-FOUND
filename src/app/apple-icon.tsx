import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#FFFFFF',
          borderRadius: '36px',
        }}
      >
        <svg viewBox="0 0 64 64" width="144" height="144" fill="none">
          <defs>
            <linearGradient id="nfAppleGrad" x1="10" y1="14" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" />
              <stop offset="48%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#D946EF" />
            </linearGradient>
          </defs>
          <path d="M18 46V20C18 18 20.5 17.5 22 19.5L40 44.5C41.5 46.5 44 46 44 44V26" stroke="url(#nfAppleGrad)" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 38C8.5 42.5 19 43 33.5 38.5C48 34 57 26.5 54.5 22.5C53.2 20.5 49.5 20.5 45 21.8" stroke="#3B82F6" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { ...size }
  );
}

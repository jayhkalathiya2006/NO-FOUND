import { ImageResponse } from 'next/og';

export const alt = 'NO FOUND® — AI Development, Software Engineering & Creative Technology';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'radial-gradient(circle at 82% 20%, rgba(124, 58, 237, 0.22) 0%, rgba(248, 247, 252, 0) 48%), linear-gradient(135deg, #F8F7FC 0%, #EFEAF9 55%, #E6DDF7 100%)',
          color: '#120921',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '10px 22px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.85)',
              border: '1px solid rgba(124, 58, 237, 0.22)',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            <span style={{ color: '#7C3AED' }}>●</span>
            <span>NO FOUND®</span>
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#5E5279',
              fontWeight: 600,
            }}
          >
            AI • TECH • SOLUTIONS
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: 70,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              color: '#120921',
            }}
          >
            AI Development, Software &amp; Creative Tech.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.4,
              color: '#463A63',
              maxWidth: '940px',
            }}
          >
            Intelligent software, AI-powered applications, interactive WebGL
            experiences, and custom web &amp; mobile solutions.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(18, 9, 33, 0.12)',
            paddingTop: '22px',
            fontSize: 18,
            color: '#5E5279',
          }}
        >
          <span>nofound2510@gmail.com</span>
          <span>https://nofound-my3q1bbyw-jay-f6ac.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

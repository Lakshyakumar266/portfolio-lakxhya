import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { PERSON } from '@/lib/site';

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

let cachedAvatarDataUri: string | null = null;

async function getAvatarDataUri(): Promise<string> {
  if (cachedAvatarDataUri) return cachedAvatarDataUri;
  try {
    const filePath = path.join(process.cwd(), 'public', 'avtar-cat.jpg');
    const buf = await readFile(filePath);
    cachedAvatarDataUri = `data:image/jpeg;base64,${buf.toString('base64')}`;
    return cachedAvatarDataUri;
  } catch {
    return '';
  }
}

export async function renderOgCard({
  eyebrow = 'SYSTEM ARCHITECT · FULL-STACK DEVELOPER · CTO',
  title = PERSON.name,
  subtitle = 'Co-Founder & CTO at HermesWorkspace · TypeScript, WebRTC (mediasoup SFU), Fastify, Redis & AI Systems',
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
} = {}) {
  const avatarSrc = await getAvatarDataUri();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0a0a0a',
        color: '#fafafa',
        padding: '64px 72px',
        fontFamily: 'sans-serif',
        border: '1px solid #262626',
      }}
    >
      {/* Top bar */}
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
            gap: '12px',
            fontSize: '18px',
            letterSpacing: '0.18em',
            color: '#a3a3a3',
            textTransform: 'uppercase',
          }}
        >
          <span>{eyebrow}</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '20px',
            color: '#d4d4d4',
            border: '1px dashed #404040',
            borderRadius: '10px',
            padding: '8px 18px',
          }}
        >
          lakxhya.in
        </div>
      </div>

      {/* Center identity row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        {avatarSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarSrc}
            alt={PERSON.name}
            width={168}
            height={168}
            style={{
              width: '168px',
              height: '168px',
              borderRadius: '24px',
              objectFit: 'cover',
              border: '2px solid #2e2e2e',
            }}
          />
        ) : null}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            maxWidth: '820px',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: '58px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#ffffff',
            }}
          >
            {title}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '26px',
              lineHeight: 1.42,
              color: '#a3a3a3',
            }}
          >
            {subtitle}
          </div>
        </div>
      </div>

      {/* Bottom metadata strip */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px dashed #2e2e2e',
          paddingTop: '24px',
          fontSize: '20px',
          color: '#a3a3a3',
        }}
      >
        <div style={{ display: 'flex', gap: '20px' }}>
          <span>TypeScript</span>
          <span>·</span>
          <span>WebRTC / mediasoup</span>
          <span>·</span>
          <span>Distributed Systems</span>
          <span>·</span>
          <span>AI Engineering</span>
        </div>
        <div style={{ display: 'flex', color: '#737373' }}>
          @Lakshyakumar266
        </div>
      </div>
    </div>,
    {
      ...OG_SIZE,
    },
  );
}

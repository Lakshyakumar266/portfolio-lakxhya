import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Blog & Engineering Notes',
  description:
    'Engineering notes by Lakshya Kumar on WebRTC mediasoup SFUs, Fastify microservices, Redis pub/sub, and voice AI.',
  path: '/blog',
  keywords: [
    'Lakshya Kumar',
    'Lakshya Kumar blog',
    'Lakshya engineering notes',
    'mediasoup SFU architecture',
    'WebRTC classroom scaling',
    'Fastify TypeScript microservices',
    'Whisper ASR voice AI',
  ],
});

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Blog & Engineering Notes',
  description:
    'Technical writing and architecture notes by Lakshya Kumar on classroom-scale WebRTC mediasoup SFUs, TypeScript Fastify microservices, Redis, and real-time voice AI.',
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

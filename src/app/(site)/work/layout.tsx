import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Proof of Work — Systems, WebRTC & AI Projects',
  description:
    "Explore Lakshya Kumar's production engineering work: HermesWorkspace WebRTC + mediasoup SFU platform, AiAkari 3D VRM AI companion, and HabitRace.",
  path: '/work',
  keywords: [
    'Lakshya Kumar',
    'Lakshya Kumar projects',
    'Lakshya System Architect',
    'HermesWorkspace architecture',
    'WebRTC mediasoup SFU',
    'AiAkari',
    'HabitRace',
    'TypeScript Fastify microservices',
  ],
});

export default function WorkLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

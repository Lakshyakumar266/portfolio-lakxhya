import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Proof of Work — Systems & AI Projects',
  description:
    'Production work by Lakshya Kumar: HermesWorkspace WebRTC SFU platform, AiAkari 3D VRM AI companion & HabitRace.',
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

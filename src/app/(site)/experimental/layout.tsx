import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Experimental — Prototypes & Voice AI',
  description:
    'Experimental prototypes by Lakshya Kumar: AiAkari 3D VRM voice companion, openGatherTown spatial rooms & builds.',
  path: '/experimental',
  keywords: [
    'Lakshya Kumar experiments',
    'AiAkari VRM',
    'openGatherTown',
    'Podacity Flask',
    'WebRTC spatial audio',
  ],
});

export default function ExperimentalLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

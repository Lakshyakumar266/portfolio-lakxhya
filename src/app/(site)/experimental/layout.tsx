import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Experimental — Prototypes, Voice AI & Spatial Web',
  description:
    "Browse Lakshya Kumar's experimental prototypes: AiAkari 3D VRM voice companion, openGatherTown spatial rooms, Podacity, BloodNet, and Pixal3D.",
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

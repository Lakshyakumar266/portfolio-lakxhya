import { buildPageMetadata } from '@/lib/site';

export const metadata = buildPageMetadata({
  title: 'Resume — System Architect, Full-Stack Developer & CTO',
  description:
    "View and download Lakshya Kumar's resume — System Architect, Full-Stack Developer, and Co-Founder & CTO at HermesWorkspace.",
  path: '/resume',
  type: 'profile',
  keywords: [
    'Lakshya Kumar',
    'Lakshya Kumar resume',
    'Lakshya CV',
    'HermesWorkspace CTO resume',
    'System Architect resume',
    'Full-Stack Developer resume',
    'WebRTC mediasoup developer',
  ],
});

export default function ResumeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

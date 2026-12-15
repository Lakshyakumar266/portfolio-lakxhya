import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '../globals.css';
import { ThemeProvider } from '@/hooks/theme-provider';
import { SmoothScroll } from '@/components/smooth-scroll';
import { PageLoader } from '@/components/page-loader';
import { PageTransition } from '@/components/page-transition';
import { HomeHero } from '@/components/home/hero';
import Navbar from '@/components/Navbar';
import Footer from '@/components/footer';
import CatLayer from '@/components/cat-layer';
import { ClickParticles } from '@/components/click-particles';
import {
  SITE_URL,
  PERSON,
  absoluteUrl,
  buildRootJsonLd,
  serializeJsonLd,
} from '@/lib/site';

const hanken = localFont({
  src: [
    {
      path: '../../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2',
      weight: '400 700',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-italic.woff2',
      weight: '400 700',
      style: 'italic',
    },
  ],
  variable: '--font-hanken',
  display: 'swap',
});

const newsreader = localFont({
  src: [
    {
      path: '../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2',
      weight: '400 600',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2',
      weight: '400 600',
      style: 'italic',
    },
  ],
  variable: '--font-newsreader',
  display: 'swap',
});

const geistMono = localFont({
  src: [
    {
      path: '../../../node_modules/@fontsource/geist-mono/files/geist-mono-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource/geist-mono/files/geist-mono-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../../node_modules/@fontsource/geist-mono/files/geist-mono-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
  ],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fcfcfb' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  colorScheme: 'dark light',
  width: 'device-width',
  initialScale: 1,
};

const SITE_TITLE = `${PERSON.name} — System Architect & Full-Stack CTO`;
const OG_IMAGE_URL = absoluteUrl('/opengraph-image');
const TWITTER_IMAGE_URL = absoluteUrl('/twitter-image');

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${PERSON.name}`,
  },
  description: PERSON.seoDescription,
  applicationName: PERSON.name,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  category: 'technology',
  classification: 'Software Engineering Portfolio',
  keywords: [
    'Lakshya',
    'Lakshya Kumar',
    'Lakshya Kumar System Architect',
    'Lakshya Kumar Full Stack Developer',
    'System Architect',
    'Full-Stack Developer',
    'lakxhya.in',
    'Lakxhya',
    'lakshyakumar266',
    'HermesWorkspace CTO',
    'WebRTC mediasoup SFU',
    'TypeScript Fastify Bun',
    'AI Systems Engineer',
    'Distributed Systems India',
    'Ranchi Software Engineer',
  ],
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': absoluteUrl('/feed.xml'),
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: PERSON.seoDescription,
    url: '/',
    siteName: PERSON.name,
    locale: 'en_US',
    type: 'profile',
    firstName: PERSON.givenName,
    lastName: PERSON.familyName,
    username: 'lakshyakumar266',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: PERSON.seoDescription,
    creator: '@lakshyakumar266',
    site: '@lakshyakumar266',
    images: [TWITTER_IMAGE_URL],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/avtar-cat.jpg',
  },
  manifest: '/manifest.webmanifest',
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootJsonLd = buildRootJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hanken.variable} ${newsreader.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <head>
        <meta property="og:logo" content={PERSON.avatarUrl} />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Context"
          href="/llms.txt"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="LLMs Full Dossier"
          href="/llms-full.txt"
        />
        <link rel="me" href={PERSON.social.github} />
        <link rel="me" href={PERSON.social.x} />
        <link rel="me" href={PERSON.social.linkedin} />
        <link rel="me" href={PERSON.social.hermesworkspace} />
        {/* Umami Analytics Intregation for user analytics and growth measurement */}
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="a6de7866-4639-4911-8046-5aad9cf0bae9"
        ></script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(rootJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <PageLoader />
          <SmoothScroll />
          <HomeHero />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <div
            data-site-chrome=""
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-15 select-none bg-linear-to-t from-background to-transparent opacity-100 backdrop-blur-[5px] mask-[linear-gradient(to_top,black_50%,transparent)] [-webkit-mask-image:linear-gradient(to_top,black_50%,transparent)] dark:mask-[linear-gradient(to_top,black_50%,transparent)] dark:[-webkit-mask-image:linear-gradient(to_top,black_50%,transparent)]"
            style={{ userSelect: 'none' }}
          />
          <CatLayer />
          <ClickParticles />
        </ThemeProvider>
      </body>
    </html>
  );
}

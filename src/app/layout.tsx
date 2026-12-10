import type { Metadata } from 'next';
import { Hanken_Grotesk, Newsreader, Geist_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/hooks/theme-provider';
import { SmoothScroll } from '@/components/smooth-scroll';
import { PageLoader } from '@/components/page-loader';
import { PageTransition } from '@/components/page-transition';
import { HomeHero } from '@/components/home/hero';
import Navbar from '@/components/Navbar';
import Footer from '@/components/footer';

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hanken',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-newsreader',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lakshya.in',
  ),
  title: {
    default: 'Lakshya Kumar | Developer, Builder, and Founder',
    template: '%s | Lakshya Kumar',
  },
  description:
    'Lakshya Kumar is a developer, builder, and founder creating thoughtful products and exploring the edge of technology.',
  applicationName: 'Lakshya Kumar',
  authors: [{ name: 'Lakshya Kumar' }],
  creator: 'Lakshya Kumar',
  publisher: 'Lakshya Kumar',
  keywords: [
    'Lakshya Kumar',
    'Lakxhya',
    'developer',
    'software engineer',
    'builder',
    'founder',
    'portfolio',
    'projects',
  ],
  alternates: { canonical: '/' },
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
    title: 'Lakshya Kumar | Developer, Builder, and Founder',
    description:
      "Explore Lakshya Kumar's work, experiments, writing, and professional background.",
    url: '/',
    siteName: 'Lakshya Kumar',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: 'https://ik.imagekit.io/lksimgshub/portfolio_lakxhya.in/cat-in-car.jpg',
        width: 1200,
        height: 630,
        alt: 'Lakshya Kumar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakshya Kumar | Developer, Builder, and Founder',
    description:
      "Explore Lakshya Kumar's work, experiments, writing, and professional background.",
    images: [
      'https://ik.imagekit.io/lksimgshub/portfolio_lakxhya.in/cat-in-car.jpg',
    ],
  },
};

const socialLogo =
  'https://ik.imagekit.io/lksimgshub/portfolio_lakxhya.in/cat-in-car.jpg';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hanken.variable} ${newsreader.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <head>
        <meta property="og:logo" content={socialLogo} />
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
          {/* FOOTER */}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

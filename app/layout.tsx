import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import Script from 'next/script';
import { Suspense } from 'react';

import './globals.css';
import './motion.css';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MotionRefresh from '@/components/MotionRefresh';
import { site } from '@/content/site';
// Content-addressed path written by scripts/version-motion.mjs on every build,
// so a cached copy of an older motion.js can never be served in its place.
import motionAsset from '@/lib/motion-asset.json';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap'
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://catalogue.adirudra.com'),
  title: { default: site.seo.title, template: `%s — ${site.brand.name}` },
  description: site.seo.description,
  icons: { icon: '/assets/favicon.png', apple: '/assets/apple-touch-icon.png' },
  openGraph: {
    title: site.seo.title,
    description: site.seo.description,
    type: 'website',
    images: ['/assets/logo-full.png']
  }
};

export const viewport: Viewport = {
  themeColor: '#2b1d15'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* In <head> so the intro cover is painted before anything else. */}
        <Script src={motionAsset.src} strategy="beforeInteractive" />

        <a className="skip-link" href="#main">
          Skip to content
        </a>

        {site.announcement.enabled && site.announcement.text && (
          <div className="announcement" id="announcement">
            <a href={site.announcement.link}>{site.announcement.text}</a>
          </div>
        )}

        {/* Header reads the query string, so it needs a Suspense boundary. */}
        <Suspense fallback={null}>
          <Header />
        </Suspense>

        <main id="main">{children}</main>

        <Footer />
        <MotionRefresh />
      </body>
    </html>
  );
}

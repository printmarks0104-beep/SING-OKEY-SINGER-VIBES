import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import { SITE_CONFIG } from '@/config/site';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#090714',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: `${SITE_CONFIG.appName} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  ...(SITE_CONFIG.siteUrl
    ? {
        metadataBase: new URL(SITE_CONFIG.siteUrl),
        alternates: { canonical: '/' },
      }
    : {}),
  openGraph: {
    title: `${SITE_CONFIG.appName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <body className="font-sans bg-midnight text-slate-100 antialiased selection:bg-electricViolet/40 selection:text-white">
        {children}
      </body>
    </html>
  );
}

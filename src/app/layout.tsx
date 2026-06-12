import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StickyContact from '@/components/StickyContact';
import './globals.css';

const cormorantGaramond = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'SLNS Events & Decors | Premium Wedding & Stage Decoration',
  description:
    'SLNS specializes in luxury wedding stages, floral mandaps, traditional engagement ceremonies, themed birthday parties, and balloon decorations. We design your beautiful moments.',
  keywords: [
    'SLNS Events',
    'SLNS Decors',
    'wedding decoration',
    'stage decoration',
    'birthday decorators',
    'balloon decoration',
    'engagement decoration',
    'flower decorators',
    'mandap decoration',
    'canopy decor',
  ],
  authors: [{ name: 'SLNS Events' }],
  creator: 'SLNS Events',
  publisher: 'SLNS Events',
  robots: 'index, follow',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FFFDF9',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="antialiased min-h-screen flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        {/* Main wrapper adds top margin for fixed header and bottom margin for mobile floating actions */}
        <main className="flex-grow pt-20 pb-20 md:pb-0">{children}</main>
        <Footer />
        <StickyContact />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });


export const metadata: Metadata = {
  metadataBase: new URL('https://amaricoffee.netlify.app/'), // ✅ Add this
  title: 'Amari Coffee Newtown - Premium Coffee Experience',
  description: 'Crafting premium coffee experiences in Newtown. Visit us for exceptional single-origin coffees, artisanal blends, and a warm community atmosphere.',
  keywords: 'coffee, newtown, premium coffee, specialty coffee, cafe, barista, single origin',
  authors: [{ name: 'Amari Coffee' }],
  openGraph: {
    title: 'Amari Coffee Newtown - Premium Coffee Experience',
    description: 'Crafting premium coffee experiences in Newtown. Visit us for exceptional single-origin coffees, artisanal blends, and a warm community atmosphere.',
    url: 'https://amaricoffee.netlify.app/',
    siteName: 'Amari Coffee',
    images: [
      {
        url: '/image.png', // ✅ will now resolve correctly
        width: 1200,
        height: 630,
        alt: 'Amari Coffee - Premium Coffee Beans',
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Amari Coffee Newtown - Premium Coffee Experience',
    description: 'Crafting premium coffee experiences in Newtown.',
    images: ['/image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
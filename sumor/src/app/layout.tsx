// src/app/layout.tsx
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Sumor Photography | Premium Photography Studio',
    template: '%s | Sumor Photography',
  },
  description:
    'Sumor Photography captures life\'s most precious moments with cinematic artistry. Specializing in wedding, pre-wedding, portrait, event, and commercial photography.',
  keywords: [
    'photography',
    'wedding photography',
    'portrait photography',
    'event photography',
    'Sumor',
    'photography studio',
    'pre-wedding shoots',
    'commercial photography',
  ],
  authors: [{ name: 'Sumor Photography' }],
  creator: 'Sumor Photography',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: 'Sumor Photography',
    title: 'Sumor Photography | Capturing Moments That Last Forever',
    description:
      'Premium photography studio specializing in weddings, portraits, events and commercial photography.',
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_APP_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Sumor Photography',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sumor Photography',
    description: 'Premium photography studio capturing life\'s most precious moments.',
    images: [`${process.env.NEXT_PUBLIC_APP_URL}/og-image.jpg`],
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
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1A1A1A',
              color: '#fff',
              borderRadius: '8px',
              fontSize: '14px',
            },
            success: {
              iconTheme: { primary: '#D4AF37', secondary: '#fff' },
            },
          }}
        />
      </body>
    </html>
  );
}

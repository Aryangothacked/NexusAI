import type { Metadata } from 'next';
import { JetBrains_Mono, Inter } from 'next/font/google';
import './globals.css';

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nexusai.vercel.app'),
  title: 'NexusAI — AI-Powered Data Automation Platform',
  description: 'Automate your entire data stack with NexusAI. Real-time sync, AI insights, and enterprise-grade security. Start free today.',
  keywords: ['AI automation', 'data platform', 'workflow automation', 'SaaS', 'machine learning', 'data pipeline'],
  authors: [{ name: 'NexusAI' }],
  robots: { index: true, follow: true },
  openGraph: {
    title: 'NexusAI — AI-Powered Data Automation Platform',
    description: 'Automate your entire data stack with NexusAI. Real-time sync, AI insights, enterprise-grade security.',
    url: 'https://nexusai.vercel.app',
    siteName: 'NexusAI',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NexusAI — AI Data Automation Platform Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NexusAI — AI-Powered Data Automation Platform',
    description: 'Automate your entire data stack with NexusAI.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MurphApp - Advanced Fintech Solution',
  description: 'Modern fintech application for banking, investments, and financial management',
  keywords: ['fintech', 'banking', 'investments', 'finance', 'digital banking'],
  authors: [{ name: 'MurphApp Team' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0ea5e9',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className={`h-full ${inter.className}`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

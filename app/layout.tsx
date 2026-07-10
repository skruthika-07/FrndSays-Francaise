import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FrndSays Française',
  description: 'AI-powered French vocabulary card game for DELF A2/B1 learners.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
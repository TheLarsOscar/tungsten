import type { Metadata, Viewport } from 'next';
import './globals.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: '[W74] Tungsten',
  description:
    'Strategy, tech, creative. We work with words, interfaces, systems, architecture, algorithms and arguments.',
  openGraph: {
    title: '[W74] Tungsten',
    description: 'Strategy, tech, creative. We do the work.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#121212',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-jetbrains bg-black">
        <Navigation />
        {/* Full bleed content */}
        {children}
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from 'next';
import { Baloo_2 } from 'next/font/google';
import { feltDefs } from '@/public/games/teddy/art.js';
import './globals.css';

const baloo = Baloo_2({ subsets: ['latin'], weight: ['600', '800'], variable: '--font-baloo' });

export const metadata: Metadata = { title: 'Robyn’s Games' };
export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, maximumScale: 1, userScalable: false, viewportFit: 'cover', themeColor: '#8fc9b9',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={baloo.variable}>
      <body>
        {/* Shared felt-grain SVG filters (#felt, #felt-body) used by all the artwork. */}
        <div dangerouslySetInnerHTML={{ __html: feltDefs() }} />
        {children}
      </body>
    </html>
  );
}

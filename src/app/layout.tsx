import './globals.css';
import type { Metadata } from 'next';
import { CartProvider } from '../context/CartContext';
import { LanguageProvider } from '../context/LanguageContext';
import { ThemePaletteProvider } from '../context/ThemePaletteContext';
import { ThemePaletteControls } from '../components/ThemePaletteControls';
import { CookieNotice } from '../components/CookieNotice';

export const metadata: Metadata = {
  title: 'Canman - IT-Teenused, Arvutiremont & IT-Haldus Tallinnas | canman.eu',
  description: 'Canman Systems OÜ (canman.eu): Professionaalsed IT-teenused, arvutite ja sülearvutite kiirremont ning IT-haldus äriklientidele Tallinnas ja Harjumaal. Kontrollitud garantiiga äriklassi arvutid ja varuosad. Tel +372 5652 062, Lille 14-4, Tallinn.',
  keywords: [
    'IT-teenused',
    'arvutiremont Tallinnas',
    'IT abi',
    'IT haldus',
    'sülearvutite remont',
    'arvutid',
    'kasutatud arvutid',
    'DELL',
    'Lenovo',
    'HP',
    'Apple',
    'monitorid',
    'Lille 14 Tallinn',
    'IT blogi',
    'arvutiuudised',
    'tehnika juhendid',
    'Canman',
  ],
  authors: [{ name: 'Canman Systems OÜ' }],
  openGraph: {
    title: 'Canman - IT-Teenused, Arvutiremont & IT-Haldus Tallinnas | canman.eu',
    description: 'Canman Systems OÜ: Professionaalsed IT-teenused, arvutiremont ja IT-haldus Tallinnas ja Harjumaal.',
    type: 'website',
    locale: 'et_EE',
    siteName: 'Canman Systems OÜ',
    images: [
      {
        url: '/images/canman-systems-it-services-v5.webp',
        width: 1200,
        height: 630,
        alt: 'Canman IT Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canman - IT-Teenused, Arvutiremont & IT-Haldus Tallinnas | canman.eu',
    description: 'Canman Systems OÜ: Professionaalsed IT-teenused, arvutiremont ja IT-haldus Tallinnas ja Harjumaal.',
    images: ['/images/canman-systems-it-services-v5.webp'],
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="et" className="scroll-smooth">
      <body className="bg-[#fbf8f2] text-slate-900 min-h-screen flex flex-col font-sans">
        <LanguageProvider>
          <ThemePaletteProvider>
            <CartProvider>
              {children}
              <ThemePaletteControls />
              <CookieNotice />
            </CartProvider>
          </ThemePaletteProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

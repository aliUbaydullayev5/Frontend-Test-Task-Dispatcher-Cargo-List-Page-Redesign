import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n/LanguageContext';
import { FavoritesProvider } from '@/lib/context/FavoritesContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Sarbon — Dispatcher',
  description: 'Sarbon dispatcher cargo management system',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="uz" className={geist.variable}>
      <body className="min-h-screen flex flex-col bg-[#f0f2f5]">
        <LanguageProvider>
          <FavoritesProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </FavoritesProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

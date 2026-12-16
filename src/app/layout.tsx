import type { Metadata } from 'next';
import './globals.css';
import PlausibleAnalytics from './plausible-analytics';
import CookieBanner from '@/components/ui/CookieBanner';
import { AuthProvider } from '@/context/AuthContext';
import { FavoritesProvider } from '@/context/FavoritesContext';
import { Inter } from 'next/font/google';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import CookieBanner from '@/components/ui/CookieBanner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://flavorcraft-agency-2.vercel.app'),
  title: 'FlavorCraft Labs',
  description: 'Smart recipe discovery',
  robots: { index: true, follow: true },
  openGraph: {
    title: 'FlavorCraft Labs',
    description: 'Smart recipe discovery',
    siteName: 'FlavorCraft Labs',
    type: 'website',
    images: ['/logo.png'],
  },
  verification: {
    google: '3JoNumJEHqmlVRO_reo18ByNPZtKqAzbH7wLUs_-pB4',
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <FavoritesProvider>
          <AuthProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieBanner />
          </AuthProvider>
        </FavoritesProvider>
      </body>
    </html>
  );
}

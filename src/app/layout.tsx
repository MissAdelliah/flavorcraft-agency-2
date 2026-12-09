import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://flavorcraft-agency-2.vercel.app'),
  title: 'FlavorCraft Labs',
  description: 'Smart recipe discovery',
  robots: { index: true, follow: true },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'FlavorCraft Labs',
    description: 'Smart recipe discovery',
    url: '/',
    siteName: 'FlavorCraft Labs',
    type: 'website',
    images: ['/logo.png'],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {/* Header goes here */}
        <main className="flex-1">{children}</main>
        {/* Footer goes here */}
      </body>
    </html>
  );
}

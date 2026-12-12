import type { Metadata } from 'next';
import './globals.css';
import CookieBanner from '@/components/ui/CookieBanner';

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
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Privacy-friendly analytics by Plausible */}
        <script
          async
          src="https://plausible.io/js/pa-FnbrHYodvGC49iSD6pzPE.js"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
      window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
      plausible.init()
    `,
          }}
        ></script>
      </head>
      <body className="flex min-h-full flex-col">
        {/* Header goes here */}
        <main className="flex-1">{children}</main>
        {/* Footer goes here */}
        <CookieBanner />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'FlavorCraft Labs',
  description: 'Smart recipe discovery',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Header goes here */}
        <main className="flex-1">{children}</main>
        {/* Footer goes here */}
      </body>
    </html>
  );
}

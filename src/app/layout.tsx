import type { Metadata } from 'next';
import { Bebas_Neue, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
});

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'CHORDS OF COMFORT | LSPR COMM30-6SP Musical Theater',
  description:
    'Official Online Ticketing for the musical theater production "Chords of Comfort" by LSPR COMM30-6SP at The Amani Palladium Theatre, LSPR Bekasi. Select seats, reserve instantly, and receive official E-Tickets.',
  keywords: [
    'Chords of Comfort',
    'LSPR',
    'Musical Theater',
    'COMM30-6SP',
    'The 35th LSPR Theater Festival',
    'The Amani Palladium Theatre',
    'LSPR Bekasi',
    'Ticketing',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48' },
      { url: '/icon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [
      { url: '/apple-icon.png?v=2', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${jakartaSans.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#F7F4EB] text-slate-900 font-sans antialiased selection:bg-[#F4B32A] selection:text-[#182B49]">
        {children}
      </body>
    </html>
  );
}

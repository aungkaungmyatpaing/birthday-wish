import type { Metadata } from 'next';
import { Noto_Sans_Myanmar, Padauk, Dancing_Script } from 'next/font/google';
import './globals.css';

const notoSansMyanmar = Noto_Sans_Myanmar({ 
  subsets: ['myanmar'],
  variable: '--font-noto',
  weight: ['300', '400', '600']
});

const padauk = Padauk({ 
  subsets: ['myanmar'],
  variable: '--font-padauk',
  weight: ['400', '700']
});

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing',
  weight: ['600', '700']
});

export const metadata: Metadata = {
  title: 'Happy Birthday!',
  description: 'A beautiful animated birthday wish website.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${notoSansMyanmar.variable} ${padauk.variable} ${dancingScript.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}

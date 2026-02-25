import type { Metadata } from 'next';
import { Inter, Cinzel } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Zen Tarot Creator',
  description: 'Generate and edit mystical Osho Zen Tarot style cards using Gemini AI.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="font-sans antialiased bg-neutral-950 text-neutral-100 min-h-screen selection:bg-amber-500/30 selection:text-amber-100">
        {children}
      </body>
    </html>
  );
}

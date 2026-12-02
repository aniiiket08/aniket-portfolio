import type { Metadata } from 'next';
import { Silkscreen, Caveat, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const silkscreen = Silkscreen({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-silkscreen',
  display: 'swap',
});

const caveat = Caveat({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-caveat',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aniket Patil - Portfolio',
  description: 'Portfolio of Aniket Patil: Computer Science & Engineering (AI) student, Applied AI Engineer, Computer Vision Researcher and Embedded Systems Builder.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${caveat.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[#FFD43B] selection:text-[#191713]">
        {children}
      </body>
    </html>
  );
}

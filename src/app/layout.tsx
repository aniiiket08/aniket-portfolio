import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const silkscreen = localFont({
  src: [
    { path: './fonts/silkscreen-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/silkscreen-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-silkscreen',
  display: 'swap',
});

const caveat = localFont({
  src: [
    { path: './fonts/caveat-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/caveat-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/caveat-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/caveat-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-caveat',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [
    { path: './fonts/jetbrains-mono-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/jetbrains-mono-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/jetbrains-mono-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/jetbrains-mono-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const spaceGrotesk = localFont({
  src: [
    { path: './fonts/space-grotesk-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/space-grotesk-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/space-grotesk-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/space-grotesk-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aniket Patil - Portfolio',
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

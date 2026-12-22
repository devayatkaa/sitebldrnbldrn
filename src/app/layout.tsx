import { languageInit } from '../data/i18n';
import { LanguageProvider } from '../components/Language';
import type { Viewport } from 'next';
import '@fontsource-variable/manrope';
import './globals.css';
import Background from '../components/Background';
import Footer from '../components/Footer';
import RevealAnimations from '../components/RevealAnimations';

import localFont from 'next/font/local';

const display0 = localFont({
  src: '../../node_modules/@fontsource/oswald/files/oswald-cyrillic-700-normal.woff2',
  variable: '--display0', weight: '700', style: 'normal',
  display: 'block', adjustFontFallback: false,
});
const display1 = localFont({
  src: '../../node_modules/@fontsource/oswald/files/oswald-latin-700-normal.woff2',
  variable: '--display1', weight: '700', style: 'normal',
  display: 'block', adjustFontFallback: false,
});
const mono0 = localFont({
  src: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-cyrillic-500-normal.woff2',
  variable: '--mono0', weight: '500', style: 'normal',
  display: 'block', adjustFontFallback: false,
});
const mono1 = localFont({
  src: '../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
  variable: '--mono1', weight: '500', style: 'normal',
  display: 'block', adjustFontFallback: false,
});
const accent0 = localFont({
  src: '../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-cyrillic-500-italic.woff2',
  variable: '--accent0', weight: '500', style: 'italic',
  display: 'block', adjustFontFallback: false,
});
const accent1 = localFont({
  src: '../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
  variable: '--accent1', weight: '500', style: 'italic',
  display: 'block', adjustFontFallback: false,
});

const fonts = [display0, display1, mono0, mono1, accent0, accent1].map(font => font.variable).join(' ');

const basePath = process.env.__NEXT_ROUTER_BASEPATH ?? '';

export const metadata = {
  title: 'bldrn case',
  icons: {
    icon: [
      { url: `${basePath}/favicon-32x32.png?v=2`, type: 'image/png', sizes: '32x32' },
      { url: `${basePath}/favicon.svg?v=2`, type: 'image/svg+xml', sizes: 'any' },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width', initialScale: 1, themeColor: '#070709',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={fonts} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: languageInit }} /></head>
      <body>
        <Background />
        <LanguageProvider>
          {children}
          <Footer />
        </LanguageProvider>
        <RevealAnimations />
      </body>
    </html>
  );
}

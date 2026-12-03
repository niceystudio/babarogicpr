import './globals.css';
import { SITE_URL } from '../lib/routes';

export const metadata = {
  metadataBase: new URL(SITE_URL),
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FAF9F6' };

export default function RootLayout({ children }) {
  return (
    <html lang="sr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&subset=latin-ext&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

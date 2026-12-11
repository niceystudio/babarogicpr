import './globals.css';
import { SITE_URL } from '../lib/routes';
import ThemeToggle from '../components/ThemeToggle';

export const metadata = {
  metadataBase: new URL(SITE_URL),
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: [{ media: '(prefers-color-scheme: light)', color: '#FAF9F6' }, { media: '(prefers-color-scheme: dark)', color: '#17171A' }] };

export default function RootLayout({ children }) {
  return (
    <html lang="sr" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EP12VDQ2YV" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-EP12VDQ2YV');" }} />
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('tema');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Inter:wght@400;500;600&subset=latin-ext&display=swap"
        />
      </head>
      <body>{children}<ThemeToggle /></body>
    </html>
  );
}

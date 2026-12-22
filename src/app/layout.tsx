import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const display = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-display', display: 'swap' });
const body = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'EB Energia · Projetos e Instalações Elétricas', template: '%s · EB Energia' },
  description: 'Projetos elétricos, quadros de comando e instalações elétricas residenciais, comerciais e industriais, conforme a NBR 5410.',
  // Ícone e nome quando o site é instalado na tela do celular (o sistema tem os seus próprios).
  manifest: '/site/eb-site.webmanifest',
  icons: { icon: [{ url: '/site/icone-192.png', type: 'image/png' }], apple: '/site/icone-180.png' },
  appleWebApp: { capable: true, title: 'EB Energia', statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#141D20' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}

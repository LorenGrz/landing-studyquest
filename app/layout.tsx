import type { Metadata, Viewport } from 'next';
import './page.css';
import { base } from '../lib/base';

// Redesigned 2026-12-16 with taste-skill as a reference only: the app's own dark ground and violet, and only the
// app's real screens (docs/images of LorenGrz/StudyQuest). See AGENTS.md, "Design".

export const metadata: Metadata = {
  metadataBase: new URL('https://lorengrz.github.io/landing-studyquest/'),
  title: 'StudyQuest: estudiá en grupo con quests de IA',
  description:
    'Subí tus apuntes o un PDF, la IA arma un quiz y lo jugás en tiempo real con tu party. Salas por materia, ELO, rachas y torneos.',
  openGraph: {
    title: 'StudyQuest: estudiá en grupo con quests de IA',
    description: 'Tus apuntes se vuelven quizzes que jugás en tiempo real con tu party.',
    type: 'website',
    images: ['share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0d0d18',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href={`${base}/favicon.svg`} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400..800&family=Geist+Mono:wght@400..500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

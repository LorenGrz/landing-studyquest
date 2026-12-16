import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata, Viewport } from 'next';
import KitScripts from '../components/KitScripts';
import { base } from '../lib/base';

// Design: taste-skill 2.5 (`design-taste-frontend`), its kit served from public/assets. Plan, deal and how to rerun
// the gate: AGENTS.md, "Design".

export const metadata: Metadata = {
  metadataBase: new URL('https://lorengrz.github.io/landing-studyquest/'),
  title: 'StudyQuest: app de estudio en grupo con quests de IA',
  description:
    'StudyQuest arma salas por materia con matchmaking en tiempo real y convierte tus apuntes o PDFs en quizzes con un LLM en Amazon Bedrock.',
  openGraph: {
    title: 'StudyQuest: app de estudio en grupo con quests de IA',
    description: 'Salas por materia en tiempo real, quizzes generados desde tus apuntes, ELO, rachas y leaderboards.',
    type: 'website',
    images: ['share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'software', 'page-type': 'software' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080f18',
};

// The brand's own colours through `start.mjs brand` (the app's dark ground and ink, its green accent; the
// violet primary is left out, and the neutrals' violet hue turned to blue, as taste's colour rule asks).
const PALETTE = `:root {
  --p-bg: #080f18; --p-surface: #0d151f; --p-ink: #e9f3ff; --p-muted: #778eab;
  --p-accent: #10b981; --p-accent-ink: #080f18; --p-action: #10b981; --p-action-ink: #080f18;
  --p-inv-bg: #e9f3ff; --p-inv-surface: #d7e1ed; --p-inv-ink: #080f18; --p-inv-muted: #525b66;
  --p-inv-accent: #080f18; --p-inv-accent-ink: #e9f3ff; --p-inv-action: #080f18; --p-inv-action-ink: #e9f3ff;
  --font-display: "Geist", system-ui, sans-serif;
  --font-text: "Geist", system-ui, sans-serif;
  --font-mono: "Geist Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 500;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}`;

// Page CSS: only what sits inside a visual and the kit lacks (taste's rule). Inlined after the kit's stylesheets
// so the cascade order is the starter's.
const PAGE_CSS = readFileSync(join(process.cwd(), 'app', 'page.css'), 'utf8');

const kit = (path: string) => `${base}/assets/${path}`;

const FRAGMENTS = ['window', 'chat', 'checklist', 'stat', 'notify', 'search'] as const;

// Material Symbols: the landing's own icons, used as the app's navigation glyphs inside the UI mocks.
const MATERIAL_SYMBOLS =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..24,400,0,0&icon_names=auto_awesome,dashboard,forum,groups,leaderboard,military_tech&display=block';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-type="software"
      data-radius="round"
      data-ground="sage"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        {/* The kit adds a pause button to every looping card and diagram; Loren asked for none. */}
        <style>{'.loop-pause{display:none!important}'}</style>
        <link rel="icon" href={`${base}/favicon.svg`} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@400..500&display=swap"
          rel="stylesheet"
        />
        <link href={MATERIAL_SYMBOLS} rel="stylesheet" />
        <link rel="stylesheet" href={kit('system.css')} />
        <link rel="stylesheet" href={kit('ui/cards.css')} />
        <link rel="stylesheet" href={kit('motion/motion.css')} />
        <link rel="stylesheet" href={kit('backgrounds/backgrounds.css')} />
        <link rel="stylesheet" href={kit('layout/layout.css')} />
        <link rel="stylesheet" href={kit('icons/icon.css')} />
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        <link rel="stylesheet" href={kit('ui/base.css')} />
        {FRAGMENTS.map((name) => (
          <link key={name} rel="stylesheet" href={kit(`ui/${name}/fragment.css`)} />
        ))}
        <link rel="stylesheet" href={kit('diagrams/diagram.css')} />
        <link rel="stylesheet" href={kit('layout/demo.css')} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)",
          }}
        />
        <script src={kit('backgrounds/backgrounds.js')} />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)",
          }}
        />
        <link rel="modulepreload" href={kit('moments/moments.js')} />
        <link rel="modulepreload" href={kit('moments/lib.js')} />
        <link rel="modulepreload" href={kit('moments/liquid-type/moment.js')} />
        <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      </head>
      <body>
        {children}
        <KitScripts base={base} />
      </body>
    </html>
  );
}

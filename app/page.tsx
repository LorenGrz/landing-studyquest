import type { CSSProperties, ReactNode } from 'react';
import Icon from '../components/Icon';
import { base } from '../lib/base';

/*
  type: software (page type software, site-kind software)
  deal: hero collage, nav nav-mega, close close-type, footer footer-columns, rhythm space, buttons tonal,
        mark: the client's own logo (⚡ StudyQuest) in place of the dealt arc, palette: the brand's colours through
        start.mjs brand, type geist, radius round, lit ground sage, effect gradient-mesh (hero frame),
        card ground fluted-glass (#funciones), grounds none
  moments: liquid-type on #lema (the brand line ripples under the pointer)
*/

const APP_URL = 'https://lorengrz.github.io/StudyQuest/';
const REPO_URL = 'https://github.com/LorenGrz/StudyQuest';
const PORTFOLIO_URL = 'https://lorengrz.github.io/';
const EMAIL = 'mailto:lorenzograizzaro55@gmail.com';

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo() {
  return (
    <a className="nav__logo" href="#top">
      <span className="brand-bolt" aria-hidden="true">
        ⚡
      </span>
      StudyQuest
    </a>
  );
}

function Check() {
  return (
    <span className="ui-check__box">
      <svg viewBox="0 0 16 16">
        <path d="m4.5 8.2 2.3 2.3 4.7-5" />
      </svg>
    </span>
  );
}

function FileGlyph() {
  return (
    <svg className="ui-icon" viewBox="0 0 16 16">
      <path d="M4 2.5h5l3 3v8H4z" />
      <path d="M9 2.5v3h3" />
    </svg>
  );
}

type Party = { initials: string; tone: number; leader: string; subject: string; status: string; tag?: string; members: string };

const PARTIES: Party[] = [
  { initials: 'CD', tone: 1, leader: 'carol_dev', subject: 'Redes de Computadoras · LV 0', status: 'Con lugar', members: '2/4' },
  { initials: 'AG', tone: 3, leader: 'alice.g', subject: 'Algoritmos y Estructuras de Datos · LV 2', status: 'Quest activa', tag: 'is-you', members: '3/4' },
  { initials: 'TS', tone: 4, leader: 'tomi_sql', subject: 'Bases de Datos · LV 1', status: 'Completa', tag: 'is-done', members: '4/4' },
  { initials: 'LM', tone: 2, leader: 'lu.mate', subject: 'Análisis Matemático I · LV 3', status: 'Con lugar', members: '1/4' },
  { initials: 'PF', tone: 5, leader: 'pato_fis', subject: 'Física I · LV 1', status: 'Quest activa', tag: 'is-you', members: '3/4' },
  { initials: 'RS', tone: 3, leader: 'rama.so', subject: 'Sistemas Operativos · LV 2', status: 'Con lugar', members: '2/4' },
  { initials: 'MQ', tone: 1, leader: 'meli.quim', subject: 'Química General · LV 0', status: 'Completa', tag: 'is-done', members: '4/4' },
  { initials: 'SC', tone: 4, leader: 'sofi.code', subject: 'Paradigmas de Programación · LV 1', status: 'Con lugar', members: '2/4' },
  { initials: 'FP', tone: 2, leader: 'fede_pye', subject: 'Probabilidad y Estadística · LV 2', status: 'Quest activa', tag: 'is-you', members: '3/4' },
  { initials: 'JM', tone: 5, leader: 'juanma_dev', subject: 'Arquitectura de Computadoras · LV 1', status: 'Con lugar', members: '1/4' },
];

type Quest = { title: string; meta: string; xp: string; chip: string; tone?: string; thumb: string };

const QUESTS: Quest[] = [
  { title: 'Subredes IPv4', meta: 'Redes de Computadoras · 10 preguntas', xp: '+40 XP', chip: 'Activa', thumb: '#1f6b57' },
  { title: 'Árboles AVL', meta: 'Algoritmos y Estructuras de Datos · 8 preguntas', xp: '+30 XP', chip: 'Pendiente', tone: 'd-chip--low', thumb: '#2b4a6b' },
  { title: 'Normalización', meta: 'Bases de Datos · 12 preguntas', xp: '+50 XP', chip: 'Pendiente', tone: 'd-chip--low', thumb: '#5a4a2b' },
  { title: 'Planificación de procesos', meta: 'Sistemas Operativos · 6 preguntas', xp: '+25 XP', chip: 'Hecha', thumb: '#2b5a3f' },
  { title: 'Límites y continuidad', meta: 'Análisis Matemático I · 10 preguntas', xp: '+40 XP', chip: 'Hecha', thumb: '#33435a' },
];

const SIDE: { icon: string; label: string; on?: boolean }[] = [
  { icon: 'dashboard', label: 'Inicio', on: true },
  { icon: 'groups', label: 'Parties' },
  { icon: 'auto_awesome', label: 'Quests' },
  { icon: 'military_tech', label: 'Torneos' },
  { icon: 'leaderboard', label: 'Ranking' },
  { icon: 'forum', label: 'Chat' },
];

const HUB = JSON.stringify({
  layout: 'hub',
  alt: 'StudyQuest conectado a NestJS, Socket.IO, Amazon Bedrock, PostgreSQL, DynamoDB, Amazon S3, React y AWS Lightsail.',
  center: { label: 'StudyQuest' },
  spokes: [
    { label: 'NestJS', icon: 'nestjs' },
    { label: 'Socket.IO', icon: 'logos:socket.io' },
    { label: 'Amazon Bedrock', icon: 'aws' },
    { label: 'PostgreSQL', icon: 'postgres' },
    { label: 'DynamoDB', icon: 'logos:aws-dynamodb' },
    { label: 'Amazon S3', icon: 'logos:aws-s3' },
    { label: 'React', icon: 'react' },
    { label: 'Lightsail', icon: 'logos:aws-lightsail' },
  ],
});

const STACK: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['NestJS 11', 'Socket.IO', 'PostgreSQL 16 + TypeORM', 'DynamoDB'] },
  { group: 'IA, archivos e infra', items: ['Amazon Bedrock', 'MarkItDown (PDF → texto)', 'Amazon S3', 'AWS Lightsail + Caddy'] },
  { group: 'Frontend', items: ['React 19 + Vite', 'Tailwind CSS 4', 'Zustand', 'Framer Motion'] },
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: '¿Necesito una cuenta para usar la app?',
    a: 'Sí. StudyQuest no tiene vistas públicas: el botón te lleva al login de la app. El registro es gratis.',
  },
  {
    q: '¿Cómo se arman las parties de estudio?',
    a: 'El matchmaking agrupa salas por materia en tiempo real. En Party Discovery ves el nivel promedio, los miembros, el líder y si hay una quest activa.',
  },
  {
    q: '¿De dónde saca la app las preguntas?',
    a: 'De tus apuntes o de un PDF. MarkItDown pasa el PDF a texto y un LLM en Amazon Bedrock arma el quiz.',
  },
  {
    q: '¿Qué cuenta en el ranking de StudyQuest?',
    a: 'El ELO competitivo, el win rate, las rachas y las insignias. El leaderboard es global o por materia, con torneos activos y próximos.',
  },
  {
    q: '¿Quién hizo StudyQuest?',
    a: (
      <>
        <a className="link" href={PORTFOLIO_URL}>
          Lorenzo Graizzaro
        </a>
        , como proyecto de portfolio. El código está en GitHub, en LorenGrz/StudyQuest.
      </>
    ),
  },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Saltar al contenido
          </a>
          <Logo />
          <nav className="nav__links" aria-label="Principal">
            <div className="nav__item">
              <a className="nav__link" href="#salas">
                Producto{' '}
                <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <div className="nav__menu">
                <div className="wrap grid">
                  <div className="menu-col span-3">
                    <p className="t-label">Estudiar en grupo</p>
                    <a href="#salas">
                      Salas<span>Matchmaking por materia</span>
                    </a>
                    <a href="#pantallas">
                      Pantallas<span>Dashboard y Party Discovery</span>
                    </a>
                  </div>
                  <div className="menu-col span-3">
                    <p className="t-label">Progresar</p>
                    <a href="#funciones">
                      Funciones<span>Quests, ELO, rachas y rankings</span>
                    </a>
                    <a href="#stack">
                      Stack<span>NestJS, Socket.IO y Bedrock</span>
                    </a>
                  </div>
                  <a className="menu-card span-3 start-10" href="#pantallas">
                    <div className="panel">
                      <img className="frame__img menu-shot" src={`${base}/dashboard.png`} alt="Dashboard de StudyQuest con XP, party activa y quests del día" />
                    </div>
                    <span className="t-card">Dashboard</span>
                    <span className="t-small muted">Tu XP, tu party y las quests del día</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#funciones">
                Funciones
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#stack">
                Stack
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#faq">
                Preguntas
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={APP_URL}>
              Probar la app
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menú">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* hero: collage. The words on span-5; the app's dashboard on the lit ground (gradient-mesh) at the right, cut
            by its frame, and one small card over its lower-left corner that shows a quest built from a PDF (its loop). */}
        <section className="hero hero--collage" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text grid hero__grid">
              <div className="hero__text span-5">
                <h1 id="hero-h">App de estudio en grupo con quests de IA</h1>
                <p className="hero__lead">
                  StudyQuest te junta en salas con gente de tu materia, en tiempo real, y convierte tus apuntes o PDFs en
                  quizzes con un LLM en Amazon Bedrock.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href={APP_URL}>
                    Probar la app
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href={REPO_URL}>
                    Ver el código
                  </a>
                </div>
                <p className="hero__proof">El registro es gratis. Corre sobre NestJS 11, React 19 y Amazon Bedrock.</p>
              </div>
              <div
                className="hero__art span-6 start-7"
                data-fx="gradient-mesh"
                data-fx-seed="41"
                role="img"
                aria-label="El dashboard de StudyQuest con las quests del día, y una quest armada desde un PDF"
              >
                <div className="ly-piece ly-piece--main d-win d-win--dark" aria-hidden="true">
                  <div className="d-win__bar">
                    <span className="d-win__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>
                      StudyQuest · <b>Inicio</b>
                    </span>
                  </div>
                  <div className="d-win__body">
                    <div className="d-side">
                      {SIDE.map((s) => (
                        <span key={s.label} className={s.on ? 'is-on' : undefined}>
                          <Icon name={s.icon} />
                          {s.label}
                        </span>
                      ))}
                      <span className="d-side__label">Mis materias</span>
                      <span>Algoritmos</span>
                      <span>Redes</span>
                    </div>
                    <div className="d-main">
                      <div className="d-main__head">
                        <h4>Buenas tardes, Alice García</h4>
                        <span className="sq-xp">⚡ 120 XP</span>
                      </div>
                      <div className="sq-party">
                        <span className="sq-party__dot" />
                        <span>
                          <small>Party activa</small>
                          <b>Algoritmos y Estructuras de Datos</b>
                        </span>
                        <span className="sq-party__go">Ir</span>
                      </div>
                      <div className="d-tabs">
                        <span className="is-on">Quests de hoy 3</span>
                        <span>Recomendadas</span>
                        <span>Hechas 2</span>
                      </div>
                      <div className="d-rows">
                        {QUESTS.map((q) => (
                          <div className="d-row" key={q.title}>
                            <span className="d-thumb" style={{ background: q.thumb }} />
                            <div>
                              <b>{q.title}</b>
                              <small>{q.meta}</small>
                            </div>
                            <span className="num">{q.xp}</span>
                            <span className={`d-chip ${q.tone ?? ''}`}>{q.chip}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="ly-piece ly-piece--note d-card" aria-hidden="true" data-ly-steps="700">
                  <div className="d-card__row">
                    <h5>Quest desde tu PDF</h5>
                    <span className="d-chip" data-step data-step-at="4">
                      Lista
                    </span>
                  </div>
                  <div className="d-note__line" data-step>
                    <i>✓</i>
                    <span>
                      <b>subredes.pdf</b> subido
                    </span>
                  </div>
                  <div className="d-note__line" data-step>
                    <i>✓</i>
                    <span>
                      Texto extraído con <b>MarkItDown</b>
                    </span>
                  </div>
                  <div className="d-note__line" data-step>
                    <i>✓</i>
                    <span>
                      Quiz de <b>10 preguntas</b> en Amazon Bedrock
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* app-frame: the product whole. Party Discovery's list beside one party's chat, in one window. */}
        <section className="section" id="salas" aria-labelledby="salas-h">
          <div className="wrap">
            <div className="grid">
              <h2 id="salas-h" className="span-5">
                Salas de estudio por materia, en tiempo real
              </h2>
              <div className="span-6 start-7 stack-4">
                <p>
                  Party Discovery lista las salas de cada materia con su nivel promedio, sus miembros y su líder. Entrás a
                  una y el chat corre por WebSockets.
                </p>
                <a className="link" href="#stack">
                  Ver el stack de tiempo real
                </a>
              </div>
            </div>
            <div
              className="ui app fill"
              role="img"
              aria-label="Party Discovery con diez salas por materia, al lado del chat de la sala de Redes de Computadoras"
              data-ui-pause-host
            >
              <div className="app__pane app__pane--list">
                <div className="ui ui-panel ui-win" data-ui="window" data-open="Con lugar" data-work="Matcheando" data-done="Completa">
                  <div className="ui-win__bar">
                    <span className="ui-dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="ui-win__crumb">
                      <span className="brand-bolt brand-bolt--sm" aria-hidden="true">
                        ⚡
                      </span>
                      StudyQuest <i>/</i> <b>Party Discovery</b>
                    </span>
                    <span className="ui-spacer" />
                    <span className="ui-win__search" aria-hidden="true">
                      <svg className="ui-icon" viewBox="0 0 16 16">
                        <circle cx="7" cy="7" r="4.5" />
                        <path d="m10.5 10.5 3 3" />
                      </svg>
                      <span className="ui-win__ph">Buscar</span>
                      <span className="ui-kbd">/</span>
                    </span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">
                        <Icon name="groups" />
                        Todas<em>10</em>
                      </span>
                      <span className="ui-win__nav">
                        <Icon name="auto_awesome" />
                        Activas<em>3</em>
                      </span>
                      <span className="ui-win__nav">
                        <Icon name="forum" />
                        Mías<em>1</em>
                      </span>
                      <span className="ui-win__label">Materias</span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Redes
                      </span>
                      <span className="ui-win__nav">
                        <span className="ui-win__hash">#</span>Algoritmos
                      </span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true">
                        <span>Líder</span>
                        <span>Materia</span>
                        <span>Estado</span>
                        <span>Lugar</span>
                      </div>
                      <ul className="ui-win__rows">
                        {PARTIES.map((p) => (
                          <li className="ui-win__row" data-row key={p.leader}>
                            <span className="ui-avatar" data-tone={p.tone}>
                              {p.initials}
                            </span>
                            <span className="ui-win__who">{p.leader}</span>
                            <span className="ui-win__sub">{p.subject}</span>
                            <span className={`ui-win__st ${p.tag ?? ''}`} data-st>
                              {p.status}
                            </span>
                            <span className="ui-win__age">{p.members}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="app__pane app__pane--open" data-ui-loop>
                <div className="ui ui-panel ui-chat" data-ui="chat">
                  <div className="ui-head">
                    <span className="ui-agent" aria-hidden="true" />
                    <div className="ui-title">Redes de Computadoras</div>
                    <span className="ui-chat__online">2/4 en la sala</span>
                    <span className="ui-spacer" />
                  </div>
                  <div className="ui-chat__body">
                    <div className="ui-chat__day">Hoy, 18:40</div>
                    <div className="ui-msg ui-msg--me" data-chat-q>
                      <span className="ui-msg__text">Subí subredes.pdf para la quest de hoy.</span>
                    </div>
                    <div className="ui-msg ui-msg--bot" data-chat-a>
                      <span className="ui-agent ui-msg__av" aria-hidden="true" />
                      <span className="ui-msg__col">
                        <span className="ui-chat__answer">
                          Quest lista: <b>10 preguntas</b> armadas con Amazon Bedrock desde tu PDF.
                        </span>
                        <span className="ui-chat__srcs">
                          <span className="ui-chat__src">
                            <FileGlyph />
                            subredes.pdf
                          </span>
                          <span className="ui-chat__src">
                            <FileGlyph />
                            Quest de la party
                          </span>
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className="ui-chat__input">
                    <span className="ui-chat__ph">Escribí un mensaje</span>
                    <span className="ui-chat__send" aria-hidden="true">
                      <svg viewBox="0 0 16 16" width="14" height="14">
                        <path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* split-text-left: the client's two screenshots, the real app as it looks. */}
        <section className="section" id="pantallas" aria-labelledby="pantallas-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 stack-6">
                <h2 id="pantallas-h">Dashboard y Party Discovery, dos pantallas de la app</h2>
                <p className="t-lead">
                  El dashboard te saluda con tu XP, tu party activa y las quests pendientes del día. Party Discovery
                  muestra cada sala con su líder, sus miembros y si tiene una quest activa.
                </p>
                <div className="shot-facts">
                  <p className="t-label">Más pantallas</p>
                  <ul>
                    <li>Perfil con estadísticas de gamificación</li>
                    <li>Torneos activos y próximos</li>
                    <li>Leaderboard global o por materia</li>
                  </ul>
                </div>
              </div>
              <div className="frame frame--split frame--lit span-6 start-7">
                <div className="stage stage--fade-b">
                  <div className="at-rise to-edge shots" style={css({ '--w': '520px', '--ay': '48px', '--ay-sm': '24px' })}>
                    <img
                      src={`${base}/dashboard.png`}
                      alt="Dashboard de StudyQuest con XP, party activa y quests del día"
                      width={455}
                      height={953}
                      loading="lazy"
                      data-source="client"
                      data-subject="StudyQuest dashboard"
                    />
                    <img
                      src={`${base}/party-discovery.png`}
                      alt="Descubrimiento de salas de estudio (Party Discovery) en StudyQuest"
                      width={471}
                      height={963}
                      loading="lazy"
                      data-source="client"
                      data-subject="StudyQuest Party Discovery"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* statement: the brand line, with the liquid-type moment (the page's one brand line, a fact under it). */}
        <section className="section statement" id="lema" data-moment="liquid-type" aria-labelledby="lema-h">
          <div className="wrap">
            <h2 id="lema-h" className="mo-lt__type">
              Estudia. Compite. Gana.
            </h2>
            <p className="t-lead">
              Cada sesión de estudio es una party: te matcheás con otros de tu materia, generás una quest y sumás
              progreso jugando en equipo.
            </p>
          </div>
        </section>

        {/* features-2x2 on a dark page: the card's box with a flush panel; one ground id (fluted-glass), a seed each. */}
        <section className="section g2" id="funciones" aria-labelledby="funciones-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head">
                <h2 id="funciones-h">
                  Progreso gamificado en StudyQuest. <span className="muted">Quests, ELO, rachas y rankings por materia.</span>
                </h2>
              </div>
              <div className="grid">
                <article className="card card--row span-6 m-nolift">
                  <h3>Arma quizzes con tus apuntes</h3>
                  <p>Subís un PDF o tus apuntes y un LLM en Amazon Bedrock arma un quiz interactivo para la party.</p>
                  <div className="panel panel--flush" data-fx="fluted-glass" data-fx-seed="11" data-fx-params='{"drift":0}'>
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit"
                        style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '40px', '--ay-sm': '24px' })}
                        data-ui-loop
                      >
                        <div className="ui ui-panel ui-checks" data-ui="checklist">
                          <div className="ui-checks__head">
                            <div className="ui-title">Quest: Subredes IPv4</div>
                            <span className="ui-spacer" />
                            <div className="ui-meta" data-checks-count>
                              2 de 5
                            </div>
                          </div>
                          <div className="ui-checks__bar">
                            <i data-checks-bar style={css({ '--k': 0.4 })} />
                          </div>
                          <ul className="ui-checks__list">
                            <li className="ui-check is-done">
                              <Check />
                              <span className="ui-check__label">Hosts en una red /26</span>
                            </li>
                            <li className="ui-check is-done">
                              <Check />
                              <span className="ui-check__label">Máscara de una red /22</span>
                            </li>
                            <li className="ui-check">
                              <Check />
                              <span className="ui-check__label">Broadcast de 192.168.4.0/25</span>
                            </li>
                            <li className="ui-check">
                              <Check />
                              <span className="ui-check__label">Clase de 172.16.0.0</span>
                            </li>
                            <li className="ui-check">
                              <Check />
                              <span className="ui-check__label">Subredes /27 en una /24</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
                <article className="card card--row span-6 m-nolift">
                  <h3>Mide tu ELO y tu win rate</h3>
                  <p>El perfil muestra tu ELO competitivo, tu win rate y tus estadísticas de cada materia.</p>
                  <div className="panel panel--flush" data-fx="fluted-glass" data-fx-seed="23" data-fx-params='{"drift":0}'>
                    <div className="stage stage--fade-b">
                      <div
                        className="at-rise fit to-edge"
                        style={css({ '--fit-max': '420px', '--ax': 'max(24px, 50% - 210px)', '--ay': '40px', '--ay-sm': '24px' })}
                      >
                        <div className="ui ui-panel ui-stat" data-ui="stat" data-from="1180" data-to="1240" data-suffix="" data-ui-opts='{"fill":true}'>
                          <div className="ui-stat__head">
                            <div className="ui-stat__top">
                              <span className="ui-stat__label">ELO competitivo</span>
                              <span className="ui-stat__range">Últimos 14 días</span>
                            </div>
                            <div className="ui-stat__line">
                              <span className="ui-stat__num" data-stat-num>
                                1240
                              </span>
                              <span className="ui-chip ui-chip--plain ui-stat__delta">+60</span>
                              <span className="ui-stat__sub">win rate 58%</span>
                            </div>
                          </div>
                          <div className="ui-stat__chart">
                            <svg className="ui-stat__svg" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
                              <path className="ui-stat__grid" d="M0 30.5H400M0 60.5H400M0 90.5H400" />
                              <path className="ui-stat__cover" fillRule="evenodd" d="" />
                              <g className="ui-stat__bars">
                                <rect rx="3" x="0.00" y="49.04" width="21.14" height="70.96" />
                                <rect rx="3" x="29.14" y="40.86" width="21.14" height="79.14" />
                                <rect rx="3" x="58.29" y="44.95" width="21.14" height="75.05" />
                                <rect rx="3" x="87.43" y="36.76" width="21.14" height="83.24" />
                                <rect rx="3" x="116.57" y="42.22" width="21.14" height="77.78" />
                                <rect rx="3" x="145.71" y="34.04" width="21.14" height="85.96" />
                                <rect rx="3" x="174.86" y="38.13" width="21.14" height="81.87" />
                                <rect rx="3" x="204.00" y="29.94" width="21.14" height="90.06" />
                                <rect rx="3" x="233.14" y="35.40" width="21.14" height="84.60" />
                                <rect rx="3" x="262.29" y="25.85" width="21.14" height="94.15" />
                                <rect rx="3" x="291.43" y="31.31" width="21.14" height="88.69" />
                                <rect rx="3" x="320.57" y="23.12" width="21.14" height="96.88" />
                                <rect rx="3" x="349.71" y="27.21" width="21.14" height="92.79" />
                                <rect rx="3" x="378.86" y="16.30" width="21.14" height="103.70" />
                              </g>
                            </svg>
                            <div className="ui-stat__axis" aria-hidden="true">
                              <span>1 dic</span>
                              <span>8 dic</span>
                              <span>Hoy</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
            <div className="grid">
              <article className="card card--row span-6 m-nolift">
                <h3>Cuenta tus rachas e insignias</h3>
                <p>Las rachas de estudio y las insignias desbloqueables quedan en tu perfil, al lado de tu XP.</p>
                <div className="panel panel--flush" data-fx="fluted-glass" data-fx-seed="37" data-fx-params='{"drift":0}'>
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit"
                      style={css({
                        '--fit-max': '380px',
                        '--ax': 'max(24px, 50% - 190px)',
                        '--ay': 'calc(100% - 180px)',
                        '--ay-sm': 'calc(100% - 180px)',
                      })}
                    >
                      <div className="ui ui-notify" data-ui="notify">
                        <ul className="ui-notify__list" data-notify-list>
                          <li className="ui-note">
                            <span className="ui-agent ui-note__av" aria-hidden="true" />
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Racha de 7 días<time>ahora</time>
                              </span>
                              <span className="ui-note__body">Estudiaste todos los días de la semana</span>
                            </span>
                            <span className="ui-btn ui-btn--sm ui-note__btn">Ver</span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-avatar ui-note__av" data-tone="3">
                              AG
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                Insignia desbloqueada<time>2 h</time>
                              </span>
                              <span className="ui-note__body">Primera quest perfecta en Redes</span>
                            </span>
                          </li>
                          <li className="ui-note">
                            <span className="ui-note__ico">
                              <svg className="ui-icon" viewBox="0 0 16 16">
                                <path d="m3.5 8.4 2.8 2.8 6.2-6.4" />
                              </svg>
                            </span>
                            <span className="ui-note__text">
                              <span className="ui-note__title">
                                +40 XP<time>ayer</time>
                              </span>
                              <span className="ui-note__body">Quest de Algoritmos completada</span>
                            </span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
              <article className="card card--row span-6 m-nolift">
                <h3>Ordena el leaderboard por materia</h3>
                <p>Rankings globales o filtrados por materia, con los torneos activos y los próximos.</p>
                <div className="panel panel--flush" data-fx="fluted-glass" data-fx-seed="53" data-fx-params='{"drift":0}'>
                  <div className="stage stage--fade-b">
                    <div
                      className="at-rise fit to-edge"
                      style={css({ '--fit-max': '380px', '--ax': 'max(24px, 50% - 190px)', '--ay': '40px', '--ay-sm': '24px' })}
                    >
                      <div className="ui ui-panel ui-search" data-ui="search">
                        <div className="ui-search__field">
                          <svg className="ui-icon" viewBox="0 0 16 16">
                            <circle cx="7" cy="7" r="4.5" />
                            <path d="m10.5 10.5 3 3" />
                          </svg>
                          <span className="ui-search__q">
                            <span data-search-q>redes</span>
                            <i className="ui-search__caret" />
                          </span>
                          <kbd className="ui-search__kbd">Ctrl K</kbd>
                        </div>
                        <div className="ui-search__group">Leaderboard</div>
                        <ul className="ui-search__list" data-search-list>
                          <li className="ui-search__row is-sel">
                            <span className="ui-search__ico">
                              <Icon name="leaderboard" />
                            </span>
                            <span className="ui-search__t">
                              <b>Redes</b> de Computadoras
                            </span>
                            <span className="ui-search__m">Materia</span>
                          </li>
                          <li className="ui-search__row">
                            <span className="ui-search__ico">
                              <Icon name="military_tech" />
                            </span>
                            <span className="ui-search__t">
                              Torneo de <b>Redes</b>, activo
                            </span>
                            <span className="ui-search__m">Torneo</span>
                          </li>
                          <li className="ui-search__row">
                            <span className="ui-search__ico">
                              <Icon name="groups" />
                            </span>
                            <span className="ui-search__t">
                              Party de <b>Redes</b>, 2/4
                            </span>
                            <span className="ui-search__m">Party</span>
                          </li>
                        </ul>
                        <div className="ui-search__foot">
                          <span>
                            <kbd>&uarr;</kbd>
                            <kbd>&darr;</kbd> para moverte
                          </span>
                          <span>
                            <kbd>Enter</kbd> para abrir
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* split-text-left: how it is built, beside a hub diagram card with the real icons on its spokes. */}
        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="grid">
              <div className="span-5 stack-6">
                <h2 id="stack-h">StudyQuest corre sobre NestJS, Socket.IO y AWS</h2>
                <p className="t-lead">
                  Un backend NestJS con WebSockets sostiene el matchmaking y el chat. Un LLM en Amazon Bedrock convierte
                  tus apuntes en quests jugables. Lightsail corre la API, DynamoDB guarda los quizzes y S3 los archivos.
                </p>
              </div>
              <div className="frame frame--split span-6 start-7">
                <div className="dg" data-diagram data-dg-still>
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: HUB }} />
                </div>
              </div>
            </div>
            <div className="grid stack-list">
              {STACK.map((g) => (
                <div className="span-4" key={g.group}>
                  <p className="t-label muted">{g.group}</p>
                  <ul className="stack-items">
                    {g.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faq: the calm section before the close, every answer open. */}
        <section className="section" id="faq" aria-labelledby="preguntas-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="preguntas-h">Preguntas sobre StudyQuest</h2>
                <p>Lo que conviene saber antes de abrir la app.</p>
                <a className="link" href={EMAIL}>
                  Escribir un email
                </a>
              </div>
              <div className="faq span-6 start-7">
                {FAQ.map((item) => (
                  <div className="faq__item" key={item.q}>
                    <h3>{item.q}</h3>
                    <p>{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Probá StudyQuest con tu cuenta</h2>
              <p>El registro es gratis. El botón abre el login de la app.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href={APP_URL}>
              Probar la app
              <Arrow />
            </a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <Logo />
                <p className="footer__lede">Estudio en grupo con quests de IA.</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Producto</h3>
                <ul>
                  <li>
                    <a href="#salas">Salas</a>
                  </li>
                  <li>
                    <a href="#pantallas">Pantallas</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Funciones</h3>
                <ul>
                  <li>
                    <a href="#funciones">Funciones</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Stack</h3>
                <ul>
                  <li>
                    <a href="#stack">Stack</a>
                  </li>
                  <li>
                    <a href={REPO_URL}>Ver el código</a>
                  </li>
                </ul>
              </div>
              <div className="span-2 footer__col">
                <h3>Preguntas</h3>
                <ul>
                  <li>
                    <a href="#faq">Preguntas</a>
                  </li>
                  <li>
                    <a href={EMAIL}>Escribir un email</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer__legal">
              <span>
                &copy; 2026 StudyQuest, proyecto de portfolio de <a href={PORTFOLIO_URL}>Lorenzo Graizzaro</a>
              </span>
              <div className="socials" />
              <span className="credits">Los nombres y logos de productos son marcas de sus dueños.</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

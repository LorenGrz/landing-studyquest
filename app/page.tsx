import { base } from '../lib/base';

const APP_URL = 'https://lorengrz.github.io/StudyQuest/';
const REPO_URL = 'https://github.com/LorenGrz/StudyQuest';
const PORTFOLIO_URL = 'https://lorengrz.github.io/';

const screen = (name: string) => `${base}/screens/${name}.webp`;

const STEPS = [
  { n: '01', title: 'Subí tus apuntes', text: 'Un PDF o un DOCX con tu material.' },
  { n: '02', title: 'La IA arma la quest', text: 'Un LLM en Amazon Bedrock convierte el material en preguntas.' },
  { n: '03', title: 'Jugala con tu party', text: 'En una sala de tu materia, en tiempo real y con chat.' },
] as const;

const SCREENS = [
  { file: 'dashboard', name: 'Inicio', alt: 'Inicio de StudyQuest con la party activa, las quests del día y tus materias.' },
  { file: 'party', name: 'Party Discovery', alt: 'Party Discovery: la tarjeta de una sala de Redes de Computadoras con su líder y 2 de 4 miembros.' },
  { file: 'profile', name: 'Perfil', alt: 'Perfil con liga, ELO competitivo, win rate, quests completadas, racha e insignias.' },
  { file: 'tournaments', name: 'Torneos', alt: 'Torneos activos y próximos con la tabla de clasificación por materia.' },
] as const;

const STACK = [
  { group: 'Frontend', items: ['React 19', 'Vite', 'Zustand', 'Socket.IO client'] },
  { group: 'Backend', items: ['NestJS 11', 'Socket.IO', 'TypeORM'] },
  { group: 'IA', items: ['Amazon Bedrock', 'MarkItDown'] },
  { group: 'Datos', items: ['PostgreSQL', 'DynamoDB', 'Amazon S3'] },
  { group: 'Infra', items: ['Docker', 'AWS Lightsail', 'GitHub Pages'] },
] as const;

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="StudyQuest, inicio">
      <span aria-hidden className="logo__mark">
        ⚡
      </span>
      StudyQuest
    </a>
  );
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Saltar al contenido
      </a>
      <header className="nav">
        <div className="wrap nav__row">
          <Logo />
          <nav aria-label="Secciones" className="nav__links">
            <a href="#como">Cómo funciona</a>
            <a href="#pantallas">Pantallas</a>
            <a href="#stack">Stack</a>
          </nav>
          <a className="btn btn--primary btn--sm" href={APP_URL}>
            Probar la app
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero__grid">
            <div className="hero__copy enter">
              <h1>
                Estudiá en grupo con <span className="accent">quests de IA</span>
              </h1>
              <p className="lead">Subí tus apuntes, la IA arma el quiz y lo jugás en tiempo real con tu party.</p>
              <div className="actions">
                <a className="btn btn--primary" href={APP_URL}>
                  Probar la app
                </a>
                <a className="btn btn--ghost" href={REPO_URL}>
                  Ver el código
                </a>
              </div>
            </div>
            <div aria-hidden className="hero__phones enter enter--late">
              <figure className="phone phone--back">
                <img alt="" height={953} src={screen('dashboard')} width={455} />
              </figure>
              <figure className="phone phone--front">
                <img alt="" height={963} src={screen('party')} width={471} />
              </figure>
            </div>
          </div>
        </section>

        <section className="section" id="como">
          <div className="wrap">
            <h2>Cómo funciona</h2>
            <ol className="steps">
              {STEPS.map((step) => (
                <li className="step" key={step.n}>
                  <span className="step__n">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--band" id="pantallas">
          <div className="wrap">
            <h2>Pantallas de la app</h2>
            <ul className="screens">
              {SCREENS.map((s) => (
                <li className="screens__item" key={s.file}>
                  <p className="screens__name">{s.name}</p>
                  <figure className="phone">
                    <img alt={s.alt} height={968} loading="lazy" src={screen(s.file)} width={480} />
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section" id="stack">
          <div className="wrap">
            <h2>Stack</h2>
            <dl className="stack">
              {STACK.map((row) => (
                <div className="stack__row" key={row.group}>
                  <dt>{row.group}</dt>
                  <dd>
                    {row.items.map((item) => (
                      <span className="chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="close">
          <div className="wrap close__inner">
            <h2>Armá tu party</h2>
            <div className="actions">
              <a className="btn btn--primary" href={APP_URL}>
                Probar la app
              </a>
              <a className="btn btn--ghost" href={REPO_URL}>
                Ver el código
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <Logo />
          <a className="link" href={PORTFOLIO_URL}>
            Hecho por Lorenzo Graizzaro
          </a>
        </div>
      </footer>
    </>
  );
}

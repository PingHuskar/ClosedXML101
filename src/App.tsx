import { useEffect, useState } from 'react';
import { LANGS, useI18n, type UIKey } from './i18n';
import { Home } from './pages/Home';
import { Tutorial } from './pages/Tutorial';
import { Snippets } from './pages/Snippets';
import { Cheatsheet } from './pages/Cheatsheet';
import { Quiz } from './pages/Quiz';
import { NotFound } from './pages/NotFound';
import { lessons } from './data/lessons';
import { APP_BASE, appHref } from './base';

export type Route = { page: string; param?: string; extra: boolean; path: string };

/** A real URL path other than the app's own folder (e.g. /foo) is a 404 too. */
function isKnownPath(pathname: string) {
  return pathname === APP_BASE || pathname === APP_BASE + 'index.html';
}

function parseHash(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [page = '', param, ...rest] = raw.split('/');
  return {
    page: page || 'home',
    param: param || undefined,
    extra: rest.some(Boolean),
    path: '#/' + raw,
  };
}

const PAGES_WITHOUT_PARAM = new Set(['home', 'snippets', 'cheatsheet', 'quiz']);

/** null = route is fine; otherwise the path to report on the 404 page. */
function notFoundPath(route: Route): string | null {
  if (!isKnownPath(window.location.pathname)) return window.location.pathname + window.location.hash;
  if (route.extra) return route.path;
  if (route.page === 'tutorial') return route.param && !lessons.some((l) => l.id === route.param) ? route.path : null;
  if (!PAGES_WITHOUT_PARAM.has(route.page) || route.param) return route.path;
  return null;
}

export function go(path: string) {
  window.location.hash = '/' + path;
}

const NAV: { page: string; key: UIKey }[] = [
  { page: 'home', key: 'navHome' },
  { page: 'tutorial', key: 'navTutorial' },
  { page: 'snippets', key: 'navSnippets' },
  { page: 'cheatsheet', key: 'navCheatsheet' },
  { page: 'quiz', key: 'navQuiz' },
];

function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('cx101.theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('cx101.theme', theme);
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))] as const;
}

export default function App() {
  const { lang, setLang, t } = useI18n();
  const [route, setRoute] = useState<Route>(parseHash);
  const [theme, toggleTheme] = useTheme();

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const missing = notFoundPath(route);

  let page;
  switch (missing === null ? route.page : '404') {
    case '404':
      page = <NotFound path={missing!} />;
      break;
    case 'tutorial':
      page = <Tutorial lessonId={route.param} />;
      break;
    case 'snippets':
      page = <Snippets />;
      break;
    case 'cheatsheet':
      page = <Cheatsheet />;
      break;
    case 'quiz':
      page = <Quiz />;
      break;
    case 'home':
    default:
      page = <Home />;
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href={appHref('#/')}>
            <span className="brand-mark" aria-hidden="true">
              <span>X</span>
            </span>
            <span className="brand-name">
              ClosedXML<b>101</b>
            </span>
          </a>
          <nav className="nav" aria-label="Main">
            {NAV.map((n) => (
              <a key={n.page} href={appHref(`#/${n.page === 'home' ? '' : n.page}`)} className={missing === null && route.page === n.page ? 'active' : ''}>
                {t(n.key)}
              </a>
            ))}
          </nav>
          <div className="topbar-tools">
            <div className="lang-switch" role="group" aria-label="Language">
              {LANGS.map((l) => (
                <button key={l.code} className={lang === l.code ? 'on' : ''} onClick={() => setLang(l.code)} aria-pressed={lang === l.code}>
                  {l.label}
                </button>
              ))}
            </div>
            <button className="icon-btn" onClick={toggleTheme} title={t('theme')} aria-label={t('theme')}>
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
                  </g>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>
      <main className="main" key={missing === null ? route.page : '404'}>
        {page}
      </main>
      <footer className="footer">
        <p>{t('footer')}</p>
        <p>
          <a href="https://www.nuget.org/packages/ClosedXML/" target="_blank" rel="noreferrer">NuGet</a>
          {' · '}
          <a href="https://github.com/ClosedXML/ClosedXML" target="_blank" rel="noreferrer">GitHub</a>
          {' · '}
          <a href="https://docs.closedxml.io/" target="_blank" rel="noreferrer">Docs</a>
        </p>
      </footer>
    </div>
  );
}

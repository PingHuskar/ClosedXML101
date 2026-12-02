import { useEffect } from 'react';
import { useI18n, type UIKey } from '../i18n';
import { appHref } from '../base';

const LINKS: { href: string; key: UIKey }[] = [
  { href: '#/tutorial', key: 'navTutorial' },
  { href: '#/snippets', key: 'navSnippets' },
  { href: '#/cheatsheet', key: 'navCheatsheet' },
  { href: '#/quiz', key: 'navQuiz' },
];

/** Shown for unknown hash routes, unknown lesson ids and unknown URL paths. */
export function NotFound({ path }: { path: string }) {
  const { t } = useI18n();

  useEffect(() => {
    const prev = document.title;
    document.title = `404 — ${t('nfTitle')} · ClosedXML 101`;
    return () => {
      document.title = prev;
    };
  }, [t]);

  return (
    <div className="notfound">
      <div className="nf-sheet" aria-hidden="true">
        <div className="sheet-formula">
          <span className="fx">fx</span>
          <span className="nf-formula">=PAGE("{path}")</span>
        </div>
        <div className="nf-cell">#REF!</div>
      </div>

      <div className="nf-text">
        <p className="kicker">404</p>
        <h1>{t('nfTitle')}</h1>
        <p className="lede">{t('nfBody')}</p>
        <p className="nf-path">
          <span>{t('nfRequested')}</span> <code className="inline">{path}</code>
        </p>
        <div className="hero-actions">
          <a className="btn primary" href={appHref('#/')}>
            ← {t('nfHome')}
          </a>
        </div>
        <nav className="nf-links" aria-label={t('nfTry')}>
          <span>{t('nfTry')}</span>
          {LINKS.map((l) => (
            <a key={l.href} href={appHref(l.href)}>
              {t(l.key)}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}

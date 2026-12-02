import { useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import { snippets, snippetCategories, type SnippetCategory } from '../data/snippets';
import { CodeBlock, Rich } from '../components/CodeBlock';

export function Snippets() {
  const { t, tr } = useI18n();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<SnippetCategory | 'all'>('all');

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return snippets.filter((s) => {
      if (cat !== 'all' && s.category !== cat) return false;
      if (!q) return true;
      const hay = [s.title.en, s.title.th, s.title.zh, s.desc.en, s.desc.th, s.desc.zh, s.code].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, cat]);

  return (
    <div className="page">
      <header className="page-head">
        <h1>{t('navSnippets')}</h1>
        <p className="lede"><Rich text={t('snippetsIntro')} /></p>
      </header>

      <div className="toolbar">
        <input
          type="search"
          className="search"
          placeholder={t('search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('search')}
        />
        <div className="chips" role="group">
          <button className={cat === 'all' ? 'chip on' : 'chip'} onClick={() => setCat('all')}>
            {t('all')}
          </button>
          {snippetCategories.map((c) => (
            <button key={c.id} className={cat === c.id ? 'chip on' : 'chip'} onClick={() => setCat(c.id)}>
              {tr(c.label)}
            </button>
          ))}
        </div>
        <span className="count">
          {list.length} {t('results')}
        </span>
      </div>

      {list.length === 0 ? (
        <p className="empty">{t('noResults')}</p>
      ) : (
        <div className="snippet-grid">
          {list.map((s) => (
            <section key={s.id} className={'snippet' + (s.wide ? ' wide' : '')} id={s.id}>
              <div className="snippet-head">
                <span className="tag">{tr(snippetCategories.find((c) => c.id === s.category)!.label)}</span>
                <h2>{tr(s.title)}</h2>
                <p><Rich text={tr(s.desc)} /></p>
                {s.source && (
                  <a className="snippet-source" href={s.source.url} target="_blank" rel="noreferrer">
                    {t('portedFrom')} {s.source.label} ↗
                  </a>
                )}
              </div>
              <CodeBlock code={s.code} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { useI18n } from '../i18n';
import { cheatsheet } from '../data/cheatsheet';

function CopyCode({ code }: { code: string }) {
  const { t } = useI18n();
  const [ok, setOk] = useState(false);
  return (
    <button
      className="cheat-code"
      title={t('copy')}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(code);
          setOk(true);
          setTimeout(() => setOk(false), 1200);
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      <code>
        {code.split(/(?<=[.,(=])/).map((part, i) => (
          <span key={i}>
            {i > 0 && <wbr />}
            {part}
          </span>
        ))}
      </code>
      <span className="cheat-copied" aria-live="polite">{ok ? '✓' : ''}</span>
    </button>
  );
}

export function Cheatsheet() {
  const { t, tr } = useI18n();
  const [query, setQuery] = useState('');

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cheatsheet;
    return cheatsheet
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => [it.task.en, it.task.th, it.task.zh, it.code].join(' ').toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [query]);

  return (
    <div className="page">
      <header className="page-head">
        <h1>{t('navCheatsheet')}</h1>
        <p className="lede">{t('cheatIntro')}</p>
      </header>

      <div className="toolbar no-print">
        <input
          type="search"
          className="search"
          placeholder={t('search')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label={t('search')}
        />
        <button className="btn ghost" onClick={() => window.print()}>
          {t('print')}
        </button>
      </div>

      {groups.length === 0 ? (
        <p className="empty">{t('noResults')}</p>
      ) : (
        <div className="cheat-grid">
          {groups.map((g) => (
            <section key={g.id} className="cheat-group">
              <h2>{tr(g.title)}</h2>
              <dl>
                {g.items.map((it, i) => (
                  <div key={i} className="cheat-row">
                    <dt>{tr(it.task)}</dt>
                    <dd>
                      <CopyCode code={it.code} />
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { lessons, type Block } from '../data/lessons';
import { CodeBlock, Rich } from '../components/CodeBlock';
import { burst } from '../components/confetti';

function useDone() {
  const [done, setDone] = useState<string[]>(() => JSON.parse(localStorage.getItem('cx101.done') ?? '[]'));
  useEffect(() => localStorage.setItem('cx101.done', JSON.stringify(done)), [done]);
  const toggle = (id: string) => setDone((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  return [done, toggle] as const;
}

function BlockView({ b }: { b: Block }) {
  const { t, tr } = useI18n();
  if ('p' in b) return <p><Rich text={tr(b.p)} /></p>;
  if ('h' in b) return <h3>{tr(b.h)}</h3>;
  if ('tip' in b)
    return (
      <aside className="tip">
        <strong>{t('tip')}</strong>
        <span><Rich text={tr(b.tip)} /></span>
      </aside>
    );
  if ('list' in b)
    return (
      <ul className="checklist">
        {b.list.map((item, i) => (
          <li key={i}><Rich text={tr(item)} /></li>
        ))}
      </ul>
    );
  return <CodeBlock code={b.code} lang={b.lang} title={b.title} />;
}

export function Tutorial({ lessonId }: { lessonId?: string }) {
  const { t, tr } = useI18n();
  const [done, toggle] = useDone();
  const idx = Math.max(0, lessons.findIndex((l) => l.id === lessonId));
  const lesson = lessons[idx];
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const doneCount = done.filter((id) => lessons.some((l) => l.id === id)).length;
  const pct = Math.round((doneCount / lessons.length) * 100);
  const isDone = done.includes(lesson.id);
  const allDone = doneCount === lessons.length;

  // Celebration state: button pop, sidebar badge pop, progress pulse, finale banner.
  const btnRef = useRef<HTMLButtonElement>(null);
  const [celebrating, setCelebrating] = useState(false);
  const [poppedId, setPoppedId] = useState<string | null>(null);
  const [pulse, setPulse] = useState(0);
  const [finale, setFinale] = useState(false);

  useEffect(() => {
    if (!poppedId) return;
    const timer = setTimeout(() => setPoppedId(null), 900);
    return () => clearTimeout(timer);
  }, [poppedId]);

  // Moving to another lesson ends any running celebration.
  useEffect(() => {
    setCelebrating(false);
    setFinale(false);
  }, [lesson.id]);

  const markDone = (id: string, fromButton: boolean) => {
    toggle(id);
    setPoppedId(id);
    setPulse((n) => n + 1);
    const finishesAll = doneCount + 1 === lessons.length;
    if (fromButton) {
      setCelebrating(true);
      if (btnRef.current) burst(btnRef.current, finishesAll ? { count: 110, spread: 200, power: [220, 520] } : {});
    }
    if (finishesAll) setFinale(true);
  };

  const onToggle = () => {
    if (isDone) {
      toggle(lesson.id);
      setCelebrating(false);
      setFinale(false);
    } else markDone(lesson.id, true);
  };

  return (
    <div className="tutorial">
      <aside className="lesson-nav">
        <div className="progress">
          <div className="progress-head">
            <span>{t('progress')}</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-bar">
            <div key={pulse} className={pulse ? 'pulse' : ''} style={{ width: `${pct}%` }} />
          </div>
        </div>
        <ol>
          {lessons.map((l, i) => (
            <li key={l.id}>
              <a href={`#/tutorial/${l.id}`} className={i === idx ? 'active' : ''}>
                <span className={'num' + (done.includes(l.id) ? ' done' : '') + (poppedId === l.id ? ' pop' : '')}>
                  {done.includes(l.id) ? '✓' : i + 1}
                </span>
                <span>{tr(l.title)}</span>
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <article className="lesson">
        <p className="kicker">{t('lessonN').replace('{n}', String(idx + 1)).replace('{total}', String(lessons.length))}</p>
        <h1>{tr(lesson.title)}</h1>
        <p className="lede">{tr(lesson.summary)}</p>
        <div className="lesson-body">
          {lesson.blocks.map((b, i) => (
            <BlockView key={i} b={b} />
          ))}
        </div>

        <div className="lesson-foot">
          <button
            ref={btnRef}
            className={'btn mark-btn' + (isDone ? ' done' : ' primary') + (celebrating && isDone ? ' celebrate' : '')}
            onClick={onToggle}
            aria-pressed={isDone}
          >
            {isDone ? (
              <>
                <svg className="check-icon" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                  <circle cx="10" cy="10" r="8.5" />
                  <path d="M6 10.4l2.6 2.6L14.2 7.4" />
                </svg>
                {t('done')}
              </>
            ) : (
              t('markDone')
            )}
          </button>
          {allDone && (
            <div className={'finale' + (finale ? ' enter' : '')} role={finale ? 'status' : undefined}>
              <span className="finale-badge" aria-hidden="true">
                {lessons.length}/{lessons.length}
              </span>
              <div>
                <strong>{t('allDoneTitle')}</strong>
                <p>{t('allDoneBody')}</p>
              </div>
              <a className="btn primary" href="#/quiz">
                {t('takeQuiz')} →
              </a>
            </div>
          )}
          <div className="pager">
            {prev ? (
              <a className="btn ghost" href={`#/tutorial/${prev.id}`}>
                ← {t('prev')}
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a
                className="btn ghost"
                href={`#/tutorial/${next.id}`}
                onClick={() => !isDone && markDone(lesson.id, false)}
              >
                {t('next')}: {tr(next.title)} →
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

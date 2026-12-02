import { useEffect, useState } from 'react';
import { useI18n, type L } from '../i18n';
import { quiz } from '../data/quiz';
import { lessons } from '../data/lessons';
import { CodeBlock, Rich } from '../components/CodeBlock';

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

/** A fresh random option order for every question, so the right answer is not always in the same slot. */
function shuffledOrders(): number[][] {
  return quiz.map((q) => {
    const order = q.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  });
}

export function Quiz() {
  const { t, tr } = useI18n();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState(() => Number(localStorage.getItem('cx101.best') ?? 0));
  const [orders, setOrders] = useState(shuffledOrders);

  const opt = (o: string | L) => (typeof o === 'string' ? o : tr(o));
  const isCode = (o: string | L) => typeof o === 'string';

  const q = quiz[i];
  const score = answers.filter((a, idx) => a === quiz[idx].answer).length;

  const check = () => {
    if (picked === null) return;
    setChecked(true);
    setAnswers((a) => [...a, picked]);
  };

  const advance = () => {
    if (i + 1 < quiz.length) {
      setI(i + 1);
      setPicked(null);
      setChecked(false);
    } else {
      const final = answers.filter((a, idx) => a === quiz[idx].answer).length;
      if (final > best) {
        setBest(final);
        localStorage.setItem('cx101.best', String(final));
      }
      setFinished(true);
    }
  };

  const restart = () => {
    setI(0);
    setPicked(null);
    setChecked(false);
    setAnswers([]);
    setFinished(false);
    setOrders(shuffledOrders());
  };

  // Keyboard: A-D or 1-4 pick an option, ↑/↓ move the pick, Enter checks / goes on, R retries.
  // Uses e.code (physical key) so it works on Thai and Chinese keyboard layouts too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) return;

      if (finished) {
        if (e.code === 'KeyR') {
          e.preventDefault();
          restart();
        }
        return;
      }

      const order = orders[i];
      const m = /^(?:Key([A-E])|Digit([1-5])|Numpad([1-5]))$/.exec(e.code);
      if (m && !checked) {
        const pos = m[1] ? m[1].charCodeAt(0) - 65 : Number(m[2] ?? m[3]) - 1;
        if (pos < order.length) {
          e.preventDefault();
          setPicked(order[pos]);
        }
        return;
      }
      if ((e.code === 'ArrowDown' || e.code === 'ArrowUp') && !checked) {
        e.preventDefault();
        const cur = picked === null ? -1 : order.indexOf(picked);
        const step = e.code === 'ArrowDown' ? 1 : -1;
        const next = cur === -1 ? (step === 1 ? 0 : order.length - 1) : (cur + step + order.length) % order.length;
        setPicked(order[next]);
        return;
      }
      if (e.code === 'Enter' || e.code === 'NumpadEnter') {
        e.preventDefault(); // stop a focused button from also handling the Enter
        if (!checked) check();
        else advance();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (finished) {
    const pct = score / quiz.length;
    const verdict = pct >= 0.85 ? t('verdictGreat') : pct >= 0.6 ? t('verdictOk') : t('verdictLow');
    return (
      <div className="page quiz">
        <header className="page-head">
          <h1>{t('navQuiz')}</h1>
        </header>
        <div className="score-card">
          <p className="kicker">{t('score')}</p>
          <p className="score-big">
            {score}
            <span>/{quiz.length}</span>
          </p>
          <p>{verdict}</p>
          <p className="muted">
            {t('best')}: {Math.max(best, score)}/{quiz.length}
          </p>
          <button className="btn primary" onClick={restart} aria-keyshortcuts="R">
            {t('retry')} <kbd>R</kbd>
          </button>
        </div>

        <h2 className="review-title">{t('review')}</h2>
        <ol className="review">
          {quiz.map((qq, idx) => {
            const ok = answers[idx] === qq.answer;
            const lesson = lessons.find((l) => l.id === qq.lesson);
            return (
              <li key={qq.id} className={ok ? 'ok' : 'bad'}>
                <p className="review-q">
                  <span className="mark">{ok ? '✓' : '✗'}</span>
                  <Rich text={tr(qq.q)} />
                </p>
                {!ok && (
                  <p className="muted">
                    {t('yourAnswer')}: <span className={isCode(qq.options[answers[idx]]) ? 'mono' : ''}>{opt(qq.options[answers[idx]])}</span>
                    <br />
                    {t('correctAnswer')}: <span className={isCode(qq.options[qq.answer]) ? 'mono' : ''}>{opt(qq.options[qq.answer])}</span>
                  </p>
                )}
                {!ok && lesson && (
                  <a href={`#/tutorial/${lesson.id}`} className="review-link">
                    → {tr(lesson.title)}
                  </a>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const correct = checked && picked === q.answer;

  return (
    <div className="page quiz">
      <header className="page-head">
        <h1>{t('navQuiz')}</h1>
        <p className="lede">{t('quizIntro')}</p>
      </header>

      <div className="quiz-progress" aria-hidden="true">
        {quiz.map((qq, idx) => (
          <span
            key={qq.id}
            className={
              idx < answers.length ? (answers[idx] === qq.answer ? 'ok' : 'bad') : idx === i ? 'cur' : ''
            }
          />
        ))}
      </div>

      <div className="quiz-card">
        <p className="kicker">
          {t('questionN').replace('{n}', String(i + 1)).replace('{total}', String(quiz.length))}
        </p>
        <h2>
          <Rich text={tr(q.q)} />
        </h2>
        {q.code && <CodeBlock code={q.code} />}

        <div className="options" role="radiogroup">
          {orders[i].map((idx, pos) => {
            const o = q.options[idx];
            let cls = 'option';
            if (picked === idx) cls += ' picked';
            if (checked && idx === q.answer) cls += ' right';
            if (checked && picked === idx && idx !== q.answer) cls += ' wrong';
            return (
              <button
                key={idx}
                className={cls}
                role="radio"
                aria-checked={picked === idx}
                aria-keyshortcuts={`${LETTERS[pos]} ${pos + 1}`}
                disabled={checked}
                onClick={() => setPicked(idx)}
              >
                <span className="letter">{LETTERS[pos]}</span>
                <span className={isCode(o) ? 'mono' : ''}>{opt(o)}</span>
              </button>
            );
          })}
        </div>

        {checked && (
          <div className={'feedback ' + (correct ? 'ok' : 'bad')}>
            <strong>{correct ? t('correct') : t('wrong')}</strong>
            <p>
              <Rich text={tr(q.explain)} />
            </p>
          </div>
        )}

        <div className="quiz-actions">
          {!checked ? (
            <button className="btn primary" disabled={picked === null} onClick={check} aria-keyshortcuts="Enter">
              {t('check')} <kbd>Enter</kbd>
            </button>
          ) : (
            <button className="btn primary" onClick={advance} aria-keyshortcuts="Enter">
              {i + 1 < quiz.length ? t('nextQ') : t('seeScore')} <kbd>Enter</kbd>
            </button>
          )}
        </div>
        <p className="key-hints" aria-hidden="true">
          <span><kbd>A</kbd>–<kbd>{LETTERS[q.options.length - 1]}</kbd> / <kbd>1</kbd>–<kbd>{q.options.length}</kbd> {t('keyPick')}</span>
          <span><kbd>↑</kbd><kbd>↓</kbd> {t('keyMove')}</span>
          <span><kbd>Enter</kbd> {checked ? (i + 1 < quiz.length ? t('keyNext') : t('keyScore')) : t('keyCheck')}</span>
        </p>
      </div>
    </div>
  );
}

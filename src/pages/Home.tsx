import { useI18n, type UIKey } from '../i18n';
import { CodeBlock, Rich } from '../components/CodeBlock';
import { lessons } from '../data/lessons';
import { snippets } from '../data/snippets';
import { quiz } from '../data/quiz';
import { cheatsheet } from '../data/cheatsheet';

const heroCode = `using var wb = new XLWorkbook();
var ws = wb.AddWorksheet("Sales");

ws.Cell("A1").InsertTable(new[] {
    new { Region = "Bangkok",  Units = 120 },
    new { Region = "Shanghai", Units = 95 },
    new { Region = "London",   Units = 64 },
});
ws.Cell("B5").FormulaA1 = "SUM(B2:B4)";

wb.SaveAs("sales.xlsx");`;

const grid = [
  ['Region', 'Units'],
  ['Bangkok', '120'],
  ['Shanghai', '95'],
  ['London', '64'],
  ['', '279'],
];

function SheetPreview() {
  return (
    <div className="sheet" aria-label="sales.xlsx preview">
      <div className="sheet-title">
        <span className="sheet-dot" />
        sales.xlsx
      </div>
      <div className="sheet-formula">
        <span className="fx">fx</span>
        <span>=SUM(B2:B4)</span>
      </div>
      <table>
        <thead>
          <tr>
            <th />
            <th>A</th>
            <th className="sel-col">B</th>
            <th>C</th>
          </tr>
        </thead>
        <tbody>
          {grid.map((row, r) => (
            <tr key={r}>
              <th className={r === 4 ? 'sel-col' : ''}>{r + 1}</th>
              {row.map((v, c) => (
                <td
                  key={c}
                  className={[r === 0 ? 'hdr' : r % 2 === 0 ? 'band' : '', c === 1 ? 'num' : '', r === 4 && c === 1 ? 'active' : '']
                    .join(' ')
                    .trim()}
                >
                  {v}
                </td>
              ))}
              <td />
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sheet-tabs">
        <span className="tab on">Sales</span>
      </div>
    </div>
  );
}

export function Home() {
  const { t } = useI18n();
  const cards: { href: string; title: UIKey; body: UIKey; count: number }[] = [
    { href: '#/tutorial', title: 'navTutorial', body: 'cardTutorial', count: lessons.length },
    { href: '#/snippets', title: 'navSnippets', body: 'cardSnippets', count: snippets.length },
    { href: '#/cheatsheet', title: 'navCheatsheet', body: 'cardCheatsheet', count: cheatsheet.reduce((n, g) => n + g.items.length, 0) },
    { href: '#/quiz', title: 'navQuiz', body: 'cardQuiz', count: quiz.length },
  ];

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="kicker">{t('heroKicker')}</p>
          <h1>{t('heroTitle')}</h1>
          <p className="lede">{t('heroBody')}</p>
          <div className="install">
            <span className="install-label">{t('installLabel')}</span>
            <CodeBlock code="dotnet add package ClosedXML" lang="shell" />
          </div>
          <div className="hero-actions">
            <a className="btn primary" href="#/tutorial">
              {t('startTutorial')} →
            </a>
            <a className="btn" href="#/quiz">
              {t('takeQuiz')}
            </a>
          </div>
        </div>
        <div className="hero-demo">
          <CodeBlock code={heroCode} title="Program.cs" />
          <div className="arrow-down" aria-hidden="true">↓</div>
          <SheetPreview />
        </div>
      </section>

      <section className="cards">
        {cards.map((c, i) => (
          <a key={c.href} href={c.href} className="card">
            <span className="card-num">0{i + 1}</span>
            <h2>{t(c.title)}</h2>
            <p>{t(c.body)}</p>
            <span className="card-count">{c.count}</span>
          </a>
        ))}
      </section>

      <section className="facts">
        <h2>{t('factsTitle')}</h2>
        <ul>
          {(['fact1', 'fact2', 'fact3', 'fact4'] as UIKey[]).map((k) => (
            <li key={k}>
              <Rich text={t(k)} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

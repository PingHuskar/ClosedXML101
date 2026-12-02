import { useState, type ReactNode } from 'react';
import { useI18n } from '../i18n';

const KEYWORDS = new Set(
  (
    'using var new return if else for foreach in while do break continue true false null void public private ' +
    'protected internal static class record struct interface async await int long double decimal string bool ' +
    'object byte char float out ref this base namespace try catch finally throw typeof is as get set init ' +
    'readonly const switch case default nameof'
  ).split(' '),
);

const TOKEN_RE =
  /(\/\/[^\n]*)|(\$?@?"(?:[^"\\]|\\.|"")*")|('(?:[^'\\]|\\.)')|(\b\d+(?:\.\d+)?[mMdDfFlL]?\b)|([A-Za-z_][A-Za-z0-9_]*)|(\s+)|(.)/g;

function highlightCSharp(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(code))) {
    const [text, comment, str, chr, num, ident] = m;
    const key = i++;
    if (comment) out.push(<span key={key} className="tk-com">{text}</span>);
    else if (str || chr) out.push(<span key={key} className="tk-str">{text}</span>);
    else if (num) out.push(<span key={key} className="tk-num">{text}</span>);
    else if (ident) {
      const rest = code.slice(TOKEN_RE.lastIndex);
      if (KEYWORDS.has(ident)) out.push(<span key={key} className="tk-kw">{text}</span>);
      else if (/^[A-Z]/.test(ident) && !/^\s*\(/.test(rest)) out.push(<span key={key} className="tk-type">{text}</span>);
      else if (/^\s*[(<]/.test(rest)) out.push(<span key={key} className="tk-fn">{text}</span>);
      else out.push(text);
    } else out.push(text);
  }
  return out;
}

function highlightShell(code: string): ReactNode[] {
  return code.split('\n').flatMap((line, idx) => {
    const parts: ReactNode[] = [];
    if (idx > 0) parts.push('\n');
    if (line.trim().startsWith('#')) parts.push(<span key={idx} className="tk-com">{line}</span>);
    else {
      const [cmd, ...rest] = line.split(' ');
      parts.push(<span key={idx} className="tk-fn">{cmd}</span>, rest.length ? ' ' + rest.join(' ') : '');
    }
    return parts;
  });
}

export function CodeBlock({ code, lang = 'csharp', title }: { code: string; lang?: 'csharp' | 'shell'; title?: string }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <div className="code">
      <div className="code-bar">
        <span className="code-lang">{title ?? (lang === 'shell' ? 'shell' : 'C#')}</span>
        <button className="code-copy" onClick={copy} aria-live="polite">
          {copied ? '✓ ' + t('copied') : t('copy')}
        </button>
      </div>
      <pre>
        <code>{lang === 'shell' ? highlightShell(code) : highlightCSharp(code)}</code>
      </pre>
    </div>
  );
}

/** Renders `inline code` and **bold** inside translated prose. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('`') ? (
          <code key={i} className="inline">{p.slice(1, -1)}</code>
        ) : p.startsWith('**') ? (
          <strong key={i}>{p.slice(2, -2)}</strong>
        ) : (
          p
        ),
      )}
    </>
  );
}

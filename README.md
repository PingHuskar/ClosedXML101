# ClosedXML 101

A React + TypeScript learning site for [ClosedXML](https://www.nuget.org/packages/ClosedXML/) with a
**tutorial**, **snippets**, a **cheatsheet** and a **quiz**, in **English, ไทย and 中文**.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/, served from the site root
BASE_PATH=/closedxml101/ npm run build   # when hosting in a sub-folder (e.g. GitHub Pages project site)
```

The build also writes `dist/404.html` (a copy of `index.html`). Hosts such as GitHub Pages, Netlify and
Cloudflare Pages serve it for unknown URLs, and the app then shows its own 404 page.

## Structure

| Path | What |
| --- | --- |
| `src/i18n.tsx` | Language context, UI strings (EN/TH/ZH), auto-detects browser language, persists choice |
| `src/data/lessons.ts` | 10 tutorial lessons (paragraphs, headings, tips, code) |
| `src/data/snippets.ts` | 26 copy-paste recipes in 7 categories, incl. C# ports of genthaiid and installment-plan |
| `src/data/cheatsheet.ts` | 72 one-liners in 8 groups |
| `src/data/quiz.ts` | 16 multiple-choice questions with explanations, linked to lessons |
| `src/components/CodeBlock.tsx` | Dependency-free C# / shell highlighter with copy button |
| `src/pages/*` | Home, Tutorial, Snippets, Cheatsheet, Quiz, NotFound (404) |

Every translatable field is an `{ en, th, zh }` object, so adding content means adding one object with three strings.
Code samples are shared across languages.

## Features

- Hash routing (`#/tutorial/tables`), so it works on any static host
- 404 page for unknown routes (`#/nope`), unknown lessons (`#/tutorial/nope`) and unknown paths (`/foo`)
- Lesson progress, quiz best score, language and theme saved in `localStorage`
- Light/dark theme, responsive down to 375 px, print-friendly cheatsheet
- Search + category filters on snippets and cheatsheet (searches all three languages)
- Quiz option order is shuffled on each attempt

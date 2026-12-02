import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'th' | 'zh';
export type L = Record<Lang, string>;

export const LANGS: { code: Lang; label: string; html: string }[] = [
  { code: 'en', label: 'EN', html: 'en' },
  { code: 'th', label: 'ไทย', html: 'th' },
  { code: 'zh', label: '中文', html: 'zh-CN' },
];

const ui = {
  appName: { en: 'ClosedXML 101', th: 'ClosedXML 101', zh: 'ClosedXML 101' },
  navHome: { en: 'Home', th: 'หน้าแรก', zh: '首页' },
  navTutorial: { en: 'Tutorial', th: 'บทเรียน', zh: '教程' },
  navSnippets: { en: 'Snippets', th: 'โค้ดตัวอย่าง', zh: '代码片段' },
  navCheatsheet: { en: 'Cheatsheet', th: 'ชีทสรุป', zh: '速查表' },
  navQuiz: { en: 'Quiz', th: 'แบบทดสอบ', zh: '测验' },

  heroKicker: { en: 'Learn ClosedXML for .NET', th: 'เรียน ClosedXML สำหรับ .NET', zh: '学习 .NET 的 ClosedXML' },
  heroTitle: {
    en: 'Create, read and style Excel files in C# — no Excel required.',
    th: 'สร้าง อ่าน และจัดรูปแบบไฟล์ Excel ด้วย C# — ไม่ต้องติดตั้ง Excel',
    zh: '用 C# 创建、读取和美化 Excel 文件 —— 无需安装 Excel。',
  },
  heroBody: {
    en: 'ClosedXML is an open-source (MIT) .NET library that wraps the OpenXML SDK in a friendly, Excel-like API for .xlsx and .xlsm workbooks. This site walks you from your first workbook to tables, formulas, styling and web downloads.',
    th: 'ClosedXML เป็นไลบรารี .NET แบบโอเพนซอร์ส (MIT) ที่ห่อ OpenXML SDK ไว้ด้วย API ที่ใช้ง่ายและคล้าย Excel สำหรับไฟล์ .xlsx และ .xlsm เว็บนี้จะพาคุณตั้งแต่สร้างเวิร์กบุ๊กแรก ไปจนถึงตาราง สูตร การจัดรูปแบบ และการดาวน์โหลดผ่านเว็บ',
    zh: 'ClosedXML 是一个开源（MIT）的 .NET 库，它把 OpenXML SDK 封装成友好、类似 Excel 的 API，用于处理 .xlsx 和 .xlsm 工作簿。本站将带你从第一个工作簿一路学到表格、公式、样式以及网页下载。',
  },
  installLabel: { en: 'Install from NuGet', th: 'ติดตั้งจาก NuGet', zh: '从 NuGet 安装' },
  startTutorial: { en: 'Start the tutorial', th: 'เริ่มบทเรียน', zh: '开始教程' },
  takeQuiz: { en: 'Take the quiz', th: 'ทำแบบทดสอบ', zh: '参加测验' },
  cardTutorial: {
    en: 'Step-by-step lessons from your first workbook to advanced features.',
    th: 'บทเรียนทีละขั้น ตั้งแต่เวิร์กบุ๊กแรกจนถึงฟีเจอร์ขั้นสูง',
    zh: '循序渐进的课程，从第一个工作簿到高级功能。',
  },
  cardSnippets: {
    en: 'Copy-paste recipes for everyday tasks, searchable by keyword.',
    th: 'สูตรโค้ดพร้อมคัดลอกสำหรับงานประจำวัน ค้นหาด้วยคีย์เวิร์ดได้',
    zh: '日常任务的即用代码，可按关键字搜索。',
  },
  cardCheatsheet: {
    en: 'One-line answers to "how do I…?" on a single page.',
    th: 'คำตอบบรรทัดเดียวสำหรับคำถาม "ทำอย่างไร…?" ในหน้าเดียว',
    zh: '一页纸搞定所有“我该怎么……？”的单行答案。',
  },
  cardQuiz: {
    en: 'Check what stuck with questions and explanations.',
    th: 'ทดสอบความเข้าใจด้วยคำถามพร้อมคำอธิบาย',
    zh: '通过带解析的题目检验学习成果。',
  },
  factsTitle: { en: 'Good to know', th: 'ควรรู้', zh: '须知' },
  fact1: {
    en: 'Works with .xlsx / .xlsm only — not the legacy binary .xls format.',
    th: 'รองรับเฉพาะ .xlsx / .xlsm — ไม่รองรับไฟล์ .xls แบบไบนารีรุ่นเก่า',
    zh: '仅支持 .xlsx / .xlsm —— 不支持旧版二进制 .xls 格式。',
  },
  fact2: {
    en: 'Targets .NET Standard 2.0, so it runs on .NET Framework 4.6.2+ and modern .NET.',
    th: 'รองรับ .NET Standard 2.0 จึงใช้ได้ทั้ง .NET Framework 4.6.2+ และ .NET รุ่นใหม่',
    zh: '面向 .NET Standard 2.0，可运行于 .NET Framework 4.6.2+ 及新版 .NET。',
  },
  fact3: {
    en: 'Does not need Microsoft Excel installed — safe for servers and containers.',
    th: 'ไม่ต้องติดตั้ง Microsoft Excel — ใช้บนเซิร์ฟเวอร์และคอนเทนเนอร์ได้อย่างปลอดภัย',
    zh: '无需安装 Microsoft Excel —— 可安全地用于服务器和容器。',
  },
  fact4: {
    en: 'XLWorkbook is IDisposable — wrap it in a using statement.',
    th: 'XLWorkbook เป็น IDisposable — ควรครอบด้วย using เสมอ',
    zh: 'XLWorkbook 实现了 IDisposable —— 请放在 using 语句中。',
  },

  lessons: { en: 'Lessons', th: 'บทเรียน', zh: '课程' },
  lessonN: { en: 'Lesson {n} / {total}', th: 'บทที่ {n} / {total}', zh: '第 {n} 课 / 共 {total} 课' },
  prev: { en: 'Previous', th: 'ก่อนหน้า', zh: '上一课' },
  next: { en: 'Next', th: 'ถัดไป', zh: '下一课' },
  markDone: { en: 'Mark as done', th: 'ทำเครื่องหมายว่าเรียนแล้ว', zh: '标记为已完成' },
  done: { en: 'Done', th: 'เรียนแล้ว', zh: '已完成' },
  allDoneTitle: {
    en: 'Tutorial complete — every lesson ticked off!',
    th: 'เรียนครบทุกบทแล้ว — ติ๊กถูกครบทุกบท!',
    zh: '教程完成 —— 所有课程都已打勾！',
  },
  allDoneBody: {
    en: 'See how much stuck: the quiz takes about five minutes.',
    th: 'มาดูกันว่าจำได้แค่ไหน แบบทดสอบใช้เวลาประมาณห้านาที',
    zh: '看看你记住了多少：测验大约需要五分钟。',
  },
  progress: { en: 'Progress', th: 'ความคืบหน้า', zh: '进度' },
  tip: { en: 'Tip', th: 'เคล็ดลับ', zh: '提示' },
  output: { en: 'Result', th: 'ผลลัพธ์', zh: '结果' },

  search: { en: 'Search…', th: 'ค้นหา…', zh: '搜索…' },
  all: { en: 'All', th: 'ทั้งหมด', zh: '全部' },
  noResults: { en: 'Nothing matches that search.', th: 'ไม่พบผลลัพธ์ที่ตรงกับการค้นหา', zh: '没有匹配的结果。' },
  copy: { en: 'Copy', th: 'คัดลอก', zh: '复制' },
  copied: { en: 'Copied', th: 'คัดลอกแล้ว', zh: '已复制' },
  results: { en: 'results', th: 'รายการ', zh: '条结果' },
  print: { en: 'Print', th: 'พิมพ์', zh: '打印' },
  portedFrom: { en: 'Ported from', th: 'พอร์ตจาก', zh: '移植自' },

  snippetsIntro: {
    en: 'Self-contained recipes. Each assumes `using ClosedXML.Excel;` at the top of the file.',
    th: 'สูตรโค้ดที่ใช้งานได้ทันที ทุกตัวอย่างถือว่ามี `using ClosedXML.Excel;` อยู่ที่ต้นไฟล์',
    zh: '独立可用的代码示例。默认文件顶部已有 `using ClosedXML.Excel;`。',
  },
  cheatIntro: {
    en: 'Variables used below: wb = XLWorkbook, ws = IXLWorksheet, c = IXLCell, r = IXLRange.',
    th: 'ตัวแปรที่ใช้ด้านล่าง: wb = XLWorkbook, ws = IXLWorksheet, c = IXLCell, r = IXLRange',
    zh: '下方使用的变量：wb = XLWorkbook，ws = IXLWorksheet，c = IXLCell，r = IXLRange。',
  },

  quizIntro: {
    en: 'Answer each question, read the explanation, and see your score at the end.',
    th: 'ตอบคำถามแต่ละข้อ อ่านคำอธิบาย แล้วดูคะแนนตอนท้าย',
    zh: '逐题作答并阅读解析，最后查看你的得分。',
  },
  questionN: { en: 'Question {n} of {total}', th: 'คำถามที่ {n} จาก {total}', zh: '第 {n} 题 / 共 {total} 题' },
  check: { en: 'Check answer', th: 'ตรวจคำตอบ', zh: '提交答案' },
  nextQ: { en: 'Next question', th: 'ข้อถัดไป', zh: '下一题' },
  seeScore: { en: 'See score', th: 'ดูคะแนน', zh: '查看得分' },
  keyPick: { en: 'choose', th: 'เลือกคำตอบ', zh: '选择' },
  keyMove: { en: 'move', th: 'เลื่อน', zh: '移动' },
  keyCheck: { en: 'check answer', th: 'ตรวจคำตอบ', zh: '提交答案' },
  keyNext: { en: 'next question', th: 'ข้อถัดไป', zh: '下一题' },
  keyScore: { en: 'see score', th: 'ดูคะแนน', zh: '查看得分' },
  correct: { en: 'Correct!', th: 'ถูกต้อง!', zh: '回答正确！' },
  wrong: { en: 'Not quite.', th: 'ยังไม่ถูก', zh: '回答错误。' },
  score: { en: 'Your score', th: 'คะแนนของคุณ', zh: '你的得分' },
  retry: { en: 'Try again', th: 'ลองอีกครั้ง', zh: '再试一次' },
  review: { en: 'Review your answers', th: 'ทบทวนคำตอบ', zh: '回顾答案' },
  yourAnswer: { en: 'Your answer', th: 'คำตอบของคุณ', zh: '你的答案' },
  correctAnswer: { en: 'Correct answer', th: 'คำตอบที่ถูก', zh: '正确答案' },
  best: { en: 'Best score', th: 'คะแนนสูงสุด', zh: '最高分' },
  verdictGreat: {
    en: 'Excellent — you are ready to ship spreadsheets.',
    th: 'ยอดเยี่ยม — คุณพร้อมสร้างสเปรดชีตใช้งานจริงแล้ว',
    zh: '太棒了 —— 你已经可以产出正式的电子表格了。',
  },
  verdictOk: {
    en: 'Solid. Revisit the lessons for the ones you missed.',
    th: 'ดีมาก ลองกลับไปทบทวนบทเรียนในข้อที่ตอบผิด',
    zh: '不错。针对答错的题目回顾一下相关课程吧。',
  },
  verdictLow: {
    en: 'Keep going — work through the tutorial and try again.',
    th: 'สู้ต่อไป — เรียนบทเรียนให้ครบแล้วลองใหม่อีกครั้ง',
    zh: '继续加油 —— 学完教程后再来挑战。',
  },

  footer: {
    en: 'Unofficial learning resource. ClosedXML is MIT-licensed and maintained by its contributors.',
    th: 'แหล่งเรียนรู้ที่ไม่เป็นทางการ ClosedXML ใช้สัญญาอนุญาต MIT และดูแลโดยผู้ร่วมพัฒนา',
    zh: '非官方学习资源。ClosedXML 采用 MIT 许可，由其贡献者维护。',
  },
  nfTitle: { en: 'Page not found', th: 'ไม่พบหน้านี้', zh: '找不到页面' },
  nfBody: {
    en: 'Like a formula pointing at a deleted cell, this link points at a page that does not exist. It may have been moved, or the address has a typo.',
    th: 'เหมือนสูตรที่อ้างถึงเซลล์ที่ถูกลบไปแล้ว ลิงก์นี้ชี้ไปยังหน้าที่ไม่มีอยู่ หน้านั้นอาจถูกย้าย หรือที่อยู่อาจพิมพ์ผิด',
    zh: '就像引用了已删除单元格的公式，这个链接指向的页面并不存在。页面可能已被移动，或者地址有拼写错误。',
  },
  nfRequested: { en: 'You asked for', th: 'ที่อยู่ที่ขอ', zh: '你访问的是' },
  nfHome: { en: 'Back to home', th: 'กลับหน้าแรก', zh: '返回首页' },
  nfTry: { en: 'Or try', th: 'หรือไปที่', zh: '或者前往' },
  theme: { en: 'Toggle theme', th: 'สลับธีม', zh: '切换主题' },
} satisfies Record<string, L>;

export type UIKey = keyof typeof ui;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: UIKey) => string; tr: (v: L) => string };
const I18nContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  const saved = localStorage.getItem('cx101.lang') as Lang | null;
  if (saved && ['en', 'th', 'zh'].includes(saved)) return saved;
  const nav = navigator.language.toLowerCase();
  if (nav.startsWith('th')) return 'th';
  if (nav.startsWith('zh')) return 'zh';
  return 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    localStorage.setItem('cx101.lang', lang);
    document.documentElement.lang = LANGS.find((l) => l.code === lang)!.html;
  }, [lang]);
  const tr = (v: L) => v[lang] ?? v.en;
  const t = (k: UIKey) => tr(ui[k]);
  return <I18nContext.Provider value={{ lang, setLang, t, tr }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}

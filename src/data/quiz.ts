import type { L } from '../i18n';

export type QuizQuestion = {
  id: string;
  q: L;
  code?: string;
  /** Options can be plain strings (code, shared across languages) or localized text. */
  options: (string | L)[];
  answer: number;
  explain: L;
  lesson: string;
};

export const quiz: QuizQuestion[] = [
  {
    id: 'q-install',
    q: {
      en: 'Which command adds ClosedXML to a .NET project?',
      th: 'คำสั่งใดใช้เพิ่ม ClosedXML ลงในโปรเจกต์ .NET?',
      zh: '哪条命令可以把 ClosedXML 添加到 .NET 项目？',
    },
    options: ['dotnet add package ClosedXML', 'npm install closedxml', 'dotnet new closedxml', 'nuget restore ClosedXML.Excel'],
    answer: 0,
    explain: {
      en: 'ClosedXML is a NuGet package; `dotnet add package ClosedXML` adds the reference to your .csproj.',
      th: 'ClosedXML เป็นแพ็กเกจ NuGet คำสั่ง `dotnet add package ClosedXML` จะเพิ่มการอ้างอิงลงใน .csproj',
      zh: 'ClosedXML 是一个 NuGet 包；`dotnet add package ClosedXML` 会把引用添加到 .csproj 中。',
    },
    lesson: 'install',
  },
  {
    id: 'q-xls',
    q: {
      en: 'Which file format can ClosedXML NOT open?',
      th: 'ClosedXML เปิดไฟล์รูปแบบใดไม่ได้?',
      zh: 'ClosedXML 无法打开哪种文件格式？',
    },
    options: ['.xlsx', '.xlsm', '.xls', { en: 'An .xlsx file held in a MemoryStream', th: 'ไฟล์ .xlsx ที่อยู่ใน MemoryStream', zh: '保存在 MemoryStream 中的 .xlsx 文件' }],
    answer: 2,
    explain: {
      en: 'ClosedXML reads and writes the OpenXML formats (.xlsx, .xlsm). The legacy binary .xls format is not supported.',
      th: 'ClosedXML อ่านและเขียนรูปแบบ OpenXML (.xlsx, .xlsm) เท่านั้น ไม่รองรับรูปแบบไบนารีรุ่นเก่า .xls',
      zh: 'ClosedXML 读写 OpenXML 格式（.xlsx、.xlsm），不支持旧版二进制 .xls 格式。',
    },
    lesson: 'install',
  },
  {
    id: 'q-excel',
    q: {
      en: 'Does the server running ClosedXML need Microsoft Excel installed?',
      th: 'เซิร์ฟเวอร์ที่รัน ClosedXML ต้องติดตั้ง Microsoft Excel หรือไม่?',
      zh: '运行 ClosedXML 的服务器需要安装 Microsoft Excel 吗？',
    },
    options: [
      { en: 'Yes, it automates Excel through COM', th: 'ต้อง เพราะควบคุม Excel ผ่าน COM', zh: '需要，它通过 COM 自动化 Excel' },
      { en: 'Only on Windows', th: 'ต้องเฉพาะบน Windows', zh: '仅在 Windows 上需要' },
      { en: 'No, it writes the file format directly', th: 'ไม่ต้อง เพราะเขียนรูปแบบไฟล์โดยตรง', zh: '不需要，它直接写入文件格式' },
      { en: 'Only for formulas', th: 'ต้องเฉพาะเมื่อใช้สูตร', zh: '仅在使用公式时需要' },
    ],
    answer: 2,
    explain: {
      en: 'ClosedXML builds on the OpenXML SDK and writes the file itself, so it runs on Linux, macOS, containers and servers with no Office install.',
      th: 'ClosedXML ทำงานบน OpenXML SDK และเขียนไฟล์เอง จึงรันได้บน Linux, macOS, คอนเทนเนอร์ และเซิร์ฟเวอร์ โดยไม่ต้องติดตั้ง Office',
      zh: 'ClosedXML 基于 OpenXML SDK 自行写出文件，因此可在 Linux、macOS、容器和服务器上运行，无需安装 Office。',
    },
    lesson: 'install',
  },
  {
    id: 'q-index',
    q: {
      en: 'What does `wb.Worksheet(1)` return?',
      th: '`wb.Worksheet(1)` คืนค่าอะไร?',
      zh: '`wb.Worksheet(1)` 返回什么？',
    },
    options: [
      { en: 'The first worksheet', th: 'เวิร์กชีตแรก', zh: '第一个工作表' },
      { en: 'The second worksheet', th: 'เวิร์กชีตที่สอง', zh: '第二个工作表' },
      { en: 'A worksheet named "1"', th: 'เวิร์กชีตชื่อ "1"', zh: '名为 "1" 的工作表' },
      { en: 'It throws — indexes start at 0', th: 'throw exception เพราะ index เริ่มที่ 0', zh: '抛出异常 —— 索引从 0 开始' },
    ],
    answer: 0,
    explain: {
      en: 'ClosedXML follows Excel: worksheet positions, rows and columns are all 1-based.',
      th: 'ClosedXML ใช้แบบเดียวกับ Excel: ตำแหน่งเวิร์กชีต แถว และคอลัมน์ เริ่มนับจาก 1 ทั้งหมด',
      zh: 'ClosedXML 与 Excel 保持一致：工作表位置、行和列都从 1 开始。',
    },
    lesson: 'worksheets',
  },
  {
    id: 'q-cell',
    q: {
      en: 'Which call refers to the same cell as `ws.Cell("C2")`?',
      th: 'คำสั่งใดอ้างถึงเซลล์เดียวกับ `ws.Cell("C2")`?',
      zh: '哪个调用与 `ws.Cell("C2")` 指向同一个单元格？',
    },
    options: ['ws.Cell(3, 2)', 'ws.Cell(2, 3)', 'ws.Cell(1, 2)', 'ws.Cell(2, 2)'],
    answer: 1,
    explain: {
      en: 'The numeric overload is `Cell(row, column)`. C2 is row 2, column 3.',
      th: 'overload แบบตัวเลขคือ `Cell(แถว, คอลัมน์)` เซลล์ C2 คือแถว 2 คอลัมน์ 3',
      zh: '数字重载是 `Cell(行, 列)`。C2 位于第 2 行第 3 列。',
    },
    lesson: 'cells',
  },
  {
    id: 'q-trygetvalue',
    q: {
      en: 'You read a "Price" column from a user-uploaded file. Some cells contain text like "N/A". Which is the safest way to read it?',
      th: 'คุณอ่านคอลัมน์ "Price" จากไฟล์ที่ผู้ใช้อัปโหลด บางเซลล์มีข้อความอย่าง "N/A" วิธีใดปลอดภัยที่สุด?',
      zh: '你从用户上传的文件中读取 "Price" 列，有些单元格包含 "N/A" 这样的文本。最安全的读取方式是？',
    },
    options: ['cell.GetDouble()', 'cell.GetValue<decimal>()', 'cell.TryGetValue(out decimal price)', '(decimal)cell.Value'],
    answer: 2,
    explain: {
      en: '`TryGetValue` returns false instead of throwing when the value cannot be converted.',
      th: '`TryGetValue` คืนค่า false แทนการ throw เมื่อแปลงค่าไม่ได้',
      zh: '当值无法转换时，`TryGetValue` 返回 false 而不是抛出异常。',
    },
    lesson: 'cells',
  },
  {
    id: 'q-value-type',
    q: {
      en: 'In ClosedXML 0.100 and later, what is the type of `cell.Value`?',
      th: 'ใน ClosedXML 0.100 ขึ้นไป `cell.Value` มีชนิดข้อมูลเป็นอะไร?',
      zh: '在 ClosedXML 0.100 及以后版本中，`cell.Value` 的类型是什么？',
    },
    options: ['object', 'string', 'XLCellValue', 'dynamic'],
    answer: 2,
    explain: {
      en: '`XLCellValue` is a struct that holds one of Blank, Boolean, Number, Text, Error, DateTime or TimeSpan, with helpers like `IsNumber` and `GetNumber()`.',
      th: '`XLCellValue` เป็น struct ที่เก็บค่าชนิดใดชนิดหนึ่งจาก Blank, Boolean, Number, Text, Error, DateTime หรือ TimeSpan พร้อมตัวช่วยอย่าง `IsNumber` และ `GetNumber()`',
      zh: '`XLCellValue` 是一个结构体，可保存 Blank、Boolean、Number、Text、Error、DateTime 或 TimeSpan 之一，并提供 `IsNumber`、`GetNumber()` 等辅助成员。',
    },
    lesson: 'cells',
  },
  {
    id: 'q-insertdata',
    q: {
      en: 'You need to write 50,000 objects to a sheet. What is the best approach?',
      th: 'คุณต้องเขียนอ็อบเจกต์ 50,000 ตัวลงชีต วิธีใดดีที่สุด?',
      zh: '你需要把 50,000 个对象写入工作表，最佳做法是？',
    },
    options: [
      { en: 'Nested loops setting each cell and styling it', th: 'ลูปซ้อนกำหนดค่าและสไตล์ทีละเซลล์', zh: '用嵌套循环逐个设置单元格并设置样式' },
      'ws.Cell("A1").InsertTable(items)',
      { en: 'Build a CSV string and put it in A1', th: 'สร้างสตริง CSV แล้วใส่ใน A1', zh: '拼接 CSV 字符串后放入 A1' },
      { en: 'Call AdjustToContents() after each row', th: 'เรียก AdjustToContents() หลังทุกแถว', zh: '每写一行就调用 AdjustToContents()' },
    ],
    answer: 1,
    explain: {
      en: '`InsertTable` / `InsertData` write the whole collection in one pass and apply styling to the range, which is far faster than per-cell work.',
      th: '`InsertTable` / `InsertData` เขียนทั้งคอลเลกชันในรอบเดียวและจัดรูปแบบทั้งช่วง ซึ่งเร็วกว่าการทำทีละเซลล์มาก',
      zh: '`InsertTable` / `InsertData` 一次写入整个集合并对区域统一设置样式，比逐格处理快得多。',
    },
    lesson: 'ranges',
  },
  {
    id: 'q-format',
    q: {
      en: 'A cell holds 0.125 and you set `NumberFormat.Format = "0.0%"`. What does `cell.GetDouble()` return?',
      th: 'เซลล์เก็บค่า 0.125 และกำหนด `NumberFormat.Format = "0.0%"` แล้ว `cell.GetDouble()` คืนค่าอะไร?',
      zh: '单元格的值为 0.125，并设置了 `NumberFormat.Format = "0.0%"`。`cell.GetDouble()` 返回什么？',
    },
    options: ['12.5', '0.125', '"12.5%"', '13'],
    answer: 1,
    explain: {
      en: 'A number format only changes the display. The stored value is still 0.125; `GetFormattedString()` would give "12.5%".',
      th: 'รูปแบบตัวเลขเปลี่ยนแค่การแสดงผล ค่าที่เก็บยังเป็น 0.125 ส่วน `GetFormattedString()` จะได้ "12.5%"',
      zh: '数字格式只改变显示，存储的值仍是 0.125；`GetFormattedString()` 才会返回 "12.5%"。',
    },
    lesson: 'styling',
  },
  {
    id: 'q-style',
    q: {
      en: 'Which line makes the header row bold?',
      th: 'บรรทัดใดทำให้แถวหัวตารางเป็นตัวหนา?',
      zh: '哪一行代码能让标题行变成粗体？',
    },
    options: [
      'ws.Row(1).Font.Bold = true;',
      'ws.Row(1).Style.Font.Bold = true;',
      'ws.Row(1).Bold();',
      'ws.Row(1).Style.Bold = XLFont.Bold;',
    ],
    answer: 1,
    explain: {
      en: 'All formatting goes through the `Style` property: Style.Font, Style.Fill, Style.Border, Style.Alignment, Style.NumberFormat.',
      th: 'การจัดรูปแบบทั้งหมดทำผ่านพร็อพเพอร์ตี `Style`: Style.Font, Style.Fill, Style.Border, Style.Alignment, Style.NumberFormat',
      zh: '所有格式都通过 `Style` 属性设置：Style.Font、Style.Fill、Style.Border、Style.Alignment、Style.NumberFormat。',
    },
    lesson: 'styling',
  },
  {
    id: 'q-formula',
    q: {
      en: 'How do you put the formula =SUM(A1:A10) into B1?',
      th: 'จะใส่สูตร =SUM(A1:A10) ลงใน B1 ได้อย่างไร?',
      zh: '如何把公式 =SUM(A1:A10) 放入 B1？',
    },
    options: [
      'ws.Cell("B1").Value = "=SUM(A1:A10)";',
      'ws.Cell("B1").FormulaA1 = "SUM(A1:A10)";',
      'ws.Cell("B1").Formula("SUM", "A1:A10");',
      'ws.Cell("B1").SetFormula(Sum.Of("A1:A10"));',
    ],
    answer: 1,
    explain: {
      en: 'Use `FormulaA1` (or `FormulaR1C1`). Since 0.100, assigning a string that starts with "=" to `Value` stores literal text, not a formula.',
      th: 'ใช้ `FormulaA1` (หรือ `FormulaR1C1`) ตั้งแต่ 0.100 การกำหนดสตริงที่ขึ้นต้นด้วย "=" ให้ `Value` จะเก็บเป็นข้อความธรรมดา ไม่ใช่สูตร',
      zh: '使用 `FormulaA1`（或 `FormulaR1C1`）。从 0.100 起，把以 "=" 开头的字符串赋给 `Value` 只会存成文本，而不是公式。',
    },
    lesson: 'formulas',
  },
  {
    id: 'q-table-name',
    q: {
      en: 'Which table name is valid?',
      th: 'ชื่อตารางใดถูกต้อง?',
      zh: '哪个表格名称是合法的？',
    },
    options: ['"Sales 2026"', '"Sales_2026"', '"2026:Sales"', '"Sales/2026"'],
    answer: 1,
    explain: {
      en: 'Excel table names cannot contain spaces or most punctuation and must be unique in the workbook. Underscores are fine.',
      th: 'ชื่อตาราง Excel ห้ามมีช่องว่างหรือเครื่องหมายส่วนใหญ่ และต้องไม่ซ้ำในเวิร์กบุ๊ก ใช้ขีดล่างได้',
      zh: 'Excel 表格名称不能包含空格或大多数标点符号，且在工作簿中必须唯一。下划线是允许的。',
    },
    lesson: 'tables',
  },
  {
    id: 'q-rowsused',
    q: {
      en: 'What does this loop iterate over?',
      th: 'ลูปนี้วนอ่านอะไร?',
      zh: '这个循环遍历的是什么？',
    },
    code: 'foreach (var row in ws.RowsUsed().Skip(1)) { ... }',
    options: [
      { en: 'Every row up to 1,048,576', th: 'ทุกแถวจนถึง 1,048,576', zh: '直到 1,048,576 的每一行' },
      { en: 'Rows that contain data, except the first one', th: 'แถวที่มีข้อมูล ยกเว้นแถวแรก', zh: '除第一行外所有包含数据的行' },
      { en: 'Only the header row', th: 'เฉพาะแถวหัวตาราง', zh: '仅标题行' },
      { en: 'Rows 2 to 10', th: 'แถว 2 ถึง 10', zh: '第 2 到第 10 行' },
    ],
    answer: 1,
    explain: {
      en: '`RowsUsed()` returns only rows with content; `Skip(1)` drops the first one — usually the header.',
      th: '`RowsUsed()` คืนเฉพาะแถวที่มีข้อมูล และ `Skip(1)` ข้ามแถวแรก ซึ่งมักเป็นหัวตาราง',
      zh: '`RowsUsed()` 只返回有内容的行；`Skip(1)` 跳过第一行 —— 通常是标题行。',
    },
    lesson: 'reading',
  },
  {
    id: 'q-freeze',
    q: {
      en: 'How do you keep row 1 visible while the user scrolls?',
      th: 'จะทำให้แถว 1 แสดงอยู่ตลอดเมื่อผู้ใช้เลื่อนหน้าจอได้อย่างไร?',
      zh: '如何让第 1 行在用户滚动时始终可见？',
    },
    options: ['ws.Row(1).Lock();', 'ws.SheetView.FreezeRows(1);', 'ws.Row(1).Style.Protection.SetLocked(true);', 'ws.Range("A1").Merge();'],
    answer: 1,
    explain: {
      en: 'Freeze panes live on the sheet view: `ws.SheetView.FreezeRows(n)`, `FreezeColumns(n)` or `Freeze(rows, cols)`.',
      th: 'การตรึงแถวอยู่ที่ sheet view: `ws.SheetView.FreezeRows(n)`, `FreezeColumns(n)` หรือ `Freeze(rows, cols)`',
      zh: '冻结窗格属于工作表视图：`ws.SheetView.FreezeRows(n)`、`FreezeColumns(n)` 或 `Freeze(rows, cols)`。',
    },
    lesson: 'features',
  },
  {
    id: 'q-dropdown',
    q: {
      en: 'Which call creates an in-cell drop-down with the options Yes and No?',
      th: 'คำสั่งใดสร้างดรอปดาวน์ในเซลล์ที่มีตัวเลือก Yes และ No?',
      zh: '哪个调用会创建包含 Yes 和 No 选项的单元格下拉列表？',
    },
    options: [
      'r.CreateDataValidation().List("Yes,No");',
      'r.CreateDataValidation().List("\\"Yes,No\\"", true);',
      'r.AddDropDown("Yes", "No");',
      'r.Style.List = new[] { "Yes", "No" };',
    ],
    answer: 1,
    explain: {
      en: 'An inline list must be wrapped in double quotes inside the string, the way Excel stores it. Without them Excel treats the text as a reference or formula.',
      th: 'รายการแบบ inline ต้องครอบด้วยเครื่องหมายคำพูดซ้อนในสตริงตามที่ Excel เก็บไว้ ถ้าไม่มี Excel จะตีความข้อความเป็นการอ้างอิงหรือสูตร',
      zh: '内联列表必须在字符串内部再用双引号包裹，与 Excel 的存储方式一致。否则 Excel 会把文本当作引用或公式。',
    },
    lesson: 'features',
  },
  {
    id: 'q-save',
    q: {
      en: 'In an ASP.NET Core endpoint, how do you get the workbook as bytes to return as a download?',
      th: 'ใน endpoint ของ ASP.NET Core จะแปลงเวิร์กบุ๊กเป็นไบต์เพื่อส่งให้ดาวน์โหลดได้อย่างไร?',
      zh: '在 ASP.NET Core 端点中，如何把工作簿转成字节以供下载？',
    },
    options: [
      'wb.ToByteArray()',
      'wb.SaveAs(ms); return ms.ToArray();',
      'wb.Save(); File.ReadAllBytes(wb.Path)',
      'JsonSerializer.SerializeToUtf8Bytes(wb)',
    ],
    answer: 1,
    explain: {
      en: 'Save to a `MemoryStream` with `SaveAs(stream)`, then call `ToArray()`. Return it with the content type `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`.',
      th: 'บันทึกลง `MemoryStream` ด้วย `SaveAs(stream)` แล้วเรียก `ToArray()` จากนั้นส่งกลับพร้อม content type `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`',
      zh: '用 `SaveAs(stream)` 保存到 `MemoryStream`，再调用 `ToArray()`，最后以 `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` 作为 content type 返回。',
    },
    lesson: 'saving',
  },
];

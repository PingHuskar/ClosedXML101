import type { L } from '../i18n';

export type Block =
  | { p: L }
  | { h: L }
  | { code: string; lang?: 'csharp' | 'shell'; title?: string }
  | { tip: L }
  | { list: L[] };

export type Lesson = { id: string; title: L; summary: L; blocks: Block[] };

export const lessons: Lesson[] = [
  {
    id: 'install',
    title: { en: 'Install & your first workbook', th: 'ติดตั้งและสร้างเวิร์กบุ๊กแรก', zh: '安装与第一个工作簿' },
    summary: {
      en: 'Add the NuGet package and write "Hello World" into an .xlsx file.',
      th: 'เพิ่มแพ็กเกจ NuGet และเขียน "Hello World" ลงในไฟล์ .xlsx',
      zh: '添加 NuGet 包，并把 "Hello World" 写入 .xlsx 文件。',
    },
    blocks: [
      {
        p: {
          en: 'ClosedXML ships as a single NuGet package. Add it to any .NET project (console, ASP.NET Core, worker service, tests) with the .NET CLI:',
          th: 'ClosedXML มาในรูปแบบแพ็กเกจ NuGet เดียว เพิ่มลงในโปรเจกต์ .NET ใดก็ได้ (Console, ASP.NET Core, Worker Service, Test) ด้วย .NET CLI:',
          zh: 'ClosedXML 以单个 NuGet 包的形式发布。用 .NET CLI 将它添加到任意 .NET 项目（控制台、ASP.NET Core、Worker Service、测试项目）：',
        },
      },
      { code: 'dotnet new console -n ExcelDemo\ncd ExcelDemo\ndotnet add package ClosedXML', lang: 'shell' },
      {
        p: {
          en: 'Everything lives in the `ClosedXML.Excel` namespace. The entry point is `XLWorkbook`: create one, add a worksheet, put a value in a cell, and save.',
          th: 'ทุกอย่างอยู่ใน namespace `ClosedXML.Excel` จุดเริ่มต้นคือ `XLWorkbook`: สร้างเวิร์กบุ๊ก เพิ่มเวิร์กชีต ใส่ค่าในเซลล์ แล้วบันทึก',
          zh: '所有类型都位于 `ClosedXML.Excel` 命名空间。入口是 `XLWorkbook`：创建工作簿、添加工作表、给单元格赋值，然后保存。',
        },
      },
      {
        code: `using ClosedXML.Excel;

using var workbook = new XLWorkbook();
var sheet = workbook.Worksheets.Add("Sheet1");

sheet.Cell("A1").Value = "Hello World!";
sheet.Cell("A2").Value = 42;
sheet.Cell("A3").Value = DateTime.Today;

workbook.SaveAs("HelloWorld.xlsx");`,
        title: 'Program.cs',
      },
      {
        tip: {
          en: '`XLWorkbook` implements `IDisposable`. The `using var` declaration releases its memory and file handles when the method ends.',
          th: '`XLWorkbook` implement `IDisposable` การประกาศแบบ `using var` จะคืนหน่วยความจำและ file handle เมื่อเมธอดจบการทำงาน',
          zh: '`XLWorkbook` 实现了 `IDisposable`。使用 `using var` 声明可在方法结束时释放内存和文件句柄。',
        },
      },
      {
        p: {
          en: 'Run it with `dotnet run` and open `HelloWorld.xlsx` in Excel, LibreOffice or Google Sheets. You did not need Excel installed to create it — ClosedXML writes the OpenXML file format directly.',
          th: 'รันด้วย `dotnet run` แล้วเปิด `HelloWorld.xlsx` ใน Excel, LibreOffice หรือ Google Sheets คุณไม่ต้องติดตั้ง Excel เพื่อสร้างไฟล์นี้ — ClosedXML เขียนไฟล์รูปแบบ OpenXML โดยตรง',
          zh: '用 `dotnet run` 运行，然后在 Excel、LibreOffice 或 Google Sheets 中打开 `HelloWorld.xlsx`。创建它并不需要安装 Excel —— ClosedXML 直接写出 OpenXML 文件格式。',
        },
      },
    ],
  },
  {
    id: 'worksheets',
    title: { en: 'Working with worksheets', th: 'การทำงานกับเวิร์กชีต', zh: '操作工作表' },
    summary: {
      en: 'Add, find, rename, reorder, copy, hide and delete sheets.',
      th: 'เพิ่ม ค้นหา เปลี่ยนชื่อ จัดลำดับ คัดลอก ซ่อน และลบชีต',
      zh: '添加、查找、重命名、排序、复制、隐藏和删除工作表。',
    },
    blocks: [
      {
        p: {
          en: 'A workbook holds a collection of worksheets in `wb.Worksheets`. You can look a sheet up by name or by its 1-based position.',
          th: 'เวิร์กบุ๊กเก็บเวิร์กชีตไว้ในคอลเลกชัน `wb.Worksheets` คุณค้นหาชีตได้ด้วยชื่อหรือตำแหน่งที่เริ่มนับจาก 1',
          zh: '工作簿通过 `wb.Worksheets` 集合保存工作表。可以按名称或从 1 开始的位置查找工作表。',
        },
      },
      {
        code: `using var wb = new XLWorkbook();

var summary = wb.Worksheets.Add("Summary");   // or wb.AddWorksheet("Summary")
var data    = wb.Worksheets.Add("Data");

var byName  = wb.Worksheet("Data");           // look up by name
var first   = wb.Worksheet(1);                // 1-based position

bool exists = wb.TryGetWorksheet("Archive", out var archive);

data.Name = "RawData";                        // rename
data.Position = 1;                            // move to the front
data.SetTabColor(XLColor.Orange);

var copy = summary.CopyTo("Summary (copy)");  // duplicate a sheet
copy.Hide();                                  // or .Visibility = XLWorksheetVisibility.Hidden

wb.Worksheet("Summary (copy)").Delete();`,
      },
      {
        tip: {
          en: 'Sheet names are limited to 31 characters and cannot contain `: \\ / ? * [ ]`. ClosedXML throws if you break these rules.',
          th: 'ชื่อชีตยาวได้ไม่เกิน 31 ตัวอักษร และห้ามมี `: \\ / ? * [ ]` ถ้าฝ่าฝืน ClosedXML จะ throw exception',
          zh: '工作表名称最多 31 个字符，且不能包含 `: \\ / ? * [ ]`。违反这些规则时 ClosedXML 会抛出异常。',
        },
      },
      {
        p: {
          en: 'Loop through every sheet with a plain `foreach`:',
          th: 'วนลูปทุกชีตได้ด้วย `foreach` ธรรมดา:',
          zh: '用普通的 `foreach` 遍历所有工作表：',
        },
      },
      {
        code: `foreach (var ws in wb.Worksheets)
{
    Console.WriteLine($"{ws.Position}: {ws.Name}");
}`,
      },
    ],
  },
  {
    id: 'cells',
    title: { en: 'Cells & values', th: 'เซลล์และค่า', zh: '单元格与值' },
    summary: {
      en: 'Address cells, write typed values and read them back safely.',
      th: 'อ้างอิงเซลล์ เขียนค่าตามชนิดข้อมูล และอ่านค่ากลับอย่างปลอดภัย',
      zh: '定位单元格、写入带类型的值并安全地读回。',
    },
    blocks: [
      {
        p: {
          en: 'Address a cell with an A1 string or with 1-based `(row, column)` numbers. Both return the same `IXLCell`.',
          th: 'อ้างอิงเซลล์ด้วยสตริงแบบ A1 หรือด้วยตัวเลข `(แถว, คอลัมน์)` ที่เริ่มจาก 1 ทั้งสองแบบคืนค่า `IXLCell` ตัวเดียวกัน',
          zh: '可以用 A1 字符串或从 1 开始的 `(行, 列)` 数字定位单元格，两者返回同一个 `IXLCell`。',
        },
      },
      {
        code: `var a1   = ws.Cell("A1");
var same = ws.Cell(1, 1);                  // row 1, column 1
var b3   = ws.Cell(3, "B");                // row 3, column B

a1.Value = "Product";                      // text
ws.Cell("B1").Value = 19.99;               // number
ws.Cell("C1").Value = true;                // boolean
ws.Cell("D1").Value = new DateTime(2026, 1, 31);
ws.Cell("E1").Value = TimeSpan.FromMinutes(90);
ws.Cell("F1").Value = Blank.Value;         // clear the value

// Fluent alternative
ws.Cell("A2").SetValue("Keyboard");`,
      },
      {
        p: {
          en: 'Since version 0.100, `cell.Value` is an `XLCellValue` — a small struct that can hold Blank, Boolean, Number, Text, Error, DateTime or TimeSpan. Check its type before you read it:',
          th: 'ตั้งแต่เวอร์ชัน 0.100 เป็นต้นไป `cell.Value` เป็น `XLCellValue` ซึ่งเป็น struct ที่เก็บค่าได้หลายชนิด ได้แก่ Blank, Boolean, Number, Text, Error, DateTime หรือ TimeSpan ควรตรวจชนิดก่อนอ่านค่า:',
          zh: '从 0.100 版本起，`cell.Value` 的类型是 `XLCellValue` —— 一个可以保存 Blank、Boolean、Number、Text、Error、DateTime 或 TimeSpan 的小结构体。读取前先检查类型：',
        },
      },
      {
        code: `var cell = ws.Cell("B1");

if (cell.Value.IsNumber)
{
    double price = cell.Value.GetNumber();
}

string text   = cell.GetString();          // always works, formatted as text
double number = cell.GetDouble();          // throws if not convertible
int qty       = cell.GetValue<int>();      // generic conversion

if (cell.TryGetValue(out decimal amount))  // no exception
{
    Console.WriteLine(amount);
}

bool empty = cell.IsEmpty();
string shown = cell.GetFormattedString();  // as Excel would display it`,
      },
      {
        tip: {
          en: 'Prefer `TryGetValue<T>` when reading user-supplied files: real-world spreadsheets often have text where you expect numbers.',
          th: 'ควรใช้ `TryGetValue<T>` เมื่ออ่านไฟล์ที่ผู้ใช้ส่งมา เพราะสเปรดชีตจริงมักมีข้อความอยู่ในช่องที่คุณคาดว่าเป็นตัวเลข',
          zh: '读取用户提供的文件时优先使用 `TryGetValue<T>`：真实的表格里经常在你期望数字的位置出现文本。',
        },
      },
    ],
  },
  {
    id: 'ranges',
    title: { en: 'Ranges, rows & columns', th: 'ช่วง แถว และคอลัมน์', zh: '区域、行与列' },
    summary: {
      en: 'Operate on many cells at once and bulk-insert collections.',
      th: 'จัดการเซลล์จำนวนมากพร้อมกัน และแทรกคอลเลกชันทีละชุด',
      zh: '批量操作多个单元格，并一次性插入集合数据。',
    },
    blocks: [
      {
        p: {
          en: 'A range is a rectangle of cells. Most things you can do to a cell — set a value, style it, clear it — you can do to a whole range in one call.',
          th: 'ช่วง (range) คือสี่เหลี่ยมของเซลล์ สิ่งที่ทำกับเซลล์ได้ส่วนใหญ่ เช่น ใส่ค่า จัดรูปแบบ หรือล้างค่า ก็ทำกับทั้งช่วงได้ในคำสั่งเดียว',
          zh: '区域（range）是一个矩形单元格块。大多数可以对单个单元格做的事 —— 赋值、设置样式、清除 —— 都能一次作用于整个区域。',
        },
      },
      {
        code: `var header = ws.Range("A1:D1");
var block  = ws.Range(2, 1, 10, 4);        // rows 2-10, columns 1-4
var fromTo = ws.Range(ws.Cell("A2"), ws.Cell("D10"));

header.Value = "TBD";                      // same value in every cell
header.Style.Font.Bold = true;
block.Clear(XLClearOptions.Contents);      // keep formatting

var row = ws.Row(1);
var col = ws.Column("B");                  // or ws.Column(2)

ws.Row(5).InsertRowsAbove(2);
ws.Column("C").InsertColumnsAfter(1);
ws.Row(12).Delete();

var used = ws.RangeUsed();                 // smallest range holding data
int lastRow = ws.LastRowUsed()?.RowNumber() ?? 0;
int lastCol = ws.LastColumnUsed()?.ColumnNumber() ?? 0;`,
      },
      {
        h: { en: 'Bulk insert with InsertData', th: 'แทรกข้อมูลจำนวนมากด้วย InsertData', zh: '用 InsertData 批量插入' },
      },
      {
        p: {
          en: 'Writing cell by cell is fine for a few values. For collections, `InsertData` writes every item in one pass, one row per object and one column per public property:',
          th: 'การเขียนทีละเซลล์เหมาะกับข้อมูลไม่กี่ค่า สำหรับคอลเลกชัน `InsertData` จะเขียนทุกรายการในรอบเดียว หนึ่งแถวต่อหนึ่งอ็อบเจกต์ และหนึ่งคอลัมน์ต่อหนึ่ง public property:',
          zh: '少量值逐格写入没有问题。对于集合，`InsertData` 会一次写完所有元素：每个对象一行，每个公共属性一列：',
        },
      },
      {
        code: `record Sale(string Region, string Product, int Units, decimal Price);

var sales = new List<Sale>
{
    new("North", "Laptop", 12, 899m),
    new("South", "Mouse", 140, 19.5m),
    new("East",  "Monitor", 30, 229m),
};

ws.Cell("A1").InsertData(new[] { "Region", "Product", "Units", "Price" }, transpose: true);
ws.Cell("A2").InsertData(sales);`,
      },
      {
        tip: {
          en: '`InsertData` also accepts a `DataTable`, an `IDataReader`, or a list of arrays.',
          th: '`InsertData` รับ `DataTable`, `IDataReader` หรือ list ของ array ได้ด้วย',
          zh: '`InsertData` 同样接受 `DataTable`、`IDataReader` 或数组列表。',
        },
      },
    ],
  },
  {
    id: 'styling',
    title: { en: 'Styling & number formats', th: 'การจัดรูปแบบและรูปแบบตัวเลข', zh: '样式与数字格式' },
    summary: {
      en: 'Fonts, fills, borders, alignment, widths and formats.',
      th: 'ฟอนต์ สีพื้น เส้นขอบ การจัดตำแหน่ง ความกว้าง และรูปแบบตัวเลข',
      zh: '字体、填充、边框、对齐、列宽和数字格式。',
    },
    blocks: [
      {
        p: {
          en: 'Every cell, range, row, column and worksheet has a `Style` property. It is split into Font, Fill, Border, Alignment, NumberFormat and Protection.',
          th: 'ทุกเซลล์ ช่วง แถว คอลัมน์ และเวิร์กชีตมีพร็อพเพอร์ตี `Style` ซึ่งแบ่งเป็น Font, Fill, Border, Alignment, NumberFormat และ Protection',
          zh: '每个单元格、区域、行、列和工作表都有 `Style` 属性，它分为 Font、Fill、Border、Alignment、NumberFormat 和 Protection。',
        },
      },
      {
        code: `var header = ws.Range("A1:D1");
header.Style.Font.Bold = true;
header.Style.Font.FontColor = XLColor.White;
header.Style.Fill.BackgroundColor = XLColor.FromHtml("#107C41");
header.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
header.Style.Border.BottomBorder = XLBorderStyleValues.Medium;

// Same thing, fluent style
ws.Range("A1:D1").Style
    .Font.SetBold()
    .Font.SetFontColor(XLColor.White)
    .Fill.SetBackgroundColor(XLColor.FromHtml("#107C41"));`,
      },
      {
        h: { en: 'Number and date formats', th: 'รูปแบบตัวเลขและวันที่', zh: '数字与日期格式' },
      },
      {
        code: `ws.Column("D").Style.NumberFormat.Format = "#,##0.00";      // 1,234.50
ws.Column("E").Style.NumberFormat.Format = "0.0%";          // 12.5%
ws.Column("F").Style.DateFormat.Format   = "yyyy-MM-dd";    // 2026-01-31
ws.Cell("G2").Style.NumberFormat.NumberFormatId = 4;        // built-in #,##0.00`,
      },
      {
        p: {
          en: 'Formats change how a value is displayed, not the value itself. A cell holding `0.125` with format `0.0%` still holds `0.125`.',
          th: 'รูปแบบเปลี่ยนแค่วิธีแสดงผล ไม่ได้เปลี่ยนค่าจริง เซลล์ที่เก็บ `0.125` และใช้รูปแบบ `0.0%` ยังคงเก็บค่า `0.125`',
          zh: '格式只改变值的显示方式，而不改变值本身。一个存储 `0.125`、格式为 `0.0%` 的单元格，其值仍然是 `0.125`。',
        },
      },
      {
        h: { en: 'Sizes and borders', th: 'ขนาดและเส้นขอบ', zh: '尺寸与边框' },
      },
      {
        code: `ws.Column("A").Width = 25;
ws.Row(1).Height = 28;
ws.Columns().AdjustToContents();          // auto-fit all used columns

var table = ws.Range("A1:D20");
table.Style.Border.OutsideBorder = XLBorderStyleValues.Thin;
table.Style.Border.InsideBorder  = XLBorderStyleValues.Hair;
table.Style.Alignment.WrapText = true;

ws.ShowGridLines = false;`,
      },
      {
        tip: {
          en: '`AdjustToContents()` measures every cell, so call it once at the end, and avoid it on sheets with hundreds of thousands of rows.',
          th: '`AdjustToContents()` วัดขนาดทุกเซลล์ ดังนั้นให้เรียกครั้งเดียวตอนท้าย และหลีกเลี่ยงการใช้กับชีตที่มีหลายแสนแถว',
          zh: '`AdjustToContents()` 会测量每个单元格，所以只在最后调用一次，并避免在几十万行的工作表上使用。',
        },
      },
    ],
  },
  {
    id: 'formulas',
    title: { en: 'Formulas', th: 'สูตร', zh: '公式' },
    summary: {
      en: 'Write A1 and R1C1 formulas and get calculated values.',
      th: 'เขียนสูตรแบบ A1 และ R1C1 และดึงค่าที่คำนวณแล้ว',
      zh: '编写 A1 和 R1C1 公式并获取计算结果。',
    },
    blocks: [
      {
        p: {
          en: 'Set `FormulaA1` to write a formula with normal Excel references. The leading `=` is optional. Function names must be in English, the way Excel stores them in the file.',
          th: 'กำหนด `FormulaA1` เพื่อเขียนสูตรด้วยการอ้างอิงแบบ Excel ปกติ จะใส่ `=` นำหน้าหรือไม่ก็ได้ ชื่อฟังก์ชันต้องเป็นภาษาอังกฤษตามที่ Excel เก็บไว้ในไฟล์',
          zh: '设置 `FormulaA1` 即可用常规 Excel 引用编写公式，前导 `=` 可省略。函数名必须使用英文，与 Excel 在文件中的存储方式一致。',
        },
      },
      {
        code: `ws.Cell("A1").Value = 10;
ws.Cell("A2").Value = 32;
ws.Cell("A3").FormulaA1 = "SUM(A1:A2)";
ws.Cell("B3").FormulaA1 = "=IF(A3>40,\\"High\\",\\"Low\\")";

// R1C1: relative references, handy when filling many rows
ws.Range("C2:C100").FormulaR1C1 = "=RC[-2]*1.07";

// Cross-sheet reference
ws.Cell("D1").FormulaA1 = "'Data Sheet'!B2 * 2";`,
      },
      {
        h: { en: 'Reading calculated results', th: 'อ่านผลลัพธ์ที่คำนวณแล้ว', zh: '读取计算结果' },
      },
      {
        p: {
          en: 'ClosedXML has its own calculation engine. Reading `Value` from a formula cell evaluates it on demand. You can also force a full recalculation:',
          th: 'ClosedXML มีเอนจินคำนวณของตัวเอง การอ่าน `Value` จากเซลล์ที่มีสูตรจะคำนวณให้ทันที หรือคุณจะสั่งคำนวณใหม่ทั้งหมดก็ได้:',
          zh: 'ClosedXML 自带计算引擎。读取公式单元格的 `Value` 时会按需计算。也可以强制重新计算全部公式：',
        },
      },
      {
        code: `double total = ws.Cell("A3").GetDouble();   // 42
bool hasFormula = ws.Cell("A3").HasFormula; // true
string f = ws.Cell("A3").FormulaA1;         // "SUM(A1:A2)"

wb.RecalculateAllFormulas();`,
      },
      {
        tip: {
          en: 'Not every Excel function is implemented in the engine. If a function is unsupported, Excel will still calculate it when the user opens the file.',
          th: 'ไม่ใช่ทุกฟังก์ชันของ Excel ที่เอนจินรองรับ ถ้าฟังก์ชันไหนไม่รองรับ Excel จะคำนวณให้เองเมื่อผู้ใช้เปิดไฟล์',
          zh: '并非所有 Excel 函数都已在引擎中实现。不支持的函数在用户用 Excel 打开文件时仍会被计算。',
        },
      },
    ],
  },
  {
    id: 'tables',
    title: { en: 'Excel tables', th: 'ตาราง Excel', zh: 'Excel 表格' },
    summary: {
      en: 'Turn data into styled, filterable tables with totals.',
      th: 'แปลงข้อมูลเป็นตารางที่มีสไตล์ กรองได้ และมีแถวผลรวม',
      zh: '把数据变成带样式、可筛选并含汇总行的表格。',
    },
    blocks: [
      {
        p: {
          en: '`InsertTable` writes a collection and turns it into a real Excel table (a ListObject) in one step. Property names become the header row, and filters and banded rows come for free.',
          th: '`InsertTable` เขียนคอลเลกชันและแปลงเป็นตาราง Excel จริง (ListObject) ในขั้นตอนเดียว ชื่อ property จะกลายเป็นแถวหัวตาราง และได้ตัวกรองกับแถวสลับสีมาโดยอัตโนมัติ',
          zh: '`InsertTable` 一步完成写入集合并转换为真正的 Excel 表格（ListObject）。属性名成为标题行，筛选器和镶边行自动生成。',
        },
      },
      {
        code: `var table = ws.Cell("A1").InsertTable(sales, "SalesTable", createTable: true);

table.Theme = XLTableTheme.TableStyleMedium9;
table.ShowTotalsRow = true;
table.Field("Units").TotalsRowFunction = XLTotalsRowFunction.Sum;
table.Field("Region").TotalsRowLabel = "Total";

ws.Columns().AdjustToContents();`,
      },
      {
        p: {
          en: 'If the data is already on the sheet, create a table over an existing range instead:',
          th: 'ถ้ามีข้อมูลอยู่บนชีตแล้ว ให้สร้างตารางครอบช่วงที่มีอยู่แทน:',
          zh: '如果数据已经在工作表上，可以直接在现有区域上创建表格：',
        },
      },
      {
        code: `var range = ws.Range("A1:D50");
var t = range.CreateTable("Inventory");

// Read rows by column name
foreach (var row in t.DataRange.Rows())
{
    var name = row.Field("Product").GetString();
    var qty  = row.Field("Units").GetValue<int>();
}

// Convert to a System.Data.DataTable
var dt = t.AsNativeDataTable();`,
      },
      {
        tip: {
          en: 'Table names must be unique in the workbook and cannot contain spaces.',
          th: 'ชื่อตารางต้องไม่ซ้ำกันในเวิร์กบุ๊ก และห้ามมีช่องว่าง',
          zh: '表格名称在工作簿内必须唯一，且不能包含空格。',
        },
      },
    ],
  },
  {
    id: 'reading',
    title: { en: 'Reading existing files', th: 'อ่านไฟล์ที่มีอยู่', zh: '读取现有文件' },
    summary: {
      en: 'Open a workbook, walk its rows and map them to objects.',
      th: 'เปิดเวิร์กบุ๊ก วนอ่านแต่ละแถว และแปลงเป็นอ็อบเจกต์',
      zh: '打开工作簿，遍历行并映射为对象。',
    },
    blocks: [
      {
        p: {
          en: 'Pass a path or a `Stream` to the `XLWorkbook` constructor to open a file. Use `RowsUsed()` to skip empty rows and `Skip(1)` to skip the header.',
          th: 'ส่ง path หรือ `Stream` เข้าไปใน constructor ของ `XLWorkbook` เพื่อเปิดไฟล์ ใช้ `RowsUsed()` เพื่อข้ามแถวว่าง และ `Skip(1)` เพื่อข้ามแถวหัวตาราง',
          zh: '向 `XLWorkbook` 构造函数传入路径或 `Stream` 即可打开文件。用 `RowsUsed()` 跳过空行，用 `Skip(1)` 跳过标题行。',
        },
      },
      {
        code: `record Customer(string Name, string Email, DateTime Joined);

var customers = new List<Customer>();

using var wb = new XLWorkbook("customers.xlsx");
var ws = wb.Worksheet(1);

foreach (var row in ws.RowsUsed().Skip(1))
{
    var name = row.Cell(1).GetString().Trim();
    if (string.IsNullOrEmpty(name)) continue;

    var email = row.Cell(2).GetString();
    row.Cell(3).TryGetValue(out DateTime joined);

    customers.Add(new Customer(name, email, joined));
}`,
      },
      {
        h: { en: 'Find columns by header', th: 'หาคอลัมน์จากหัวตาราง', zh: '按标题查找列' },
      },
      {
        p: {
          en: 'Hard-coded column numbers break when someone inserts a column. Build a lookup from the header row instead:',
          th: 'การกำหนดเลขคอลัมน์ตายตัวจะพังเมื่อมีคนแทรกคอลัมน์ ให้สร้างตารางค้นหาจากแถวหัวตารางแทน:',
          zh: '硬编码列号在有人插入列时就会失效。改为根据标题行建立查找表：',
        },
      },
      {
        code: `var headerRow = ws.FirstRowUsed();
var columns = headerRow.CellsUsed()
    .ToDictionary(c => c.GetString().Trim(), c => c.Address.ColumnNumber,
                  StringComparer.OrdinalIgnoreCase);

foreach (var row in ws.RowsUsed().Skip(1))
{
    var email = row.Cell(columns["Email"]).GetString();
}`,
      },
      {
        tip: {
          en: 'ClosedXML cannot open a file that Excel has locked for editing on Windows. Open it with `FileShare.ReadWrite` through a `FileStream` if you only need to read.',
          th: 'ClosedXML เปิดไฟล์ที่ Excel ล็อกไว้บน Windows ไม่ได้ ถ้าต้องการแค่อ่าน ให้เปิดผ่าน `FileStream` ด้วย `FileShare.ReadWrite`',
          zh: '在 Windows 上，ClosedXML 无法打开正被 Excel 锁定的文件。如果只需读取，可通过 `FileStream` 并指定 `FileShare.ReadWrite` 打开。',
        },
      },
      {
        code: `using var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
using var wb = new XLWorkbook(fs);`,
      },
    ],
  },
  {
    id: 'features',
    title: { en: 'Layout & interactive features', th: 'เลย์เอาต์และฟีเจอร์เชิงโต้ตอบ', zh: '布局与交互功能' },
    summary: {
      en: 'Merge, freeze panes, filters, conditional formats, validation, links.',
      th: 'ผสานเซลล์ ตรึงแถว ตัวกรอง การจัดรูปแบบตามเงื่อนไข การตรวจสอบข้อมูล และลิงก์',
      zh: '合并、冻结窗格、筛选、条件格式、数据验证与超链接。',
    },
    blocks: [
      {
        code: `// Merge a title across columns
ws.Range("A1:F1").Merge().Value = "Quarterly Report";

// Keep the header visible while scrolling
ws.SheetView.FreezeRows(1);          // or ws.SheetView.Freeze(1, 2)

// Add filter buttons to the header
ws.RangeUsed().SetAutoFilter();

// Hyperlink
ws.Cell("H1").Value = "Docs";
ws.Cell("H1").SetHyperlink(new XLHyperlink("https://docs.closedxml.io"));`,
      },
      {
        h: { en: 'Conditional formatting', th: 'การจัดรูปแบบตามเงื่อนไข', zh: '条件格式' },
      },
      {
        code: `var units = ws.Range("C2:C100");

units.AddConditionalFormat()
     .WhenLessThan(10)
     .Fill.SetBackgroundColor(XLColor.LightPink);

units.AddConditionalFormat()
     .ColorScale()
     .LowestValue(XLColor.White)
     .HighestValue(XLColor.FromHtml("#63BE7B"));`,
      },
      {
        h: { en: 'Data validation (drop-downs)', th: 'การตรวจสอบข้อมูล (ดรอปดาวน์)', zh: '数据验证（下拉列表）' },
      },
      {
        code: `var status = ws.Range("E2:E100").CreateDataValidation();
status.List("\\"Open,In progress,Done\\"", true);   // inline list, in-cell drop-down
status.ErrorMessage = "Pick a value from the list.";

var qty = ws.Range("C2:C100").CreateDataValidation();
qty.WholeNumber.Between(0, 1000);`,
      },
      {
        tip: {
          en: 'An inline list must be wrapped in double quotes inside the string, exactly as Excel stores it. To use values from cells, pass a range: `List(ws.Range("Lists!A1:A5"))`.',
          th: 'รายการแบบ inline ต้องครอบด้วยเครื่องหมายคำพูดซ้อนในสตริง ตามที่ Excel เก็บไว้ ถ้าต้องการใช้ค่าจากเซลล์ ให้ส่งช่วงเข้าไป: `List(ws.Range("Lists!A1:A5"))`',
          zh: '内联列表必须在字符串内部再用双引号包裹，与 Excel 的存储方式一致。若要使用单元格中的值，请传入区域：`List(ws.Range("Lists!A1:A5"))`。',
        },
      },
    ],
  },
  {
    id: 'saving',
    title: { en: 'Saving, streams & web downloads', th: 'การบันทึก สตรีม และดาวน์โหลดผ่านเว็บ', zh: '保存、流与网页下载' },
    summary: {
      en: 'Save to disk or memory and return files from ASP.NET Core.',
      th: 'บันทึกลงดิสก์หรือหน่วยความจำ และส่งไฟล์กลับจาก ASP.NET Core',
      zh: '保存到磁盘或内存，并在 ASP.NET Core 中返回文件。',
    },
    blocks: [
      {
        code: `wb.SaveAs("report.xlsx");     // new file or overwrite
wb.Save();                    // only for a workbook opened from a path

using var ms = new MemoryStream();
wb.SaveAs(ms);
byte[] bytes = ms.ToArray();`,
      },
      {
        h: { en: 'ASP.NET Core download', th: 'ดาวน์โหลดผ่าน ASP.NET Core', zh: 'ASP.NET Core 下载' },
      },
      {
        p: {
          en: 'Build the workbook in memory and return its bytes with the OpenXML spreadsheet content type:',
          th: 'สร้างเวิร์กบุ๊กในหน่วยความจำ แล้วส่งไบต์กลับพร้อม content type ของ OpenXML spreadsheet:',
          zh: '在内存中构建工作簿，然后以 OpenXML 电子表格的 content type 返回字节：',
        },
      },
      {
        code: `app.MapGet("/export", async (AppDb db) =>
{
    var orders = await db.Orders.AsNoTracking().ToListAsync();

    using var wb = new XLWorkbook();
    wb.Worksheets.Add("Orders").Cell("A1").InsertTable(orders);

    using var ms = new MemoryStream();
    wb.SaveAs(ms);

    return Results.File(
        ms.ToArray(),
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        $"orders-{DateTime.UtcNow:yyyyMMdd}.xlsx");
});`,
        title: 'Program.cs (Minimal API)',
      },
      {
        h: { en: 'Performance checklist', th: 'เช็กลิสต์ด้านประสิทธิภาพ', zh: '性能清单' },
      },
      {
        list: [
          {
            en: 'Use `InsertData` / `InsertTable` instead of setting cells one at a time in a loop.',
            th: 'ใช้ `InsertData` / `InsertTable` แทนการกำหนดค่าเซลล์ทีละเซลล์ในลูป',
            zh: '用 `InsertData` / `InsertTable` 代替在循环中逐个设置单元格。',
          },
          {
            en: 'Style whole ranges, rows or columns rather than each cell.',
            th: 'จัดรูปแบบทั้งช่วง แถว หรือคอลัมน์ แทนการจัดทีละเซลล์',
            zh: '对整个区域、行或列设置样式，而不是逐个单元格设置。',
          },
          {
            en: 'Call `AdjustToContents()` once, at the end, and only on reasonable row counts.',
            th: 'เรียก `AdjustToContents()` ครั้งเดียวตอนท้าย และใช้กับจำนวนแถวที่ไม่มากเกินไป',
            zh: '只在最后调用一次 `AdjustToContents()`，且仅用于行数适中的情况。',
          },
          {
            en: 'ClosedXML keeps the whole workbook in memory. For multi-million-row exports, consider streaming with the OpenXML SDK directly or writing CSV.',
            th: 'ClosedXML เก็บทั้งเวิร์กบุ๊กไว้ในหน่วยความจำ ถ้าต้องส่งออกหลายล้านแถว ควรพิจารณาเขียนแบบสตรีมด้วย OpenXML SDK โดยตรงหรือเขียนเป็น CSV',
            zh: 'ClosedXML 会把整个工作簿保存在内存中。若需导出数百万行，可考虑直接用 OpenXML SDK 流式写入或输出 CSV。',
          },
        ],
      },
    ],
  },
];

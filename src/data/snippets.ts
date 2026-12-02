import type { L } from '../i18n';

export type SnippetCategory = 'basics' | 'data' | 'style' | 'read' | 'web' | 'advanced' | 'ports';

export const snippetCategories: { id: SnippetCategory; label: L }[] = [
  { id: 'basics', label: { en: 'Basics', th: 'พื้นฐาน', zh: '基础' } },
  { id: 'data', label: { en: 'Data', th: 'ข้อมูล', zh: '数据' } },
  { id: 'style', label: { en: 'Styling', th: 'การจัดรูปแบบ', zh: '样式' } },
  { id: 'read', label: { en: 'Reading', th: 'การอ่าน', zh: '读取' } },
  { id: 'web', label: { en: 'Web & streams', th: 'เว็บและสตรีม', zh: 'Web 与流' } },
  { id: 'advanced', label: { en: 'Advanced', th: 'ขั้นสูง', zh: '进阶' } },
  { id: 'ports', label: { en: 'npm package ports', th: 'พอร์ตจากแพ็กเกจ npm', zh: 'npm 包移植' } },
];

export type Snippet = {
  id: string;
  category: SnippetCategory;
  title: L;
  desc: L;
  code: string;
  /** Repository the logic was ported from. */
  source?: { label: string; url: string };
  /** Long snippets span the full grid width. */
  wide?: boolean;
};

export const snippets: Snippet[] = [
  {
    id: 'hello',
    category: 'basics',
    title: { en: 'Create and save a workbook', th: 'สร้างและบันทึกเวิร์กบุ๊ก', zh: '创建并保存工作簿' },
    desc: {
      en: 'The minimum program that produces a valid .xlsx file.',
      th: 'โปรแกรมขั้นต่ำที่สร้างไฟล์ .xlsx ที่ถูกต้อง',
      zh: '生成有效 .xlsx 文件的最小程序。',
    },
    code: `using var wb = new XLWorkbook();
var ws = wb.AddWorksheet("Sheet1");
ws.Cell("A1").Value = "Hello";
wb.SaveAs("hello.xlsx");`,
  },
  {
    id: 'open-edit',
    category: 'basics',
    title: { en: 'Open, edit and save in place', th: 'เปิด แก้ไข และบันทึกทับ', zh: '打开、编辑并原地保存' },
    desc: {
      en: 'Load an existing file, change a cell and write it back to the same path.',
      th: 'โหลดไฟล์ที่มีอยู่ แก้ค่าเซลล์ แล้วบันทึกกลับไปที่ path เดิม',
      zh: '加载现有文件，修改单元格后写回原路径。',
    },
    code: `using var wb = new XLWorkbook("budget.xlsx");
var ws = wb.Worksheet("2026");
ws.Cell("B2").Value = 15000;
ws.Cell("B3").FormulaA1 = "B2*12";
wb.Save();`,
  },
  {
    id: 'template',
    category: 'basics',
    title: { en: 'Fill a template file', th: 'เติมข้อมูลลงไฟล์เทมเพลต', zh: '填充模板文件' },
    desc: {
      en: 'Keep a designed .xlsx as a template, fill it, and save a copy — the template stays untouched.',
      th: 'เก็บไฟล์ .xlsx ที่ออกแบบไว้เป็นเทมเพลต เติมข้อมูล แล้วบันทึกเป็นไฟล์ใหม่ — เทมเพลตเดิมไม่ถูกแก้',
      zh: '把设计好的 .xlsx 作为模板，填充数据后另存为副本 —— 模板本身保持不变。',
    },
    code: `using var wb = new XLWorkbook("Templates/Invoice.xlsx");
var ws = wb.Worksheet("Invoice");

ws.Cell("B3").Value = customer.Name;
ws.Cell("B4").Value = DateTime.Today;
ws.Cell("A8").InsertData(lines.Select(l => new { l.Item, l.Qty, l.Price }));

wb.SaveAs($"Out/Invoice-{invoiceNo}.xlsx");`,
  },
  {
    id: 'list-to-table',
    category: 'data',
    title: { en: 'List<T> → Excel table', th: 'List<T> → ตาราง Excel', zh: 'List<T> → Excel 表格' },
    desc: {
      en: 'One call writes headers, rows, filters and a table style.',
      th: 'คำสั่งเดียวเขียนหัวตาราง แถวข้อมูล ตัวกรอง และสไตล์ตาราง',
      zh: '一次调用即可写入标题、数据行、筛选器和表格样式。',
    },
    code: `var people = new List<Person>
{
    new() { Name = "Ann", Age = 31, City = "Bangkok" },
    new() { Name = "Wei", Age = 27, City = "Shanghai" },
};

var table = ws.Cell("A1").InsertTable(people, "People");
table.Theme = XLTableTheme.TableStyleLight9;
ws.Columns().AdjustToContents();`,
  },
  {
    id: 'datatable',
    category: 'data',
    title: { en: 'DataTable → worksheet', th: 'DataTable → เวิร์กชีต', zh: 'DataTable → 工作表' },
    desc: {
      en: 'Adds a sheet named after the DataTable, with the data formatted as a table.',
      th: 'เพิ่มชีตที่ตั้งชื่อตาม DataTable พร้อมจัดข้อมูลเป็นตาราง',
      zh: '添加一个以 DataTable 命名的工作表，并把数据格式化为表格。',
    },
    code: `DataTable dt = GetReportData();   // dt.TableName = "Report"

using var wb = new XLWorkbook();
wb.Worksheets.Add(dt);               // sheet "Report" with a table
wb.SaveAs("report.xlsx");`,
  },
  {
    id: 'dataset',
    category: 'data',
    title: { en: 'DataSet → one sheet per table', th: 'DataSet → หนึ่งชีตต่อหนึ่งตาราง', zh: 'DataSet → 每个表一个工作表' },
    desc: {
      en: 'Exports every DataTable in a DataSet as its own worksheet.',
      th: 'ส่งออก DataTable ทุกตัวใน DataSet เป็นเวิร์กชีตแยกกัน',
      zh: '把 DataSet 中的每个 DataTable 导出为单独的工作表。',
    },
    code: `using var wb = new XLWorkbook();
wb.Worksheets.Add(dataSet);
wb.SaveAs("export.xlsx");`,
  },
  {
    id: 'header-row',
    category: 'style',
    title: { en: 'Styled header row', th: 'แถวหัวตารางที่จัดรูปแบบแล้ว', zh: '带样式的标题行' },
    desc: {
      en: 'Bold white text on a colored background, centered, frozen at the top.',
      th: 'ตัวหนาสีขาวบนพื้นสี จัดกึ่งกลาง และตรึงไว้ด้านบน',
      zh: '彩色背景上的白色粗体文字，居中并冻结在顶部。',
    },
    code: `string[] headers = { "Date", "Customer", "Amount", "Status" };
for (int i = 0; i < headers.Length; i++)
    ws.Cell(1, i + 1).Value = headers[i];

var header = ws.Range(1, 1, 1, headers.Length);
header.Style.Font.SetBold().Font.SetFontColor(XLColor.White)
      .Fill.SetBackgroundColor(XLColor.FromHtml("#1F4E79"))
      .Alignment.SetHorizontal(XLAlignmentHorizontalValues.Center);

ws.SheetView.FreezeRows(1);`,
  },
  {
    id: 'zebra',
    category: 'style',
    title: { en: 'Zebra-striped rows', th: 'แถวสลับสี', zh: '斑马纹行' },
    desc: {
      en: 'Alternate fill on every other data row without creating a table.',
      th: 'ใส่สีพื้นสลับแถวโดยไม่ต้องสร้างตาราง',
      zh: '不创建表格，也能隔行填充颜色。',
    },
    code: `var data = ws.RangeUsed()!;
foreach (var row in data.RowsUsed().Skip(1))
{
    if (row.RowNumber() % 2 == 0)
        row.Style.Fill.BackgroundColor = XLColor.FromHtml("#F2F2F2");
}`,
  },
  {
    id: 'formats',
    category: 'style',
    title: { en: 'Currency, percent and date formats', th: 'รูปแบบสกุลเงิน เปอร์เซ็นต์ และวันที่', zh: '货币、百分比与日期格式' },
    desc: {
      en: 'Apply display formats to whole columns.',
      th: 'กำหนดรูปแบบการแสดงผลให้ทั้งคอลัมน์',
      zh: '为整列设置显示格式。',
    },
    code: `ws.Column("A").Style.DateFormat.Format = "dd/MM/yyyy";
ws.Column("C").Style.NumberFormat.Format = "฿#,##0.00";
ws.Column("D").Style.NumberFormat.Format = "¥#,##0";
ws.Column("E").Style.NumberFormat.Format = "0.0%";`,
  },
  {
    id: 'borders',
    category: 'style',
    title: { en: 'Grid borders around a block', th: 'เส้นตารางรอบบล็อกข้อมูล', zh: '为数据块加网格边框' },
    desc: {
      en: 'Thin borders inside and a medium border outside.',
      th: 'เส้นขอบบางด้านใน และเส้นขอบหนาปานกลางด้านนอก',
      zh: '内部细边框，外部中等粗细边框。',
    },
    code: `var block = ws.Range("A1:E20");
block.Style.Border.InsideBorder  = XLBorderStyleValues.Thin;
block.Style.Border.OutsideBorder = XLBorderStyleValues.Medium;
block.Style.Border.OutsideBorderColor = XLColor.DarkGray;`,
  },
  {
    id: 'read-objects',
    category: 'read',
    title: { en: 'Read rows into objects', th: 'อ่านแถวเป็นอ็อบเจกต์', zh: '把行读取为对象' },
    desc: {
      en: 'Skips the header and blank rows, tolerates bad numbers.',
      th: 'ข้ามแถวหัวตารางและแถวว่าง และรับมือกับตัวเลขที่ผิดรูปแบบได้',
      zh: '跳过标题行和空行，并能容忍格式错误的数字。',
    },
    code: `using var wb = new XLWorkbook(path);
var products = wb.Worksheet(1).RowsUsed().Skip(1)
    .Select(r => new Product
    {
        Sku   = r.Cell(1).GetString(),
        Name  = r.Cell(2).GetString(),
        Price = r.Cell(3).TryGetValue(out decimal p) ? p : 0m,
    })
    .Where(p => !string.IsNullOrWhiteSpace(p.Sku))
    .ToList();`,
  },
  {
    id: 'read-table',
    category: 'read',
    title: { en: 'Read a named table', th: 'อ่านตารางตามชื่อ', zh: '按名称读取表格' },
    desc: {
      en: 'Access columns by header name instead of position.',
      th: 'เข้าถึงคอลัมน์ด้วยชื่อหัวตารางแทนตำแหน่ง',
      zh: '按标题名称而不是位置访问列。',
    },
    code: `var table = wb.Worksheet("Orders").Table("OrdersTable");
foreach (var row in table.DataRange.Rows())
{
    var id     = row.Field("OrderId").GetValue<int>();
    var amount = row.Field("Amount").GetDouble();
}`,
  },
  {
    id: 'all-sheets',
    category: 'read',
    title: { en: 'Dump every sheet to the console', th: 'แสดงข้อมูลทุกชีตทางคอนโซล', zh: '把所有工作表输出到控制台' },
    desc: {
      en: 'Quick inspection of an unknown file.',
      th: 'ตรวจดูไฟล์ที่ไม่รู้โครงสร้างอย่างรวดเร็ว',
      zh: '快速查看一个陌生文件的内容。',
    },
    code: `using var wb = new XLWorkbook(path);
foreach (var ws in wb.Worksheets)
{
    Console.WriteLine($"== {ws.Name} ==");
    foreach (var row in ws.RowsUsed())
        Console.WriteLine(string.Join(" | ",
            row.CellsUsed().Select(c => c.GetFormattedString())));
}`,
  },
  {
    id: 'aspnet-mvc',
    category: 'web',
    title: { en: 'ASP.NET Core MVC download', th: 'ดาวน์โหลดใน ASP.NET Core MVC', zh: 'ASP.NET Core MVC 下载' },
    desc: {
      en: 'Return an .xlsx file from a controller action.',
      th: 'ส่งไฟล์ .xlsx กลับจาก action ของ controller',
      zh: '从控制器 action 返回 .xlsx 文件。',
    },
    code: `public IActionResult Export()
{
    using var wb = new XLWorkbook();
    wb.AddWorksheet("Users").Cell(1, 1).InsertTable(_db.Users.ToList());

    using var stream = new MemoryStream();
    wb.SaveAs(stream);

    return File(stream.ToArray(),
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "users.xlsx");
}`,
  },
  {
    id: 'upload',
    category: 'web',
    title: { en: 'Read an uploaded file', th: 'อ่านไฟล์ที่อัปโหลด', zh: '读取上传的文件' },
    desc: {
      en: 'Open an IFormFile without saving it to disk first.',
      th: 'เปิด IFormFile ได้ทันทีโดยไม่ต้องบันทึกลงดิสก์ก่อน',
      zh: '无需先保存到磁盘即可打开 IFormFile。',
    },
    code: `[HttpPost]
public async Task<IActionResult> Import(IFormFile file)
{
    using var ms = new MemoryStream();
    await file.CopyToAsync(ms);
    ms.Position = 0;

    using var wb = new XLWorkbook(ms);
    var rows = wb.Worksheet(1).RowsUsed().Skip(1).Count();
    return Ok(new { rows });
}`,
  },
  {
    id: 'bytes',
    category: 'web',
    title: { en: 'Workbook → byte[] helper', th: 'ฟังก์ชันช่วยแปลงเวิร์กบุ๊กเป็น byte[]', zh: '工作簿 → byte[] 辅助方法' },
    desc: {
      en: 'Useful for email attachments, blob storage or unit tests.',
      th: 'ใช้แนบอีเมล เก็บใน blob storage หรือใช้ใน unit test',
      zh: '适用于邮件附件、Blob 存储或单元测试。',
    },
    code: `public static byte[] ToBytes(this XLWorkbook wb)
{
    using var ms = new MemoryStream();
    wb.SaveAs(ms);
    return ms.ToArray();
}`,
  },
  {
    id: 'cond-format',
    category: 'advanced',
    title: { en: 'Highlight values with conditional formatting', th: 'ไฮไลต์ค่าด้วยการจัดรูปแบบตามเงื่อนไข', zh: '用条件格式高亮数值' },
    desc: {
      en: 'Red for negatives, a data bar for the rest.',
      th: 'สีแดงสำหรับค่าติดลบ และแถบข้อมูลสำหรับค่าที่เหลือ',
      zh: '负数标红，其余显示数据条。',
    },
    code: `var profit = ws.Range("D2:D200");
profit.AddConditionalFormat().WhenLessThan(0)
      .Font.SetFontColor(XLColor.Red);
profit.AddConditionalFormat().DataBar(XLColor.SkyBlue)
      .LowestValue().HighestValue();`,
  },
  {
    id: 'dropdown',
    category: 'advanced',
    title: { en: 'Drop-down list from another sheet', th: 'ดรอปดาวน์จากชีตอื่น', zh: '引用其他工作表的下拉列表' },
    desc: {
      en: 'Keep the options on a hidden "Lists" sheet.',
      th: 'เก็บตัวเลือกไว้ในชีต "Lists" ที่ซ่อนไว้',
      zh: '把选项放在隐藏的 "Lists" 工作表中。',
    },
    code: `var lists = wb.AddWorksheet("Lists");
lists.Cell("A1").InsertData(new[] { "Bangkok", "Chiang Mai", "Beijing", "London" });
lists.Hide();

var city = ws.Range("C2:C500").CreateDataValidation();
city.List(lists.Range("A1:A4"), true);`,
  },
  {
    id: 'protect',
    category: 'advanced',
    title: { en: 'Protect a sheet, unlock input cells', th: 'ป้องกันชีตแต่ปลดล็อกช่องกรอกข้อมูล', zh: '保护工作表并解锁输入单元格' },
    desc: {
      en: 'Users can only edit the cells you unlock.',
      th: 'ผู้ใช้แก้ไขได้เฉพาะเซลล์ที่คุณปลดล็อกไว้',
      zh: '用户只能编辑你解锁的单元格。',
    },
    code: `ws.Range("B2:B20").Style.Protection.SetLocked(false);
ws.Protect("s3cret")
  .AllowElement(XLSheetProtectionElements.FormatColumns)
  .AllowElement(XLSheetProtectionElements.AutoFilter);`,
  },
  {
    id: 'image',
    category: 'advanced',
    title: { en: 'Insert a picture', th: 'แทรกรูปภาพ', zh: '插入图片' },
    desc: {
      en: 'Place a logo at a cell and scale it.',
      th: 'วางโลโก้ที่เซลล์ที่กำหนดและปรับขนาด',
      zh: '把 logo 放在指定单元格并缩放。',
    },
    code: `ws.AddPicture("logo.png")
  .MoveTo(ws.Cell("A1"))
  .Scale(0.5);`,
  },
  {
    id: 'print',
    category: 'advanced',
    title: { en: 'Print setup', th: 'ตั้งค่าการพิมพ์', zh: '打印设置' },
    desc: {
      en: 'Landscape, fit to one page wide, repeat the header on each page.',
      th: 'แนวนอน ย่อให้พอดีความกว้างหนึ่งหน้า และพิมพ์หัวตารางซ้ำทุกหน้า',
      zh: '横向、缩放为一页宽，并在每页重复标题行。',
    },
    code: `ws.PageSetup.PageOrientation = XLPageOrientation.Landscape;
ws.PageSetup.PaperSize = XLPaperSize.A4Paper;
ws.PageSetup.FitToPages(1, 0);          // 1 page wide, any height
ws.PageSetup.SetRowsToRepeatAtTop(1, 1);
ws.PageSetup.Header.Center.AddText("Sales Report");`,
  },
  {
    id: 'pivot',
    category: 'advanced',
    title: { en: 'Create a pivot table', th: 'สร้าง Pivot Table', zh: '创建数据透视表' },
    desc: {
      en: 'Summarise a source table by region and product.',
      th: 'สรุปข้อมูลจากตารางต้นทางตามภูมิภาคและสินค้า',
      zh: '按地区和产品汇总源表格。',
    },
    code: `var source = ws.Range("A1:D500");
var pivotSheet = wb.AddWorksheet("Pivot");

var pt = pivotSheet.PivotTables.Add("SalesPivot", pivotSheet.Cell(1, 1), source);
pt.RowLabels.Add("Region");
pt.ColumnLabels.Add("Product");
pt.Values.Add("Units").SetSummaryFormula(XLPivotSummary.Sum);`,
  },
  {
    id: 'genthaiid-gen2',
    category: 'ports',
    wide: true,
    source: { label: 'PingHuskar/genthaiid', url: 'https://github.com/PingHuskar/genthaiid' },
    title: {
      en: 'genthaiid gen2() → sheet of test Thai IDs',
      th: 'genthaiid gen2() → ชีตเลขบัตรประชาชนไทยสำหรับทดสอบ',
      zh: 'genthaiid gen2() → 泰国身份证测试号码表',
    },
    desc: {
      en: 'C# port of `gen2()`: the first digit is a person type (1-8), digits 2-3 are a real province code, and digit 13 is the checksum. The IDs go into a table with their parts broken out, plus a count per province. Use these for test data only.',
      th: 'พอร์ต `gen2()` เป็น C#: หลักแรกคือประเภทบุคคล (1-8) หลัก 2-3 เป็นรหัสจังหวัดจริง และหลักที่ 13 เป็นเลขตรวจสอบ เลขที่ได้จะลงตารางพร้อมแยกส่วนประกอบ และสรุปจำนวนตามจังหวัด ใช้เป็นข้อมูลทดสอบเท่านั้น',
      zh: '`gen2()` 的 C# 移植：第 1 位是人员类型（1-8），第 2-3 位是真实的府代码，第 13 位是校验位。生成的号码写入表格并拆分各部分，另附按府统计的数量。仅用作测试数据。',
    },
    code: `// ---- ThaiId.cs ----
public static partial class ThaiId
{
    // Province codes (digits 2-3) as (Thai, English).
    // Full list of 77 codes: genthaiid/src/getDescription.js
    public static readonly Dictionary<string, (string Th, string En)> Provinces = new()
    {
        ["10"] = ("กรุงเทพมหานคร", "Bangkok"),
        ["11"] = ("สมุทรปราการ", "Samut Prakan"),
        ["12"] = ("นนทบุรี", "Nonthaburi"),
        ["20"] = ("ชลบุรี", "Chon Buri"),
        ["30"] = ("นครราชสีมา", "Nakhon Ratchasima"),
        ["40"] = ("ขอนแก่น", "Khon Kaen"),
        ["50"] = ("เชียงใหม่", "Chiang Mai"),
        ["83"] = ("ภูเก็ต", "Phuket"),
        ["90"] = ("สงขลา", "Songkhla"),
    };

    // Weights 13..2, then (11 - sum % 11) % 10
    public static int GetLastDigit(string first12) =>
        (11 - first12.Select((ch, i) => (ch - '0') * (13 - i)).Sum() % 11) % 10;

    // gen2({ personType, province }) — returns null when an option is invalid
    public static string? Gen2(int? personType = null, string? province = null)
    {
        int first = personType ?? Random.Shared.Next(1, 9);
        if (first is < 1 or > 8) return null;

        var codes = Provinces.Keys.ToArray();
        var key = province?.Trim();
        string? code = key is null
            ? codes[Random.Shared.Next(codes.Length)]
            : codes.FirstOrDefault(c => c == key
                || Provinces[c].Th == key
                || Provinces[c].En.Equals(key, StringComparison.OrdinalIgnoreCase));
        if (code is null) return null;

        var first12 = $"{first}{code}{Random.Shared.NextInt64(1_000_000_000):D9}";
        return first12 + GetLastDigit(first12);
    }
}

// ---- Program.cs ----
using ClosedXML.Excel;

var ids = Enumerable.Range(0, 100).Select(_ => ThaiId.Gen2(personType: 1)!)
    .Concat(Enumerable.Range(0, 25).Select(_ => ThaiId.Gen2(province: "เชียงใหม่")!))
    .Concat(Enumerable.Range(0, 25).Select(_ => ThaiId.Gen2(personType: 3, province: "Bangkok")!))
    .Select(id => new
    {
        Id = id,                                   // keep as text, not a number
        Formatted = $"{id[0]}-{id[1..5]}-{id[5..10]}-{id[10..12]}-{id[12]}",
        PersonType = id[0] - '0',
        ProvinceCode = id[1..3],
        ProvinceTh = ThaiId.Provinces[id[1..3]].Th,
        ProvinceEn = ThaiId.Provinces[id[1..3]].En,
        CheckDigit = id[12] - '0',
    })
    .ToList();                                     // materialise once: Gen2 is random

using var wb = new XLWorkbook();
var ws = wb.AddWorksheet("Thai IDs");
var table = ws.Cell("A1").InsertTable(ids, "ThaiIds");
table.Theme = XLTableTheme.TableStyleMedium4;
ws.Column("A").Style.Font.FontName = "Consolas";
ws.SheetView.FreezeRows(1);
ws.Columns().AdjustToContents();

var summary = wb.AddWorksheet("By province");
summary.Cell("A1").InsertTable(
    ids.GroupBy(x => (x.ProvinceCode, x.ProvinceTh, x.ProvinceEn))
       .OrderBy(g => g.Key.ProvinceCode)
       .Select(g => new { Code = g.Key.ProvinceCode, g.Key.ProvinceTh, g.Key.ProvinceEn, Count = g.Count() }),
    "ByProvince");
summary.Columns().AdjustToContents();

wb.SaveAs("thai-ids.xlsx");`,
  },
  {
    id: 'genthaiid-verify',
    category: 'ports',
    wide: true,
    source: { label: 'PingHuskar/genthaiid', url: 'https://github.com/PingHuskar/genthaiid' },
    title: {
      en: 'genthaiid verify() → flag invalid IDs in a file',
      th: 'genthaiid verify() → ตรวจหาเลขบัตรที่ไม่ถูกต้องในไฟล์',
      zh: 'genthaiid verify() → 标出文件中无效的身份证号',
    },
    desc: {
      en: 'Ports `verify()`: it requires 13 digits, a first digit of 1-8 and a matching check digit. The code adds a TRUE/FALSE column, highlights bad rows, writes the same check as an Excel formula, and blocks wrong-length input with data validation.',
      th: 'พอร์ต `verify()`: ต้องมี 13 หลัก หลักแรกเป็น 1-8 และเลขตรวจสอบต้องตรงกัน โค้ดจะเพิ่มคอลัมน์ TRUE/FALSE ไฮไลต์แถวที่ผิด เขียนการตรวจแบบเดียวกันเป็นสูตร Excel และใช้การตรวจสอบข้อมูลกันการกรอกความยาวผิด',
      zh: '移植 `verify()`：要求 13 位数字、首位为 1-8 且校验位匹配。代码会添加 TRUE/FALSE 列、高亮错误行、把同样的校验写成 Excel 公式，并用数据验证阻止长度错误的输入。',
    },
    code: `// ---- ThaiId.Verify.cs ---- (adds to ThaiId from the gen2 snippet)
using System.Text.RegularExpressions;

public static partial class ThaiId
{
    // Like genthaiid verify(), but also accepts dashes/spaces (as getDescription() does)
    public static bool Verify(string? raw, bool checkFirstDigit = true, bool checkLastDigit = true)
    {
        var id = (raw ?? "").Replace("-", "").Replace(" ", "");
        if (!Regex.IsMatch(id, @"^\\d{13}$")) return false;
        if (checkFirstDigit && id[0] is < '1' or > '8') return false;
        return !checkLastDigit || GetLastDigit(id[..12]) == id[12] - '0';
    }
}

// ---- Program.cs ----
using ClosedXML.Excel;

using var wb = new XLWorkbook("customers.xlsx");
var ws = wb.Worksheet(1);
const int idCol = 2;                                   // column B holds the ID
int okCol = ws.LastColumnUsed()!.ColumnNumber() + 1;
int lastRow = ws.LastRowUsed()!.RowNumber();

ws.Cell(1, okCol).Value = "ID valid";
ws.Cell(1, okCol + 1).Value = "Excel check";

foreach (var row in ws.RowsUsed().Skip(1))
{
    bool ok = ThaiId.Verify(row.Cell(idCol).GetString());
    row.Cell(okCol).Value = ok;
    if (!ok)
        row.Cell(idCol).Style.Fill.BackgroundColor = XLColor.FromHtml("#F8D7DA");
}

// Same rules as a live formula (13 digits, no dashes):
// =IFERROR(AND(LEN(B2)=13, first digit 1-8, MOD(11-MOD(B2₁*13+…+B2₁₂*2,11),10)=B2₁₃), FALSE)
string id = $"RC{idCol}";
string weighted = string.Join("+", Enumerable.Range(1, 12).Select(i => $"MID({id},{i},1)*{14 - i}"));
ws.Range(2, okCol + 1, lastRow, okCol + 1).FormulaR1C1 =
    $"=IFERROR(AND(LEN({id})=13,VALUE(LEFT({id}))>=1,VALUE(LEFT({id}))<=8," +
    $"MOD(11-MOD({weighted},11),10)=VALUE(RIGHT({id}))),FALSE)";

// Stop people typing IDs of the wrong length from now on
var rule = ws.Range(2, idCol, 5000, idCol).CreateDataValidation();
rule.TextLength.EqualTo(13);
rule.ErrorTitle = "Thai ID";
rule.ErrorMessage = "Enter exactly 13 digits without dashes.";

ws.Range(1, okCol, 1, okCol + 1).Style.Font.Bold = true;
ws.RangeUsed()!.SetAutoFilter();
wb.Save();`,
  },
  {
    id: 'installment-plan',
    category: 'ports',
    wide: true,
    source: { label: 'PingHuskar/npm-installment-plan', url: 'https://github.com/PingHuskar/npm-installment-plan' },
    title: {
      en: 'installment-plan → loan schedule workbook',
      th: 'installment-plan → เวิร์กบุ๊กตารางผ่อนชำระ',
      zh: 'installment-plan → 贷款还款计划工作簿',
    },
    desc: {
      en: 'C# port of `CalculateInstallmentPlan`. It uses tiered rates and actual/365 daily interest. When a payment does not cover the interest, the shortfall is carried over to the next month, and the last row settles the balance. The schedule is written as an Excel table with totals and a summary block. Top-ups are left out to keep the example short.',
      th: 'พอร์ต `CalculateInstallmentPlan` เป็น C# ใช้อัตราดอกเบี้ยแบบขั้นบันไดและคิดดอกเบี้ยรายวันแบบ actual/365 ถ้าค่างวดไม่พอจ่ายดอกเบี้ย ส่วนที่ขาดจะยกไปเดือนถัดไป และงวดสุดท้ายจะปิดยอดคงเหลือ ตารางผ่อนจะเขียนเป็นตาราง Excel พร้อมแถวผลรวมและส่วนสรุป ตัดส่วน top-up ออกเพื่อให้ตัวอย่างสั้น',
      zh: '`CalculateInstallmentPlan` 的 C# 移植。采用分段利率，按 actual/365 计算日息。当期还款不足以支付利息时，差额结转到下个月，最后一期结清余额。还款计划写成带汇总行和摘要区的 Excel 表格。为保持示例简短，省略了追加还款（top-up）。',
    },
    code: `// ---- LoanPlan.cs ----
public record Tier(int From, int To, decimal Installment, decimal IntRate);
public record Row(int No, DateTime? PrevDate, DateTime DueDate, int Days, decimal Payment,
                  decimal Interest, decimal Principal, decimal Remaining, decimal AccruedInterest);

public static partial class LoanPlan
{
    public static decimal R2(decimal x) => Math.Round(x, 2, MidpointRounding.AwayFromZero);

    public static DateTime DueIn(DateTime month, int dueDay) =>
        new(month.Year, month.Month, Math.Min(dueDay, DateTime.DaysInMonth(month.Year, month.Month)));

    public static List<Row> Installments(DateTime disbursed, DateTime firstDue, int dueDay,
                                         decimal principal, Tier[] tiers, int startCount = 0)
    {
        int days = (firstDue.Date - disbursed.Date).Days;
        if (days is < 0 or >= 45)
            throw new ArgumentException($"Days to first payment must be 0-44, got {days}.");

        int term = tiers[^1].To;
        var t1 = tiers[0];
        decimal interest = R2(principal * days / 365m * t1.IntRate);
        decimal deduct = R2(t1.Installment - interest);
        decimal remaining = R2(principal - deduct);
        var rows = new List<Row> { new(startCount + 1, null, firstDue, days, t1.Installment, interest, deduct, remaining, 0) };

        int n = startCount + 1;
        decimal accrued = 0;
        DateTime prev = firstDue, month = firstDue;

        while (n + 1 <= term)
        {
            // Due day >= 25 with a first payment on day 1-5: the next due date is in the same month
            bool sameMonth = n == 1 && dueDay >= 25 && firstDue.Day <= 5;
            if (!sameMonth) month = month.AddMonths(1);

            var due = DueIn(month, dueDay);
            days = (due - prev).Days;
            var tier = tiers.First(t => n + 1 >= t.From && n + 1 <= t.To);

            interest = R2(remaining * days / 365m * tier.IntRate);
            deduct = R2(tier.Installment - (interest + accrued));
            if (deduct < 0) { accrued = -deduct; deduct = 0; interest = tier.Installment; }
            else accrued = 0;

            if (deduct >= remaining || n + 1 >= term)        // final installment settles the balance
            {
                interest = R2(interest + accrued);
                rows.Add(new(n + 1, prev, due, days, R2(remaining + interest), interest, remaining, 0, 0));
                break;
            }

            remaining = R2(remaining - deduct);
            rows.Add(new(n + 1, prev, due, days, tier.Installment, interest, deduct, remaining, accrued));
            prev = due;
            n++;
        }
        return rows;
    }
}

// ---- Program.cs ----  (same inputs as the package README)
using ClosedXML.Excel;

var tiers = new[]
{
    new Tier(1, 12, 2300m, 0.0239m),
    new Tier(13, 24, 2300m, 0.0414m),
    new Tier(25, 36, 2300m, 0.0414m),
    new Tier(37, 120, 2300m, 0.0594m),
};
var plan = LoanPlan.Installments(new DateTime(2023, 10, 25), new DateTime(2023, 11, 24), 24, 500_000m, tiers);

using var wb = new XLWorkbook();
var ws = wb.AddWorksheet("Schedule");

ws.Cell("A1").Value = "Installment plan";
ws.Cell("A1").Style.Font.SetBold().Font.SetFontSize(16);
ws.Cell("A2").Value = "Principal";      ws.Cell("B2").Value = 500_000m;
ws.Cell("A3").Value = "Installments";   ws.Cell("B3").Value = plan.Count;
ws.Cell("A4").Value = "Total interest"; ws.Cell("B4").FormulaA1 = "SUM(Plan[Interest])";
ws.Range("B2:B4").Style.NumberFormat.Format = "#,##0.00";

var table = ws.Cell("A6").InsertTable(plan, "Plan");
table.Theme = XLTableTheme.TableStyleMedium2;
table.ShowTotalsRow = true;
table.Field("No").TotalsRowLabel = "Total";
foreach (var f in new[] { "Payment", "Interest", "Principal" })
    table.Field(f).TotalsRowFunction = XLTotalsRowFunction.Sum;

// Format the table's own columns only, so the summary block above keeps its formats
table.Columns(2, 3).Style.DateFormat.Format = "dd/MM/yyyy";
table.Columns(5, 9).Style.NumberFormat.Format = "#,##0.00";

// Months where the payment did not cover the interest
table.DataRange.Column(9).AddConditionalFormat().WhenGreaterThan(0)
     .Fill.SetBackgroundColor(XLColor.FromHtml("#FFF2CC"));

ws.SheetView.FreezeRows(6);
ws.Columns().AdjustToContents();
wb.SaveAs("installment-plan.xlsx");`,
  },
  {
    id: 'disbursement-plan',
    category: 'ports',
    wide: true,
    source: { label: 'PingHuskar/npm-installment-plan', url: 'https://github.com/PingHuskar/npm-installment-plan' },
    title: {
      en: 'installment-plan → schedule from several disbursements',
      th: 'installment-plan → ตารางผ่อนจากการเบิกจ่ายหลายครั้ง',
      zh: 'installment-plan → 多笔放款的还款计划',
    },
    desc: {
      en: 'C# port of `CalculateDisbursementPlan`. Disbursements on the same date are grouped, and the first installment’s interest is charged per group. The rest of the schedule is handed to `LoanPlan.Installments()` from the previous snippet. The result is two sheets: the inputs, and the schedule.',
      th: 'พอร์ต `CalculateDisbursementPlan` เป็น C# การเบิกจ่ายวันเดียวกันจะรวมเป็นกลุ่ม และคิดดอกเบี้ยงวดแรกแยกตามแต่ละกลุ่ม งวดที่เหลือส่งต่อให้ `LoanPlan.Installments()` จากตัวอย่างก่อนหน้า ผลลัพธ์มีสองชีต: ข้อมูลนำเข้า และตารางผ่อน',
      zh: '`CalculateDisbursementPlan` 的 C# 移植。同一日期的放款会合并为一组，首期利息按每组分别计算，其余还款计划交给上一个示例中的 `LoanPlan.Installments()`。结果包含两个工作表：输入数据和还款计划。',
    },
    code: `// ---- LoanPlan.Disbursements.cs ---- (adds to LoanPlan from the previous snippet)
public record Disbursement(DateTime Date, decimal Amount);

public static partial class LoanPlan
{
    public static List<Row> Disbursements(Disbursement[] disb, Tier[] tiers, DateTime firstDue, int dueDay)
    {
        var t1 = tiers[0];
        decimal firstInterest = 0;
        foreach (var g in disb.GroupBy(d => d.Date.Date))
        {
            int d = (firstDue.Date - g.Key).Days;
            if (d is < 0 or >= 45)
                throw new ArgumentException($"Disbursement on {g.Key:d} is {d} days before the first payment.");
            firstInterest += R2(g.Sum(x => x.Amount) * d / 365m * t1.IntRate);
        }
        firstInterest = R2(firstInterest);

        decimal principal = disb.Sum(x => x.Amount);
        decimal deduct = t1.Installment - firstInterest;
        decimal remaining = R2(principal - deduct);
        int days = (firstDue.Date - disb.Min(x => x.Date).Date).Days;

        bool sameMonth = dueDay >= 25 && firstDue.Day <= 5;
        var secondDue = DueIn(sameMonth ? firstDue : firstDue.AddMonths(1), dueDay);

        var rows = new List<Row> { new(1, null, firstDue, days, t1.Installment, firstInterest, deduct, remaining, 0) };
        rows.AddRange(Installments(firstDue, secondDue, dueDay, remaining, tiers, startCount: 1));
        return rows;
    }
}

// ---- Program.cs ----  (same inputs as the package demo)
using ClosedXML.Excel;

var tiers = new[]
{
    new Tier(1, 3, 11_040m, 0.0888m),
    new Tier(4, 60, 11_040m, 0.1199m),
};
var disb = new[]
{
    new Disbursement(new DateTime(2025, 4, 25), 230_000m),
    new Disbursement(new DateTime(2025, 4, 25), 160_000m),
    new Disbursement(new DateTime(2025, 4, 28), 100_000m),
    new Disbursement(new DateTime(2025, 4, 28),  10_000m),
};
var plan = LoanPlan.Disbursements(disb, tiers, new DateTime(2025, 5, 6), dueDay: 6);

using var wb = new XLWorkbook();

var input = wb.AddWorksheet("Disbursements");
var dt = input.Cell("A1").InsertTable(disb, "Disbursements");
dt.ShowTotalsRow = true;
dt.Field("Amount").TotalsRowFunction = XLTotalsRowFunction.Sum;
input.Column("A").Style.DateFormat.Format = "dd/MM/yyyy";
input.Column("B").Style.NumberFormat.Format = "#,##0.00";
input.Columns().AdjustToContents();

var ws = wb.AddWorksheet("Schedule");
var table = ws.Cell("A1").InsertTable(plan, "Schedule");
table.Theme = XLTableTheme.TableStyleMedium7;
ws.Columns("B:C").Style.DateFormat.Format = "dd/MM/yyyy";
ws.Columns("E:I").Style.NumberFormat.Format = "#,##0.00";
ws.SheetView.FreezeRows(1);
ws.Columns().AdjustToContents();

wb.SaveAs("disbursement-plan.xlsx");`,
  },
];

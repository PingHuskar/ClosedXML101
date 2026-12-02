import type { L } from '../i18n';

export type CheatItem = { task: L; code: string };
export type CheatGroup = { id: string; title: L; items: CheatItem[] };

const T = (en: string, th: string, zh: string): L => ({ en, th, zh });

export const cheatsheet: CheatGroup[] = [
  {
    id: 'workbook',
    title: T('Workbook', 'เวิร์กบุ๊ก', '工作簿'),
    items: [
      { task: T('Install package', 'ติดตั้งแพ็กเกจ', '安装包'), code: 'dotnet add package ClosedXML' },
      { task: T('Namespace', 'Namespace', '命名空间'), code: 'using ClosedXML.Excel;' },
      { task: T('New workbook', 'สร้างเวิร์กบุ๊กใหม่', '新建工作簿'), code: 'using var wb = new XLWorkbook();' },
      { task: T('Open from file', 'เปิดจากไฟล์', '从文件打开'), code: 'new XLWorkbook("in.xlsx")' },
      { task: T('Open from stream', 'เปิดจากสตรีม', '从流打开'), code: 'new XLWorkbook(stream)' },
      { task: T('Save as', 'บันทึกเป็น', '另存为'), code: 'wb.SaveAs("out.xlsx");' },
      { task: T('Save to stream', 'บันทึกลงสตรีม', '保存到流'), code: 'wb.SaveAs(memoryStream);' },
      { task: T('Save opened file', 'บันทึกไฟล์ที่เปิดอยู่', '保存已打开的文件'), code: 'wb.Save();' },
      { task: T('Recalculate formulas', 'คำนวณสูตรใหม่ทั้งหมด', '重新计算所有公式'), code: 'wb.RecalculateAllFormulas();' },
    ],
  },
  {
    id: 'sheets',
    title: T('Worksheets', 'เวิร์กชีต', '工作表'),
    items: [
      { task: T('Add sheet', 'เพิ่มชีต', '添加工作表'), code: 'var ws = wb.AddWorksheet("Data");' },
      { task: T('Get by name', 'ดึงตามชื่อ', '按名称获取'), code: 'wb.Worksheet("Data")' },
      { task: T('Get by position (1-based)', 'ดึงตามตำแหน่ง (เริ่มที่ 1)', '按位置获取（从 1 开始）'), code: 'wb.Worksheet(1)' },
      { task: T('Check exists', 'ตรวจว่ามีอยู่หรือไม่', '检查是否存在'), code: 'wb.TryGetWorksheet("Data", out var ws)' },
      { task: T('Rename', 'เปลี่ยนชื่อ', '重命名'), code: 'ws.Name = "Report";' },
      { task: T('Copy', 'คัดลอก', '复制'), code: 'ws.CopyTo("Report 2");' },
      { task: T('Delete', 'ลบ', '删除'), code: 'ws.Delete();' },
      { task: T('Hide', 'ซ่อน', '隐藏'), code: 'ws.Hide();' },
      { task: T('Tab color', 'สีแท็บ', '标签颜色'), code: 'ws.SetTabColor(XLColor.Green);' },
      { task: T('Hide gridlines', 'ซ่อนเส้นตาราง', '隐藏网格线'), code: 'ws.ShowGridLines = false;' },
    ],
  },
  {
    id: 'cells',
    title: T('Cells & values', 'เซลล์และค่า', '单元格与值'),
    items: [
      { task: T('Cell by A1', 'เซลล์แบบ A1', '按 A1 获取单元格'), code: 'ws.Cell("B2")' },
      { task: T('Cell by row/col', 'เซลล์ตามแถว/คอลัมน์', '按行列获取单元格'), code: 'ws.Cell(2, 2)' },
      { task: T('Set value', 'กำหนดค่า', '设置值'), code: 'c.Value = 123.45;' },
      { task: T('Clear value', 'ล้างค่า', '清除值'), code: 'c.Value = Blank.Value;' },
      { task: T('Read as string', 'อ่านเป็นสตริง', '读取为字符串'), code: 'c.GetString()' },
      { task: T('Read as type', 'อ่านตามชนิด', '按类型读取'), code: 'c.GetValue<int>()' },
      { task: T('Safe read', 'อ่านแบบปลอดภัย', '安全读取'), code: 'c.TryGetValue(out decimal d)' },
      { task: T('Displayed text', 'ข้อความที่แสดง', '显示文本'), code: 'c.GetFormattedString()' },
      { task: T('Is empty?', 'ว่างหรือไม่', '是否为空'), code: 'c.IsEmpty()' },
      { task: T('Value type', 'ชนิดของค่า', '值类型'), code: 'c.Value.Type == XLDataType.Number' },
      { task: T('Hyperlink', 'ไฮเปอร์ลิงก์', '超链接'), code: 'c.SetHyperlink(new XLHyperlink("https://…"));' },
      { task: T('Comment', 'ความคิดเห็น', '批注'), code: 'c.CreateComment().AddText("Check this");' },
    ],
  },
  {
    id: 'ranges',
    title: T('Ranges, rows, columns', 'ช่วง แถว คอลัมน์', '区域、行、列'),
    items: [
      { task: T('Range', 'ช่วง', '区域'), code: 'ws.Range("A1:D10")' },
      { task: T('Used range', 'ช่วงที่มีข้อมูล', '已使用区域'), code: 'ws.RangeUsed()' },
      { task: T('Used rows', 'แถวที่มีข้อมูล', '已使用的行'), code: 'ws.RowsUsed()' },
      { task: T('Last row number', 'เลขแถวสุดท้าย', '最后一行行号'), code: 'ws.LastRowUsed().RowNumber()' },
      { task: T('Insert rows', 'แทรกแถว', '插入行'), code: 'ws.Row(5).InsertRowsAbove(3);' },
      { task: T('Delete column', 'ลบคอลัมน์', '删除列'), code: 'ws.Column("C").Delete();' },
      { task: T('Merge', 'ผสานเซลล์', '合并'), code: 'ws.Range("A1:D1").Merge();' },
      { task: T('Insert collection', 'แทรกคอลเลกชัน', '插入集合'), code: 'ws.Cell("A2").InsertData(list);' },
      { task: T('Sort', 'เรียงลำดับ', '排序'), code: 'r.Sort(2, XLSortOrder.Descending);' },
      { task: T('Clear contents only', 'ล้างเฉพาะค่า', '仅清除内容'), code: 'r.Clear(XLClearOptions.Contents);' },
    ],
  },
  {
    id: 'style',
    title: T('Style', 'การจัดรูปแบบ', '样式'),
    items: [
      { task: T('Bold', 'ตัวหนา', '粗体'), code: 'c.Style.Font.Bold = true;' },
      { task: T('Font size / name', 'ขนาด / ชื่อฟอนต์', '字号 / 字体'), code: 'c.Style.Font.FontSize = 14; c.Style.Font.FontName = "Calibri";' },
      { task: T('Font color', 'สีตัวอักษร', '字体颜色'), code: 'c.Style.Font.FontColor = XLColor.Red;' },
      { task: T('Fill color', 'สีพื้นหลัง', '填充颜色'), code: 'c.Style.Fill.BackgroundColor = XLColor.FromHtml("#FFF2CC");' },
      { task: T('Center', 'จัดกึ่งกลาง', '居中'), code: 'c.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;' },
      { task: T('Wrap text', 'ตัดบรรทัดอัตโนมัติ', '自动换行'), code: 'c.Style.Alignment.WrapText = true;' },
      { task: T('Border', 'เส้นขอบ', '边框'), code: 'r.Style.Border.OutsideBorder = XLBorderStyleValues.Thin;' },
      { task: T('Number format', 'รูปแบบตัวเลข', '数字格式'), code: 'c.Style.NumberFormat.Format = "#,##0.00";' },
      { task: T('Date format', 'รูปแบบวันที่', '日期格式'), code: 'c.Style.DateFormat.Format = "yyyy-MM-dd";' },
      { task: T('Column width', 'ความกว้างคอลัมน์', '列宽'), code: 'ws.Column("A").Width = 20;' },
      { task: T('Row height', 'ความสูงแถว', '行高'), code: 'ws.Row(1).Height = 30;' },
      { task: T('Auto-fit columns', 'ปรับความกว้างอัตโนมัติ', '自动调整列宽'), code: 'ws.Columns().AdjustToContents();' },
    ],
  },
  {
    id: 'formulas',
    title: T('Formulas', 'สูตร', '公式'),
    items: [
      { task: T('A1 formula', 'สูตรแบบ A1', 'A1 公式'), code: 'c.FormulaA1 = "SUM(A1:A10)";' },
      { task: T('R1C1 formula', 'สูตรแบบ R1C1', 'R1C1 公式'), code: 'r.FormulaR1C1 = "RC[-1]*2";' },
      { task: T('Has formula?', 'มีสูตรหรือไม่', '是否含公式'), code: 'c.HasFormula' },
      { task: T('Calculated value', 'ค่าที่คำนวณแล้ว', '计算结果'), code: 'c.Value' },
    ],
  },
  {
    id: 'tables',
    title: T('Tables', 'ตาราง', '表格'),
    items: [
      { task: T('Insert as table', 'แทรกเป็นตาราง', '作为表格插入'), code: 'ws.Cell("A1").InsertTable(list, "T1");' },
      { task: T('Range to table', 'แปลงช่วงเป็นตาราง', '区域转表格'), code: 'ws.Range("A1:C9").CreateTable("T1");' },
      { task: T('Get table', 'ดึงตาราง', '获取表格'), code: 'ws.Table("T1")' },
      { task: T('Theme', 'ธีม', '主题'), code: 't.Theme = XLTableTheme.TableStyleMedium2;' },
      { task: T('Totals row', 'แถวผลรวม', '汇总行'), code: 't.ShowTotalsRow = true;' },
      { task: T('Column total', 'ผลรวมคอลัมน์', '列汇总'), code: 't.Field("Qty").TotalsRowFunction = XLTotalsRowFunction.Sum;' },
      { task: T('To DataTable', 'แปลงเป็น DataTable', '转为 DataTable'), code: 't.AsNativeDataTable()' },
    ],
  },
  {
    id: 'view',
    title: T('View & features', 'มุมมองและฟีเจอร์', '视图与功能'),
    items: [
      { task: T('Freeze header', 'ตรึงหัวตาราง', '冻结标题'), code: 'ws.SheetView.FreezeRows(1);' },
      { task: T('Freeze rows + cols', 'ตรึงแถวและคอลัมน์', '冻结行和列'), code: 'ws.SheetView.Freeze(1, 1);' },
      { task: T('Auto-filter', 'ตัวกรองอัตโนมัติ', '自动筛选'), code: 'ws.RangeUsed().SetAutoFilter();' },
      { task: T('Conditional format', 'จัดรูปแบบตามเงื่อนไข', '条件格式'), code: 'r.AddConditionalFormat().WhenGreaterThan(100).Fill.SetBackgroundColor(XLColor.LightGreen);' },
      { task: T('Drop-down list', 'รายการดรอปดาวน์', '下拉列表'), code: 'r.CreateDataValidation().List("\\"A,B,C\\"", true);' },
      { task: T('Protect sheet', 'ป้องกันชีต', '保护工作表'), code: 'ws.Protect("password");' },
      { task: T('Picture', 'รูปภาพ', '图片'), code: 'ws.AddPicture("logo.png").MoveTo(ws.Cell("A1"));' },
      { task: T('Landscape print', 'พิมพ์แนวนอน', '横向打印'), code: 'ws.PageSetup.PageOrientation = XLPageOrientation.Landscape;' },
    ],
  },
];

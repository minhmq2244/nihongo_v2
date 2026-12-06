import json
from html.parser import HTMLParser
from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs' / 'dekiru-bai-1-11-tu-vung-kanji-ngu-phap.docx'

class TextParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
    def handle_data(self, data):
        text = ' '.join(data.split())
        if text:
            self.parts.append(text)
    def text(self):
        return ' '.join(self.parts)

def html_text(value):
    parser = TextParser()
    parser.feed(value or '')
    return parser.text()

def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = tc_pr.find(qn('w:shd'))
    if shd is None:
        shd = OxmlElement('w:shd')
        tc_pr.append(shd)
    shd.set(qn('w:fill'), fill)

def set_cell_text(cell, text, bold=False, color=None):
    cell.text = ''
    p = cell.paragraphs[0]
    run = p.add_run(str(text or ''))
    run.bold = bold
    if color:
        run.font.color.rgb = RGBColor(*color)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER

def add_table(doc, headers, rows, widths=None):
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = 'Table Grid'
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, header in enumerate(headers):
        set_cell_text(table.rows[0].cells[i], header, bold=True, color=(255, 255, 255))
        shade(table.rows[0].cells[i], '2F5597')
    for row in rows:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            set_cell_text(cells[i], value)
            if len(table.rows) % 2 == 0:
                shade(cells[i], 'EAF2F8')
    if widths:
        for row in table.rows:
            for i, width in enumerate(widths):
                row.cells[i].width = Inches(width)
    doc.add_paragraph()
    return table

def add_grammar(doc, grammar_points):
    for point in grammar_points:
        p = doc.add_paragraph(style='Heading 3')
        p.add_run(html_text(point.get('title', '')))
        body = html_text(point.get('html', ''))
        if body:
            for chunk in body.split('  '):
                if chunk.strip():
                    doc.add_paragraph(chunk.strip())

def main():
    doc = Document()
    section = doc.sections[0]
    section.top_margin = Inches(0.65)
    section.bottom_margin = Inches(0.65)
    section.left_margin = Inches(0.7)
    section.right_margin = Inches(0.7)
    styles = doc.styles
    styles['Normal'].font.name = 'Arial'
    styles['Normal'].font.size = Pt(9.5)
    for style_name, size, color in [('Title', 22, '1F4E79'), ('Heading 1', 16, '1F4E79'), ('Heading 2', 13, '2F5597'), ('Heading 3', 11, '365F91')]:
        style = styles[style_name]
        style.font.name = 'Arial'
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)

    title = doc.add_paragraph(style='Title')
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    title.add_run('Dekiru Nihongo · Bài 1–11')
    subtitle = doc.add_paragraph()
    subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
    subtitle.add_run('Từ vựng · Kanji · Ngữ pháp').bold = True
    note = doc.add_paragraph()
    note.add_run('Nguồn: ').bold = True
    note.add_run('Dữ liệu hiện có trong web Nihon-App (public/data/unit/b01.json đến b11.json). Nội dung ngữ pháp được trích xuất từ trường grammarPoints.html của web.')
    doc.add_page_break()

    summary = []
    for num in range(1, 12):
        unit_id = f'b{num:02d}'
        data = json.loads((ROOT / 'public' / 'data' / 'unit' / f'{unit_id}.json').read_text(encoding='utf-8'))
        meta = data['meta']
        vocab = data.get('vocab', [])
        kanji = data.get('kanji', [])
        grammar = data.get('grammarPoints', [])
        summary.append((num, meta.get('title', ''), len(vocab), len(kanji), len(grammar)))

        h = doc.add_paragraph(style='Heading 1')
        h.add_run(f"Bài {num}: {meta.get('title', '')}")
        doc.add_paragraph(meta.get('subtitle', ''))

        doc.add_paragraph('Từ vựng', style='Heading 2')
        vocab_rows = []
        for item in vocab:
            vocab_rows.append([item.get('jp', ''), item.get('meaning', ''), item.get('group', ''), item.get('note', '')])
        add_table(doc, ['Từ', 'Nghĩa', 'Nhóm', 'Ghi chú'], vocab_rows, [1.7, 1.7, 1.4, 2.0])

        doc.add_paragraph('Kanji', style='Heading 2')
        kanji_rows = []
        for item in kanji:
            compounds = '; '.join(f"{c.get('jp', '')} — {c.get('meaning', '')}" for c in item.get('compounds', []))
            kanji_rows.append([item.get('char', ''), item.get('hanviet', ''), item.get('onkun', ''), item.get('strokes', ''), compounds])
        add_table(doc, ['Chữ', 'Hán Việt', 'Âm đọc', 'Nét', 'Từ ghép'], kanji_rows, [0.55, 1.0, 1.2, 0.55, 3.5])

        doc.add_paragraph('Ngữ pháp', style='Heading 2')
        add_grammar(doc, grammar)
        if num < 11:
            doc.add_page_break()

    doc.add_page_break()
    doc.add_paragraph('Tổng hợp dữ liệu', style='Heading 1')
    add_table(doc, ['Bài', 'Tên trong web', 'Từ vựng', 'Kanji', 'Mục ngữ pháp'], summary, [0.5, 2.4, 1.0, 0.8, 1.2])
    doc.save(OUT)
    print(OUT)
    print('summary counts:', [(n, v, k, g) for n, _, v, k, g in summary])

if __name__ == '__main__':
    main()

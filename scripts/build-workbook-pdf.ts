// Generates public/downloads/nihon-app-workbook-500.pdf (A4 print workbook, 564 questions, zero leaked answers)
import { spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { WORKBOOK_SETS, getWorkbookStats, groupQuestionsByPart, type WorkbookQuestion, type WorkbookSet } from '../src/lib/workbook/index'

const OUT_DIR = path.resolve(process.cwd(), 'public', 'downloads')
const OUT_PDF = path.join(OUT_DIR, 'nihon-app-workbook-500.pdf')

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Format Japanese strings with 漢字（かな） into clean <ruby> tags while preserving safe <u>...</u> underlines. */
function formatJp(raw: string): string {
  const placeholderMap: string[] = []
  const withTokens = raw.replace(/<u>(.*?)<\/u>/g, (_, inner: string) => {
    const idx = placeholderMap.length
    placeholderMap.push(`<u class="u-mark">${formatRubyOnly(inner)}</u>`)
    return `__U_TOK_${idx}__`
  })
  let out = formatRubyOnly(withTokens)
  placeholderMap.forEach((html, idx) => {
    out = out.replace(`__U_TOK_${idx}__`, html)
  })
  return out
}

function formatRubyOnly(text: string): string {
  const escaped = esc(text)
  return escaped.replace(/([一-龯々ヶ]+)（([ぁ-んァ-ンー・]+)）/g, '<ruby>$1<rt>$2</rt></ruby>')
}

function findHeadlessBrowser(): string {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ]
  for (const p of candidates) {
    if (existsSync(p)) return p
  }
  throw new Error('Không tìm thấy Chrome hoặc Microsoft Edge trên máy để xuất PDF.')
}

function renderSetHtml(set: WorkbookSet, setIndex: number): string {
  const parts = groupQuestionsByPart(set.questions)
  const trackMap = new Map(set.tracks.map((t) => [t.code, t]))
  let lastPassageKey = ''
  let lastTrackBadge = ''

  const partsHtml = parts
    .map((part, partIdx) => {
      const firstQ = part.items[0]!
      const partAnchorId = `part-${esc(set.id)}-${partIdx}`

      // Special consolidated dialogue card for A1 Cloze
      if (firstQ.kind === 'listen-cloze' && firstQ.trackCode) {
        const track = trackMap.get(firstQ.trackCode)
        const clozeHtml = track?.clozeLines
          ? track.clozeLines
              .map(
                (line) => `
              <div class="cloze-line">
                <span class="speaker">${esc(line.name)}:</span>
                <span class="jp">${formatJp(line.jpWithBlanks).replace(/［\s*(\d+)\s*］/g, '<span class="blank-pill">[ $1 ] ____________</span>')}</span>
              </div>`,
              )
              .join('')
          : ''
        const inputsHtml = part.items
          .map(
            (q) => `
            <div class="cloze-answer-slot">
              <span class="q-num">Câu ${q.num}:</span>
              <span class="write-line inline-line"></span>
            </div>`,
          )
          .join('')
        return `
          <section class="part-block">
            <div class="part-header">
              <h3 id="${partAnchorId}">${esc(part.label)}</h3>
              <span class="audio-badge">🔊 Mã nghe: <strong>${esc(firstQ.trackCode)}</strong></span>
            </div>
            ${track ? `<p class="part-intro">${esc(track.introVi)}</p>` : ''}
            <div class="dialogue-box">${clozeHtml}</div>
            <div class="cloze-slots-grid">${inputsHtml}</div>
          </section>`
      }

      const itemsHtml = part.items
        .map((q) => renderQuestionHtml(q, trackMap, () => {
          const pKey = q.passage ? `${q.passage.title}::${q.passage.bodyJp}` : ''
          const showPassage = Boolean(q.passage && pKey !== lastPassageKey)
          if (q.passage) lastPassageKey = pKey
          const showTrack = Boolean(q.trackCode && q.trackCode !== lastTrackBadge)
          if (q.trackCode) lastTrackBadge = q.trackCode
          return { showPassage, showTrack }
        }))
        .join('')

      return `
        <section class="part-block">
          <div class="part-header">
            <h3 id="${partAnchorId}">${esc(part.label)}</h3>
          </div>
          ${itemsHtml}
        </section>`
    })
    .join('')

  return `
    <article class="set-page" id="set-${esc(set.id)}">
      <header class="set-header">
        <div class="set-meta">
          <span class="level-pill ${set.level === 'N4' ? 'pill-n4' : 'pill-n5'}">${esc(set.badge)}</span>
          <span class="unit-refs">Phạm vi: ${esc(set.unitRefs.join(', ').toUpperCase())} · ${set.questions.length} câu · ~${set.estimatedMinutes} phút</span>
        </div>
        <h2>Bộ đề ${setIndex + 1} · ${esc(set.title)}</h2>
        <p class="set-sub">${esc(set.subtitle)}</p>
      </header>
      ${partsHtml}
    </article>`
}

function renderQuestionHtml(
  q: WorkbookQuestion,
  trackMap: Map<string, WorkbookSet['tracks'][number]>,
  getFlags: () => { showPassage: boolean; showTrack: boolean },
): string {
  const { showPassage, showTrack } = getFlags()
  const track = q.trackCode ? trackMap.get(q.trackCode) : undefined

  const trackBanner =
    showTrack && q.trackCode
      ? `<div class="track-callout">🔊 Mã bài nghe trên Web: <strong>${esc(q.trackCode)}</strong>${track ? ` — <span>${esc(track.title)}</span>` : ''}</div>`
      : ''

  const passageBox =
    showPassage && q.passage
      ? `<div class="passage-box">
          <p class="passage-title">${esc(q.passage.title)}</p>
          ${q.passage.bodyJp
            .split(/\n+/)
            .filter((p) => p.trim().length > 0)
            .map((p) => `<p class="passage-body jp">${formatJp(p)}</p>`)
            .join('')}
          ${
            q.passage.tableRows
              ? `<table class="info-table">
                  ${q.passage.tableRows.map(([c1, c2]) => `<tr><th>${formatJp(c1)}</th><td>${formatJp(c2)}</td></tr>`).join('')}
                </table>`
              : ''
          }
        </div>`
      : ''

  if (q.kind === 'listen-dictation') {
    return `${trackBanner}
      <div class="q-card no-break">
        <div class="q-row"><span class="q-num">Câu ${q.num}.</span> <span>${esc(q.prompt)}</span></div>
        <div class="write-line"></div>
        <div class="write-line"></div>
      </div>`
  }

  if (q.kind === 'write-conjugate') {
    return `
      <div class="q-card no-break">
        <div class="q-row"><span class="q-num">Câu ${q.num}.</span> <span class="jp bold">${formatJp(q.prompt)}</span></div>
        ${q.subPrompt ? `<p class="sub-prompt">Yêu cầu: ${esc(q.subPrompt)}</p>` : ''}
        <div class="write-line"></div>
      </div>`
  }

  if (q.kind === 'write-translate') {
    return `
      <div class="q-card no-break">
        <div class="q-row"><span class="q-num">Câu ${q.num}.</span> <span>${esc(q.prompt)}</span></div>
        <div class="write-line"></div>
        <div class="write-line"></div>
      </div>`
  }

  if (q.kind === 'read-practical') {
    return `${passageBox}
      <div class="q-card no-break">
        <div class="q-row"><span class="q-num">Câu ${q.num}.</span> <span>${esc(q.prompt)}</span></div>
        <div class="write-line"></div>
        <div class="write-line"></div>
      </div>`
  }

  // Khu B JLPT Questions
  const promptHtml = q.hidePromptOnPdf
    ? `<span class="muted-italic">(Nghe câu hỏi trực tiếp trong băng ${esc(q.trackCode ?? '')})</span>`
    : `<span class="jp">${formatJp(q.prompt)}</span>`

  const subSituation = q.subPrompt ? `<div class="situation-box">${esc(q.subPrompt)}</div>` : ''

  let optionsHtml = ''
  if (q.hideOptionsOnPdf) {
    optionsHtml = `
      <div class="bubble-row">
        <span class="bubble-opt"><span class="circle">1</span> Phương án 1</span>
        <span class="bubble-opt"><span class="circle">2</span> Phương án 2</span>
        <span class="bubble-opt"><span class="circle">3</span> Phương án 3</span>
      </div>`
  } else if (q.options?.length) {
    const letters = ['1', '2', '3', '4']
    optionsHtml = `
      <div class="options-grid">
        ${q.options
          .map(
            (opt, i) => `
          <div class="opt-item">
            <span class="circle">${letters[i] ?? i + 1}</span>
            <span class="jp">${formatJp(opt)}</span>
          </div>`,
          )
          .join('')}
      </div>`
  }

  return `${trackBanner}${passageBox}
    <div class="q-card no-break">
      ${subSituation}
      <div class="q-row"><span class="q-num">Câu ${q.num}.</span> ${promptHtml}</div>
      ${optionsHtml}
    </div>`
}

function buildHtmlDocument(pageMap: Record<string, number> = {}): string {
  const stats = getWorkbookStats()
  const tocRows = WORKBOOK_SETS.map(
    (s, i) => {
      const pageLabel = pageMap[s.id] ? `Tr. ${pageMap[s.id]}` : '—'
      return `
      <tr>
        <td><a class="toc-link" href="#set-${esc(s.id)}"><strong>Bộ đề ${i + 1}</strong></a></td>
        <td><span class="toc-badge ${s.level === 'N4' ? 'pill-n4' : 'pill-n5'}">${esc(s.level)}</span></td>
        <td><a class="toc-link" href="#set-${esc(s.id)}">${esc(s.title)}</a></td>
        <td>${esc(s.unitRefs.join(', ').toUpperCase())}</td>
        <td>${s.questions.length} câu (${s.tracks.length} mã)</td>
        <td class="toc-page-num"><a class="toc-link" href="#set-${esc(s.id)}">${pageLabel}</a></td>
      </tr>`
    },
  ).join('')

  const setsHtml = WORKBOOK_SETS.map((s, idx) => renderSetHtml(s, idx)).join('')

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Nihon-App Workbook ${stats.totalQuestions}+</title>
<style>
  @page {
    size: A4;
    margin: 14mm 14mm 17mm 14mm;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: 'Segoe UI', 'Yu Gothic UI', 'Meiryo', sans-serif;
    color: #0f172a;
    font-size: 10pt;
    line-height: 1.5;
  }
  .jp {
    font-family: 'Segoe UI', 'Yu Gothic UI', 'Meiryo', 'Hiragino Sans', sans-serif;
    font-size: 10.5pt;
  }
  ruby { ruby-position: over; }
  rt { font-size: 6.5pt; color: #475569; font-weight: 600; }
  .u-mark { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1.5px; font-weight: 700; }
  .bold { font-weight: 700; }
  .muted-italic { color: #64748b; font-style: italic; }

  /* Cover Page */
  .cover {
    min-height: 255mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border: 2px solid #4f46e5;
    border-radius: 12px;
    padding: 18mm 14mm;
    background: linear-gradient(160deg, #f8fafc 0%, #eef2ff 100%);
  }
  .cover-tag {
    display: inline-block;
    background: #4f46e5;
    color: #fff;
    font-weight: 800;
    font-size: 9pt;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    padding: 5px 12px;
    border-radius: 999px;
  }
  .cover h1 {
    font-size: 26pt;
    line-height: 1.18;
    margin: 14px 0 8px;
    color: #1e1b4b;
  }
  .cover-lead {
    font-size: 11.5pt;
    color: #334155;
    margin: 0 0 18px;
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
    margin: 14px 0;
  }
  .stat-box {
    background: #fff;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 10px;
    text-align: center;
  }
  .stat-box .num { font-size: 16pt; font-weight: 900; color: #4f46e5; display: block; }
  .stat-box .lbl { font-size: 8.5pt; color: #475569; font-weight: 600; }
  .guide-box {
    background: #fff;
    border: 1px solid #c7d2fe;
    border-left: 5px solid #4f46e5;
    border-radius: 8px;
    padding: 12px 14px;
    margin-top: 12px;
  }
  .guide-box .guide-title { margin: 0 0 6px; font-size: 10.5pt; font-weight: 700; color: #312e81; }
  .guide-box ul { margin: 0; padding-left: 18px; font-size: 9.5pt; color: #334155; }
  .guide-box li { margin-bottom: 4px; }

  /* TOC Page */
  .toc-page { page-break-before: always; }
  .toc-page h2 { font-size: 15pt; color: #1e1b4b; border-bottom: 2px solid #4f46e5; padding-bottom: 6px; }
  .toc-note { font-size: 8.5pt; color: #475569; margin: 4px 0 8px; }
  .toc-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 9pt; }
  .toc-table th, .toc-table td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
  .toc-link { color: inherit; text-decoration: none; }
  .toc-link:hover { color: #4338ca; text-decoration: underline; }
  .toc-page-num { text-align: right !important; font-weight: 700; color: #4338ca; white-space: nowrap; }
  .toc-table th { background: #f1f5f9; font-weight: 700; }
  .toc-badge, .level-pill {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 999px;
    font-size: 8pt;
    font-weight: 800;
  }
  .pill-n5 { background: #dcfce7; color: #166534; }
  .pill-n4 { background: #e0e7ff; color: #3730a3; }

  /* Set Sections */
  .set-page { page-break-before: always; }
  .set-header {
    border-bottom: 2px solid #0f172a;
    padding-bottom: 8px;
    margin-bottom: 12px;
  }
  .set-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px; }
  .unit-refs { font-size: 8.5pt; color: #475569; font-weight: 600; }
  .set-header h2 { margin: 4px 0 2px; font-size: 14pt; color: #0f172a; }
  .set-sub { margin: 0; font-size: 9pt; color: #475569; }

  .part-block { margin-bottom: 14px; }
  .part-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f1f5f9;
    border-left: 4px solid #4f46e5;
    padding: 5px 10px;
    margin: 10px 0 8px;
    break-after: avoid;
  }
  .part-header h3 { margin: 0; font-size: 10pt; font-weight: 800; color: #1e293b; }
  .part-intro { font-size: 8.8pt; color: #475569; margin: 4px 0 8px; font-style: italic; }

  .audio-badge, .track-callout {
    background: #eef2ff;
    border: 1px dashed #6366f1;
    color: #312e81;
    font-size: 8.5pt;
    padding: 4px 9px;
    border-radius: 6px;
    margin: 6px 0;
    break-after: avoid;
  }
  .dialogue-box {
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    padding: 8px 10px;
    background: #fafafa;
    margin-bottom: 8px;
  }
  .cloze-line { margin-bottom: 5px; }
  .cloze-line .speaker { font-weight: 700; color: #4f46e5; margin-right: 4px; font-size: 9pt; }
  .blank-pill {
    display: inline-block;
    border-bottom: 1.5px solid #0f172a;
    padding: 0 4px;
    font-weight: 700;
    color: #4f46e5;
  }
  .cloze-slots-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px 14px;
    margin-bottom: 8px;
  }
  .cloze-answer-slot { display: flex; align-items: flex-end; gap: 6px; }
  .inline-line { flex: 1; margin-top: 0 !important; }

  .passage-box {
    border: 1px solid #94a3b8;
    border-radius: 6px;
    background: #f8fafc;
    padding: 8px 10px;
    margin: 8px 0;
    break-inside: avoid;
  }
  .passage-title { margin: 0 0 4px; font-size: 8.5pt; font-weight: 800; color: #4338ca; text-transform: uppercase; }
  .passage-body { margin: 0; line-height: 1.65; }
  .passage-body + .passage-body { margin-top: 5px; }
  .info-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 8.8pt; }
  .info-table th, .info-table td { border: 1px solid #cbd5e1; padding: 4px 8px; text-align: left; }
  .info-table th { background: #e2e8f0; width: 34%; }

  .q-card { padding: 6px 0; border-bottom: 1px dotted #e2e8f0; }
  .no-break { break-inside: avoid; }
  .q-row { display: flex; align-items: baseline; gap: 6px; }
  .q-num { font-weight: 800; color: #1e293b; white-space: nowrap; font-size: 9.5pt; }
  .sub-prompt { margin: 2px 0 4px 18px; font-size: 8.8pt; color: #475569; }
  .situation-box {
    background: #fffbeb;
    border: 1px solid #fcd34d;
    border-radius: 5px;
    padding: 3px 8px;
    font-size: 8.8pt;
    font-weight: 600;
    margin-bottom: 4px;
    color: #92400e;
  }

  .write-line {
    border-bottom: 1px dashed #94a3b8;
    height: 8mm;
    margin-left: 16px;
  }

  .options-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 4px 12px;
    margin: 5px 0 2px 16px;
  }
  .opt-item { display: flex; align-items: baseline; gap: 6px; font-size: 9.5pt; }
  .bubble-row { display: flex; gap: 18px; margin: 6px 0 2px 16px; }
  .bubble-opt { display: inline-flex; align-items: center; gap: 6px; font-size: 9pt; color: #475569; }
  .circle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border: 1px solid #475569;
    border-radius: 50%;
    font-size: 8pt;
    font-weight: 700;
    flex-shrink: 0;
  }
</style>
</head>
<body>
  <section class="cover">
    <div>
      <span class="cover-tag">Nihon-App · Phiên bản In Ấn Thực Chiến</span>
      <h1>TUYỂN TẬP BÀI TẬP LỚN<br/>${stats.totalQuestions} CÂU NGHE – VIẾT – JLPT</h1>
      <p class="cover-lead">
        Bộ tài liệu tổng hợp bao phủ trọn vẹn <strong>N5 (Bài 1–15)</strong> và <strong>N4 Đời sống Nhật Bản (Chủ đề 1–9)</strong>, kết hợp nghe chép chính tả, viết câu, đọc hiểu thông báo – email thực tế và đầy đủ 16 Mondai chuẩn kỳ thi JLPT thật.
      </p>
      <div class="stats-grid">
        <div class="stat-box"><span class="num">${stats.setCount}</span><span class="lbl">Bộ đề chuyên đề</span></div>
        <div class="stat-box"><span class="num">${stats.totalQuestions}</span><span class="lbl">Câu hỏi chuẩn hóa</span></div>
        <div class="stat-box"><span class="num">${stats.totalTracks}</span><span class="lbl">Mã bài nghe trên Web</span></div>
        <div class="stat-box"><span class="num">16</span><span class="lbl">Đủ mọi Mondai JLPT</span></div>
      </div>

      <div class="guide-box">
        <div class="guide-title">🎧 Cách sử dụng Tài liệu PDF kết hợp Web Nihon-App</div>
        <ul>
          <li><strong>Bước 1 · Làm trực tiếp bằng bút trên giấy:</strong> Tài liệu này cố ý <strong>không in đáp án</strong> để bạn tập trung viết tay và nghe trung thực như phòng thi thật.</li>
          <li><strong>Bước 2 · Bấm nghe theo Mã bài:</strong> Gặp khung <code>🔊 WB-xxx-Lxx</code>, mở web Nihon-App → mục <strong>Kiểm tra → Kho Bài Tập ${stats.totalQuestions} Câu</strong> → bấm đúng mã bài để nghe giọng Nam/Nữ tự nhiên (chỉnh được tốc độ 0.75x–1.15x và lặp Loop).</li>
          <li><strong>Bước 3 · Đối chiếu Đáp án, Giải thích & Script:</strong> Chuyển sang tab <strong>Đối chiếu Đáp án & Script</strong> đúng Bộ đề đang làm để kiểm tra lại từng câu (kèm bản dịch Tiếng Việt & giải thích lỗi hay sai).</li>
        </ul>
      </div>

      <div class="guide-box">
        <div class="guide-title">🧭 Lộ trình khuyến nghị cho người chuẩn bị sang Nhật</div>
        <ul>
          <li><strong>Chặng 1 (3–4 ngày đầu):</strong> Làm nhanh <strong>Bộ đề 1–3 (WB-01..03)</strong> để rà và vá ngay các lỗ hổng nền tảng N5 Bài 1–15.</li>
          <li><strong>Chặng 2 (Ưu tiên sống còn):</strong> Làm tuần tự <strong>Bộ đề 4–9 (WB-CD01 đến WB-CD06)</strong>: Trường học, Konbini, Tàu điện, Nhà trọ/Shiyakusho, Bệnh viện, Làm thêm.</li>
          <li><strong>Chặng 3 (Hoàn thiện N4):</strong> Làm tiếp <strong>Bộ đề 10–12 (WB-CD07 đến WB-CD09)</strong> để hoàn chỉnh giao tiếp cảm xúc, du lịch, kế hoạch & kính ngữ cho–nhận.</li>
        </ul>
      </div>
    </div>
    <p style="font-size:8.5pt;color:#64748b;margin:0;">Nihon-App Curriculum Workbook · Generated from verified unit source data</p>
  </section>

  <section class="toc-page" id="toc-page">
    <h2>Mục lục 12 Bộ đề (${stats.totalQuestions} câu)</h2>
    <p class="toc-note">Mẹo: Nhấn trực tiếp vào tên Bộ đề hoặc số trang bên dưới để nhảy tới trang tương ứng (hoặc mở thanh Bookmark bên trái trình đọc PDF).</p>
    <table class="toc-table">
      <thead>
        <tr>
          <th style="width:12%">Mã đề</th>
          <th style="width:8%">Cấp</th>
          <th style="width:40%">Tên Bộ đề & Trọng tâm</th>
          <th style="width:14%">Bài học</th>
          <th style="width:16%">Quy mô</th>
          <th style="width:10%;text-align:right">Trang</th>
        </tr>
      </thead>
      <tbody>${tocRows}</tbody>
    </table>
  </section>

  ${setsHtml}
</body>
</html>`
}

async function renderPdfViaCdp(browser: string, htmlPath: string): Promise<Buffer> {
  const userDir = mkdtempSync(path.join(os.tmpdir(), 'nihon-cdp-'))
  const proc = spawn(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--remote-debugging-port=0',
      `--user-data-dir=${userDir}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'pipe', 'pipe'] },
  )

  try {
    const wsUrl: string = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Hết thời gian kết nối Chrome CDP.')), 12000)
      proc.stderr.on('data', (d: Buffer) => {
        const m = d.toString().match(/ws:\/\/[^\s]+/)
        if (m) {
          clearTimeout(timer)
          resolve(m[0])
        }
      })
    })

    const base = wsUrl.replace('ws://', 'http://').replace(/\/devtools\/.*/, '')
    const targets = (await (await fetch(`${base}/json/list`)).json()) as Array<{ webSocketDebuggerUrl: string }>
    const ws = new WebSocket(targets[0]!.webSocketDebuggerUrl)
    await new Promise((r) => ws.addEventListener('open', r, { once: true }))

    let id = 0
    const call = (method: string, params: Record<string, unknown> = {}) =>
      new Promise<Record<string, any>>((resolve, reject) => {
        const cid = ++id
        const handler = (e: MessageEvent) => {
          const msg = JSON.parse(String(e.data))
          if (msg.id === cid) {
            ws.removeEventListener('message', handler)
            if (msg.error) reject(new Error(msg.error.message))
            else resolve(msg.result)
          }
        }
        ws.addEventListener('message', handler)
        ws.send(JSON.stringify({ id: cid, method, params }))
      })

    await call('Page.enable')
    const loadDone = new Promise<void>((resolve) => {
      const handler = (e: MessageEvent) => {
        const msg = JSON.parse(String(e.data))
        if (msg.method === 'Page.loadEventFired') {
          ws.removeEventListener('message', handler)
          resolve()
        }
      }
      ws.addEventListener('message', handler)
    })
    await call('Page.navigate', { url: pathToFileURL(htmlPath).href })
    await loadDone

    const footerHtml = `<div style="width:100%;font-size:8px;color:#64748b;font-family:'Segoe UI',sans-serif;padding:0 14mm;display:flex;justify-content:space-between;align-items:center;"><span>Nihon-App · Tuyển tập ${getWorkbookStats().totalQuestions} câu Nghe – Viết – JLPT</span><span>Trang <span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`

    const pdfResult = await call('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      generateDocumentOutline: true,
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate: footerHtml,
    })

    ws.close()
    return Buffer.from(pdfResult.data as string, 'base64')
  } finally {
    proc.kill()
    try {
      rmSync(userDir, { recursive: true, force: true })
    } catch {
      // Ignore temporary Windows profile lock cleanup
    }
  }
}

async function resolveSetPageMap(pdfBuf: Buffer): Promise<{ pageMap: Record<string, number>; numPages: number }> {
  const pdfjsLib = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const doc = await pdfjsLib.getDocument({ data: new Uint8Array(pdfBuf) }).promise
  const pageMap: Record<string, number> = {}

  for (const s of WORKBOOK_SETS) {
    const dest = await doc.getDestination(`set-${s.id}`)
    if (Array.isArray(dest) && dest[0]) {
      const pageIdx = await doc.getPageIndex(dest[0] as Parameters<typeof doc.getPageIndex>[0])
      pageMap[s.id] = pageIdx + 1
    }
  }
  return { pageMap, numPages: doc.numPages }
}

async function main() {
  const browser = findHeadlessBrowser()
  mkdirSync(OUT_DIR, { recursive: true })
  const tmpHtml = path.join(os.tmpdir(), `nihon-workbook-${Date.now()}.html`)

  try {
    // Pass 1: Render with placeholders so PDF destinations resolve exact page numbers
    writeFileSync(tmpHtml, buildHtmlDocument(), 'utf8')
    const pass1Buf = await renderPdfViaCdp(browser, tmpHtml)
    const { pageMap } = await resolveSetPageMap(pass1Buf)

    // Pass 2: Inject exact page numbers into TOC and export final PDF with Document Outline
    writeFileSync(tmpHtml, buildHtmlDocument(pageMap), 'utf8')
    const finalBuf = await renderPdfViaCdp(browser, tmpHtml)
    writeFileSync(OUT_PDF, finalBuf)
  } finally {
    rmSync(tmpHtml, { force: true })
  }

  const sizeKb = Math.round(statSync(OUT_PDF).size / 1024)
  const stats = getWorkbookStats()
  console.log(`workbook pdf built: ${OUT_PDF} (${sizeKb} KB, ${stats.setCount} sets, ${stats.totalQuestions} questions, ${stats.totalTracks} audio tracks)`)
}

void main()

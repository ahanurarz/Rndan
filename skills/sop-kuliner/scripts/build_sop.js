#!/usr/bin/env node
// Membuat SOP visual (.docx) dari spesifikasi JSON. Hasilnya rapi di Word dan
// tetap rapi setelah di-upload ke Google Docs (tabel datar, tanpa text box).
//
// Pakai:  node build_sop.js spec.json output.docx
// Path foto/logo di spec dibaca relatif terhadap folder spec.json.
// Format spec: lihat references/format-dan-desain.md (bagian "Spec JSON").

const fs = require("fs"), path = require("path");
let docx;
try { docx = require("docx"); } catch (e) { console.error("Paket 'docx' belum ada. Jalankan: npm install docx"); process.exit(1); }
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType,
  BorderStyle, ImageRun, TableLayoutType, PageOrientation, VerticalAlign } = docx;

const [specPath, outPath] = process.argv.slice(2);
if (!specPath || !outPath) { console.error("Pakai: node build_sop.js spec.json output.docx"); process.exit(1); }
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const BASE = path.dirname(path.resolve(specPath));
const brand = spec.brand || {};
const FONT = brand.font || "Arial";
const BLUE = (brand.warna || "0A5A99").replace("#", "");
const PANEL = (brand.warna_panel || "E7F0F8").replace("#", "");
const RED = "B3261E", INK = "1E2F45";
const PW = 11906, PH = 16838, MX = 720, MY = 560;
const DXA_PER_PX = 15;

const t = (s, o = {}) => new TextRun({ text: String(s), font: FONT, ...o });
const p = (runs, o = {}) => new Paragraph({ children: runs, spacing: { after: 40 }, ...o });
const B = (sz = 12, c = BLUE) => ({ style: BorderStyle.SINGLE, size: sz, color: c });
const NONE = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const boxB = { top: B(), bottom: B(), left: B(), right: B() };
const noB = { top: NONE, bottom: NONE, left: NONE, right: NONE };
const gap = (a = 120) => new Paragraph({ children: [], spacing: { after: a } });

// ---------- gambar ----------
function dims(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50) return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const m = buf[i + 1], len = buf.readUInt16BE(i + 2);
    if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
    i += 2 + len;
  }
  throw new Error("Ukuran gambar tidak terbaca");
}
function loadImg(file) {
  const f = path.resolve(BASE, file);
  if (!fs.existsSync(f)) throw new Error("Foto tidak ditemukan: " + f);
  const data = fs.readFileSync(f);
  const ext = path.extname(f).toLowerCase();
  if (![".jpg", ".jpeg", ".png"].includes(ext)) throw new Error("Foto harus .jpg atau .png: " + f);
  return { data, type: ext === ".png" ? "png" : "jpg", ...dims(data) };
}
// lebar dalam px; tinggi mengikuti rasio asli, atau dipaksa ke rasio tertentu kalau tinggiMaks diberi
function imgRun(file, wPx, maxHPx) {
  const im = loadImg(file);
  let w = wPx, h = Math.round(wPx * im.h / im.w);
  if (maxHPx && h > maxHPx) { h = maxHPx; w = Math.round(maxHPx * im.w / im.h); }
  return new ImageRun({ type: im.type, data: im.data, transformation: { width: w, height: h } });
}
const imgP = (file, w, maxH, align = AlignmentType.CENTER) => new Paragraph({ alignment: align, spacing: { after: 50 }, children: [imgRun(file, w, maxH)] });

// ---------- blok umum ----------
function header(pg, CW) {
  const R = brand.logo ? 2600 : 0, L = CW - R;
  const kicker = (pg.kicker || "") + (pg.label ? "   |   " + pg.label : "");
  const left = new TableCell({ width: { size: L, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
    borders: { top: NONE, left: NONE, right: NONE, bottom: B(36) }, margins: { top: 0, bottom: 80, left: 0, right: 0 },
    children: [p([t(kicker, { bold: true, size: 19, color: BLUE })]), p([t(pg.judul || "", { bold: true, size: 40, color: BLUE })], { spacing: { after: 0 } })] });
  const cells = [left];
  if (brand.logo) cells.push(new TableCell({ width: { size: R, type: WidthType.DXA }, verticalAlign: VerticalAlign.CENTER,
    borders: { top: NONE, left: NONE, right: NONE, bottom: B(36) }, margins: { top: 0, bottom: 80, left: 0, right: 0 },
    children: [imgP(brand.logo, 105, 78, AlignmentType.RIGHT)] }));
  return new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: brand.logo ? [L, R] : [L], layout: TableLayoutType.FIXED, rows: [new TableRow({ children: cells })] });
}
function lineItem(l, size = 21) {
  if (Array.isArray(l)) return p([t(l[0] + ": ", { size, color: INK }), t(l[1], { size, bold: true, color: INK })], { spacing: { after: 50 } });
  return p([t(l, { size, color: INK })], { spacing: { after: 50 } });
}
function band(label, text, CW, fill) {
  const L = 2600, R = CW - L;
  return new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [L, R], layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: [
      new TableCell({ width: { size: L, type: WidthType.DXA }, borders: boxB, verticalAlign: VerticalAlign.CENTER, shading: { fill: fill || BLUE, type: ShadingType.CLEAR, color: "auto" },
        margins: { top: 80, bottom: 80, left: 140, right: 140 }, children: [p([t(label, { bold: true, size: 22, color: "FFFFFF" })], { spacing: { after: 0 } })] }),
      new TableCell({ width: { size: R, type: WidthType.DXA }, borders: boxB, verticalAlign: VerticalAlign.CENTER,
        margins: { top: 80, bottom: 80, left: 160, right: 160 }, children: [p([t(text, { size: 20, color: INK })], { spacing: { after: 0 } })] }),
    ] })] });
}
function footer(pg) {
  const s = pg.footer || brand.footer;
  return s ? p([t(s, { size: 15, color: BLUE })], { spacing: { before: 60, after: 0 } }) : null;
}

// ---------- layout "langkah": landscape, panel info kiri + grid foto langkah ----------
function layoutLangkah(pg) {
  const CW = PH - 2 * MX;
  const n = pg.kolom || 3, LEFT = pg.lebar_panel || 3700, COL = Math.floor((CW - LEFT) / n);
  const iw = Math.floor((COL - 200) / DXA_PER_PX);
  const ih = Math.round(iw * (pg.rasio_foto || 106 / 163));
  const panelKids = [];
  (pg.panel || []).forEach((sec, i) => {
    panelKids.push(p([t(sec.judul, { bold: true, size: 24, color: sec.merah ? RED : BLUE })], { spacing: { before: i ? 140 : 20, after: 60 } }));
    (sec.isi || []).forEach((l) => panelKids.push(lineItem(l)));
  });
  const steps = pg.langkah || [];
  const nRows = Math.max(1, Math.ceil(steps.length / n));
  const rows = [];
  for (let r = 0; r < nRows; r++) {
    const cells = steps.slice(r * n, r * n + n).map((s) => {
      const kids = [];
      if (s.foto) kids.push(imgP(s.foto, iw, ih));
      kids.push(p([t((s.no ? s.no + "  " : "") + (s.judul || ""), { bold: true, size: 22, color: s.merah ? RED : BLUE })], { spacing: { after: 30 } }));
      (Array.isArray(s.teks) ? s.teks : [s.teks || ""]).forEach((x) => kids.push(p([t(x, { size: 20, color: s.merah ? RED : INK })], { spacing: { after: 20 } })));
      return new TableCell({ width: { size: COL, type: WidthType.DXA }, borders: boxB, margins: { top: 70, bottom: 70, left: 90, right: 90 }, children: kids });
    });
    while (cells.length < n) cells.push(new TableCell({ width: { size: COL, type: WidthType.DXA }, borders: boxB, children: [p([])] }));
    if (r === 0) cells.unshift(new TableCell({ width: { size: LEFT, type: WidthType.DXA }, rowSpan: nRows, borders: boxB,
      shading: { fill: PANEL, type: ShadingType.CLEAR, color: "auto" }, margins: { top: 100, bottom: 100, left: 150, right: 150 }, children: panelKids.length ? panelKids : [p([])] }));
    rows.push(new TableRow({ cantSplit: true, children: cells }));
  }
  const out = [header(pg, CW), gap(140),
    new Table({ width: { size: LEFT + COL * n, type: WidthType.DXA }, columnWidths: [LEFT, ...Array(n).fill(COL)], layout: TableLayoutType.FIXED, rows }), gap(120)];
  (pg.gambar_tambahan || []).forEach((g) => {
    if (g.judul) out.push(p([t(g.judul, { bold: true, size: 22, color: BLUE })], { spacing: { after: 20 } }));
    out.push(imgP(g.file, g.lebar || 780));
  });
  if (pg.dilarang) out.push(band("DILARANG", pg.dilarang, CW, RED), gap(60));
  if (pg.catatan) out.push(band(pg.label_catatan || "STANDAR & CATATAN", pg.catatan, CW));
  return { orientation: "landscape", children: out };
}

// ---------- layout "kartu": portrait, daftar item (foto + cara + batas) ----------
function layoutKartu(pg) {
  const CW = PW - 2 * MX;
  const out = [header(pg, CW), gap(120)];
  if (pg.subjudul) out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [CW], layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: [new TableCell({ width: { size: CW, type: WidthType.DXA }, borders: noB, shading: { fill: PANEL, type: ShadingType.CLEAR, color: "auto" },
      margins: { top: 80, bottom: 80, left: 150, right: 150 }, children: [p([t(pg.subjudul, { bold: true, size: 24, color: BLUE })], { spacing: { after: 0 } })] })] })] }), gap(80));
  const L = 3300, R = CW - L, iw = Math.floor((L - 160) / DXA_PER_PX), ih = Math.round(iw * (pg.rasio_foto || 0.62));
  const rows = (pg.item || []).map((it) => {
    const kids = [p([t((it.no ? it.no + "  " : "") + it.nama, { bold: true, size: 26, color: INK })], { spacing: { after: 20 } })];
    if (it.sub) kids.push(p([t(it.sub, { size: 17, color: "5B6B7F" })], { spacing: { after: 40 } }));
    (Array.isArray(it.teks) ? it.teks : [it.teks || ""]).forEach((x) => kids.push(lineItem(x, 21)));
    if (it.batas) kids.push(p([t((it.label_batas || "BATAS") + ": ", { bold: true, size: 20, color: RED }), t(it.batas, { bold: true, size: 20, color: RED })], { spacing: { before: 40, after: 0 } }));
    const bottom = { style: BorderStyle.SINGLE, size: 6, color: "C9D6E3" };
    return new TableRow({ cantSplit: true, children: [
      new TableCell({ width: { size: L, type: WidthType.DXA }, borders: { ...noB, bottom }, verticalAlign: VerticalAlign.CENTER, margins: { top: 100, bottom: 100, left: 0, right: 160 },
        children: it.foto ? [imgP(it.foto, iw, ih)] : [p([])] }),
      new TableCell({ width: { size: R, type: WidthType.DXA }, borders: { ...noB, bottom }, verticalAlign: VerticalAlign.CENTER, margins: { top: 100, bottom: 100, left: 80, right: 0 }, children: kids }),
    ] });
  });
  if (rows.length) out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [L, R], layout: TableLayoutType.FIXED, rows }), gap(120));
  if (pg.wajib) out.push(band("WAJIB", pg.wajib, CW));
  if (pg.catatan) out.push(gap(60), band(pg.label_catatan || "CATATAN", pg.catatan, CW));
  return { orientation: "portrait", children: out };
}

// ---------- layout "checklist": portrait, tabel centang harian (opening/closing/cleaning) ----------
function layoutChecklist(pg) {
  const CW = PW - 2 * MX;
  const cols = pg.kolom_centang || ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const NO = 600, CK = 620, TASK = CW - NO - CK * cols.length;
  const cell = (w, kids, fill, align) => new TableCell({ width: { size: w, type: WidthType.DXA }, borders: boxB, verticalAlign: VerticalAlign.CENTER,
    shading: fill ? { fill, type: ShadingType.CLEAR, color: "auto" } : undefined, margins: { top: 60, bottom: 60, left: 90, right: 90 }, children: kids });
  const head = new TableRow({ tableHeader: true, children: [cell(NO, [p([t("No", { bold: true, size: 19, color: "FFFFFF" })])], BLUE),
    cell(TASK, [p([t(pg.judul_kolom || "Tugas & standar", { bold: true, size: 19, color: "FFFFFF" })])], BLUE),
    ...cols.map((c) => cell(CK, [p([t(c, { bold: true, size: 17, color: "FFFFFF" })], { alignment: AlignmentType.CENTER })], BLUE))] });
  const out = [header(pg, CW), gap(120)];
  (pg.bagian || []).forEach((sec) => {
    const rows = [head];
    sec.tugas.forEach((tk, i) => {
      const kids = [p([t(tk.tugas || tk, { bold: true, size: 20, color: INK })], { spacing: { after: 10 } })];
      if (tk.standar) kids.push(p([t(tk.standar, { size: 18, color: "5B6B7F" })], { spacing: { after: 0 } }));
      rows.push(new TableRow({ cantSplit: true, children: [cell(NO, [p([t(String(i + 1).padStart(2, "0"), { size: 19, color: BLUE, bold: true })])]), cell(TASK, kids), ...cols.map(() => cell(CK, [p([t("☐", { size: 22, color: INK })], { alignment: AlignmentType.CENTER })]))] }));
    });
    out.push(p([t(sec.judul, { bold: true, size: 24, color: BLUE })], { spacing: { before: 60, after: 60 } }));
    out.push(new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: [NO, TASK, ...Array(cols.length).fill(CK)], layout: TableLayoutType.FIXED, rows }), gap(100));
  });
  out.push(p([t(pg.tanda_tangan || "Dicek oleh (nama & paraf): ____________________     Leader/SPV: ____________________", { size: 19, color: INK })], { spacing: { before: 80 } }));
  if (pg.catatan) out.push(gap(60), band(pg.label_catatan || "CATATAN", pg.catatan, CW));
  return { orientation: "portrait", children: out };
}

const LAYOUTS = { langkah: layoutLangkah, kartu: layoutKartu, checklist: layoutChecklist };
const sections = (spec.halaman || []).map((pg, i) => {
  const fn = LAYOUTS[pg.layout || "langkah"];
  if (!fn) throw new Error(`Halaman ${i + 1}: layout '${pg.layout}' tidak dikenal (pilih: ${Object.keys(LAYOUTS).join(", ")})`);
  const { orientation, children } = fn(pg);
  const f = footer(pg); if (f) children.push(f);
  const land = orientation === "landscape";
  return { properties: { page: { size: land ? { width: PW, height: PH, orientation: PageOrientation.LANDSCAPE } : { width: PW, height: PH },
    margin: { top: MY, bottom: MY, left: MX, right: MX } } }, children };
});
if (!sections.length) { console.error("Spec tidak punya 'halaman'."); process.exit(1); }
const doc = new Document({ title: spec.judul_dokumen || "SOP", styles: { default: { document: { run: { font: FONT, size: 21 } } } }, sections });
Packer.toBuffer(doc).then((b) => { fs.writeFileSync(outPath, b); console.log(`OK: ${outPath} (${sections.length} halaman)`); });

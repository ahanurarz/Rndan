# Format, desain & cara membuat SOP

## Daftar isi
1. Aturan menulis (sedikit teks, banyak angka)
2. Tiga layout
3. Spec JSON untuk build_sop.js
4. Foto: sumber, pemilihan, perapian
5. Cek tampilan
6. Kirim: Google Docs / Word / PDF
7. Revisi SOP yang sudah ada

---

## 1. Aturan menulis

- **Judul halaman**: nama proses dalam huruf kapital, misalnya STOK WHOLE CHICKEN DI JAM RAMAI.
- **Kicker** (baris kecil di atas judul): `BRAND / JENIS SOP • TOPIK`, ditambah nomor halaman `01 / 05` kalau dokumennya lebih dari satu halaman.
- **Panel kiri** (layout langkah) berisi sampai 5 bagian. Pilih yang relevan:
  - KAPAN (pemicu)
  - BERAPA (batas stok/porsi)
  - BAHAN / RESEP (nama: **angka tebal**)
  - PERALATAN (satu baris)
  - DILARANG (merah)
- **Langkah**: 4–8 langkah, bernomor 01–08.
  - Judul 1–3 kata kapital, diawali kata kerja atau nama tahap: PREP, DUSTING, GORENG, CEK SUHU, TIRISKAN, HOLDING, PACK.
  - Teks maksimal 1 kalimat pendek (±12 kata) **dengan angka**: "150°C / 12 menit. Balik menit 3, 6, 9."
- **Titik cek**: tulis kriteria lolos dan tindakan kalau gagal dalam satu kalimat, misalnya "4 titik inti >75°C. Kurang? Goreng 1–2 menit, cek ulang."
- **DILARANG**: 1–3 kesalahan yang paling sering terjadi, ditambah akibatnya, misalnya "Goreng 10 menit lalu disimpan → dalam mentah, tepung lepas."
- **Standar & catatan** (pita bawah): maksimal 2–3 kalimat berisi batas waktu, label, FIFO/FEFO, dan waste.
- Bahasa crew sehari-hari dan konsisten. Satu benda satu nama (jangan "warmer" di satu tempat dan "showcase" di tempat lain). Satuan: g, ml, °C, menit.
- Kalau user bilang "terlalu banyak tulisan", pindahkan penjelasan ke foto atau angka besar, hapus kata sifat dan alasan panjang, dan sisakan angka serta tindakan.
- Untuk penjelasan "kenapa" (misalnya untuk atasan), buat pesan terpisah yang singkat. Jangan dimasukkan ke SOP.

## 2. Tiga layout

| Layout | Orientasi | Isi | Cocok untuk |
|---|---|---|---|
| `langkah` | A4 landscape | Header + logo, panel info kiri, grid foto langkah (3 kolom untuk 6 langkah, 4 kolom untuk 8), gambar tambahan opsional (timeline, diagram), pita DILARANG/CATATAN | Resep, masak, goreng, minuman, packing, holding |
| `kartu` | A4 portrait | Header, pita suhu/tempat, 3–5 item (foto kiri, nama, cara, BATAS merah), pita WAJIB | Penyimpanan per kategori bahan, standar display, standar porsi/plating |
| `checklist` | A4 portrait | Header, tabel tugas + standar + kolom centang per hari, tanda tangan | Opening, closing, cleaning schedule, cek suhu harian |

Satu dokumen boleh mencampur beberapa layout. Contohnya SOP Hampers: 4 halaman `langkah` lalu 1 halaman packing.

## 3. Spec JSON untuk build_sop.js

```bash
node scripts/build_sop.js spec.json Output.docx
```

Path foto dibaca relatif terhadap folder spec.json. Foto harus .jpg atau .png. Webp ubah dulu dengan siapkan_foto.py.

```json
{
  "judul_dokumen": "SOP Stok Whole Chicken",
  "brand": {"warna": "0A5A99", "warna_panel": "E7F0F8", "logo": "foto/logo.png",
            "footer": "Foto ilustrasi • R&D Blue Turtle • v1.0 08-12-2026", "font": "Arial"},
  "halaman": [
    {"layout": "langkah", "kicker": "BLUE TURTLE / SOP STORE • WHOLE CHICKEN", "label": "01 / 02",
     "judul": "STOK WHOLE CHICKEN DI JAM RAMAI", "kolom": 4, "lebar_panel": 3700, "rasio_foto": 0.65,
     "panel": [{"judul": "BAHAN / RESEP", "isi": [["Tepung adonan", "150 g"], "teks biasa"]},
               {"judul": "DILARANG", "merah": true, "isi": ["..."]}],
     "langkah": [{"no": "01", "judul": "PREP", "foto": "foto/01.jpg", "teks": "...", "merah": false}],
     "gambar_tambahan": [{"judul": "CONTOH", "file": "foto/timeline.png", "lebar": 760}],
     "dilarang": "(opsional, pita merah)", "catatan": "...", "label_catatan": "STANDAR & CATATAN"},
    {"layout": "kartu", "kicker": "...", "judul": "...", "subjudul": "CHILLER 0–4°C",
     "item": [{"nama": "Cabai merah", "sub": "Keriting", "foto": "foto/cabai.jpg", "teks": "...", "batas": "3 hari", "label_batas": "BATAS"}],
     "wajib": "...", "catatan": "..."},
    {"layout": "checklist", "kicker": "...", "judul": "CHECKLIST CLOSING", "kolom_centang": ["Sen","Sel","Rab","Kam","Jum","Sab","Min"],
     "bagian": [{"judul": "A. Dapur", "tugas": [{"tugas": "Saring minyak", "standar": "Cek warna & TPM"}, "Tugas tanpa standar"]}],
     "tanda_tangan": "Dicek oleh: ____  SPV: ____"}
  ]
}
```

- `teks` bisa berupa string atau array baris. Kotak langkah tanpa `foto` cocok untuk checklist singkat ("☐ 2 cup saus").
- Langkah yang sama boleh memakai foto yang sama (misalnya refresh = foto goreng).
- Kapasitas 1 halaman landscape: 8 langkah (4 kolom) dengan panel 5 bagian dan 1 gambar tambahan, atau 6 langkah (3 kolom) dengan foto lebih besar. Kalau lebih dari itu, pecah jadi 2 halaman.
- Untuk timeline/diagram sederhana (bar batas waktu holding, urutan lapisan wadah), buat HTML lalu screenshot dengan Playwright di deviceScaleFactor 2, simpan sebagai PNG, dan masukkan ke `gambar_tambahan`.

## 4. Foto

**Urutan sumber:**
1. **Foto asli dari user/outlet.** Paling dipercaya crew. Kalau user mengirim foto, pakai itu.
2. **Foto asli berlisensi bebas (Wikimedia Commons):**
   ```bash
   python3 scripts/cari_foto_wikimedia.py slots.json hasil/
   ```
   Script ini membuat lembar kontak bernomor per slot. **Lihat lembar kontaknya**, pilih yang paling mirip dengan kondisi outlet, lalu ambil:
   ```bash
   python3 scripts/cari_foto_wikimedia.py --ambil hasil/res.json slot:nomor
   ```
   Catat lisensi dan sumbernya (bisa di footer atau lampiran).
3. **Ilustrasi AI**, hanya kalau dua sumber di atas tidak ada. Harus realistis, tidak "terlihat AI" (tangan aneh, teks palsu, kemasan tidak masuk akal), dan diberi tanda "foto ilustrasi".

**Aturan pemilihan:**
- Foto harus menunjukkan **tindakan di langkah itu** dengan benda yang mirip aslinya: timbangan digital, botol 1 L yang dipakai, creamer bubuk (bukan cair), wadah stainless, dan sebagainya. Kalau tidak ada foto yang cocok, lebih baik ambil foto sendiri di outlet.
- Konsisten dalam satu proses: ayam yang sama, latar dan warna yang sama, sudut yang mirip.
- Jangan pakai foto kecil yang diperbesar (blur), dan jangan foto yang gepeng atau terpotong aneh.
- Hindari watermark, merek kompetitor, dan wajah orang yang jelas.

**Merapikan:**
```bash
python3 scripts/siapkan_foto.py folder_mentah/ folder_siap/ --rasio 163:106 --lebar 1200
```
- Semua foto di satu grid harus punya rasio yang sama.
- Gunakan `--fokus x,y` kalau objeknya tidak di tengah.
- Script memberi peringatan untuk foto sumber yang terlalu kecil.
- Untuk foto yang terpaksa kecil, upscale (misalnya Real-ESRGAN) hanya kalau hasilnya tetap natural.

## 5. Cek tampilan

```bash
python3 <skill-docx>/scripts/office/soffice.py --headless --convert-to pdf SOP.docx
pdftoppm -jpeg -r 70 SOP.pdf hal
```

Kalau script soffice dari skill docx tidak tersedia, jalankan `soffice --headless --convert-to pdf`. Lalu **lihat setiap gambar halaman**:
- Jumlah halaman sesuai rencana (tiap proses 1 halaman, tidak ada baris yang meluber ke halaman berikutnya).
- Teks tidak terpotong, foto proporsional, logo tidak menimpa judul.
- Angka sama dengan resep/BOM, nomor langkah urut, ejaan konsisten.

Kalau ada halaman yang meluber: kurangi teks, kecilkan `kolom` atau ganti dari 3 ke 4 kolom, pendekkan catatan, atau pecah jadi 2 halaman. Jangan mengecilkan font di bawah ±9 pt.

## 6. Kirim

- **Google Docs** (default): upload .docx dengan Drive `create_file` (`contentMimeType` docx, biarkan dikonversi ke Google Docs). Setelah upload:
  - Ekspor ke PDF dan cek lagi, karena konversi Google kadang menggeser satu baris ke halaman berikutnya. Perbaiki langsung di Google Doc atau buat ulang.
  - **Jangan pernah share sebagai "anyone with link"**, kecuali user memintanya secara eksplisit.
- **Word**: kirim .docx. **Cetak**: kirim PDF. Kirim keduanya kalau user mau mengedit dan mencetak.

## 7. Revisi SOP yang sudah ada

- Baca dulu dokumen lama sampai lengkap. Pertahankan gaya, urutan, dan judul yang sudah dikenal crew, kecuali user minta dirombak.
- Perubahan teks atau angka: edit di dokumen yang sama, cari teksnya lalu ganti. Link tetap sama. Cek semua halaman yang memuat angka itu (misalnya takaran di panel dan di teks langkah).
- Perubahan foto atau layout: buat ulang dengan build_sop.js lalu jadikan dokumen baru. Beri tahu bahwa link-nya berubah, dan tanyakan apakah versi lama boleh dibuang.
- Kalau diminta "cek SOP ini perlu direvisi apa": beri daftar singkat berurut prioritas.
  1. Keamanan pangan.
  2. Angka yang tidak cocok dengan resep/BOM.
  3. Langkah yang ambigu.
  4. Teks yang bisa dipotong.
  5. Foto yang menyesatkan.

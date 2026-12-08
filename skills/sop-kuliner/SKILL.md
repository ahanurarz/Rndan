---
name: sop-kuliner
description: Membuat, merevisi, dan meringkas SOP (Standard Operating Procedure) visual untuk bisnis F&B mana pun, seperti restoran, kafe, coffee shop, QSR, bakery, central kitchen, katering, dan cloud kitchen. Hasilnya dokumen bergambar yang langsung dipahami crew, dalam format Google Docs, Word, atau PDF siap cetak. Pakai setiap kali user minta SOP atau dokumen sejenis, misalnya SOP resep dan produksi, goreng dan holding, stok di jam ramai, penyimpanan dan label, opening/closing, cleaning dan sanitasi, penerimaan barang, packing dan delivery, kasir dan service, menu promo atau hampers, checklist harian, poster dapur, atau instruksi kerja. Pakai juga untuk permintaan santai seperti "bikinin SOP goreng ayam", "SOP ini kebanyakan tulisan", "ganti fotonya", "jadikan 1 halaman", atau "SOP ini perlu direvisi apa". Untuk isi teknis resep dan food safety, padukan dengan skill rnd-kuliner kalau tersedia.
---

# SOP Kuliner

SOP yang bagus adalah SOP yang **dipakai** crew di jam sibuk, bukan yang paling lengkap. Targetnya: crew melihat sekali dan langsung paham urutannya, angkanya, dan apa yang tidak boleh dilakukan. Komentar umum terhadap SOP yang gagal: "masih terlalu banyak tulisan", "masih bingung", "gambarnya tidak mirip aslinya", dan "gambarnya terlihat AI banget atau blur".

**Belum ada format baku yang wajib diikuti.** Yang wajib adalah SOP-nya **jelas**: isi, bentuk, urutan, angka, dan fotonya. Pakai standar kejelasan di `references/standar-sop-jelas.md`. Layout di bawah hanya pilihan awal yang bisa diubah sesuai kebutuhan dan selera user. Kalau user punya contoh bentuk yang mereka suka, ikuti contoh itu.

## Alur kerja

1. **Pahami prosesnya dulu**, seperti tim R&D pada umumnya: lihat atau tanyakan cara kerja nyata di lapangan, bukan cara ideal (lihat `references/cara-industri-membuat-sop.md`). Tentukan juga dokumen yang dibutuhkan: SOP lengkap, kartu station, recipe card, checklist, atau gabungan. Kumpulkan:
   - siapa pemakainya (crew store, cook central kitchen, kasir, driver)
   - pemicunya (kapan SOP ini dipakai)
   - resep dan angka (gram, °C, menit, batas simpan)
   - alat yang dipakai
   - kesalahan yang paling sering terjadi
   - SOP lama, kalau ada

   Ambil dari file atau percakapan yang sudah ada. Tanyakan hanya angka yang benar-benar tidak ada. **Jangan mengarang angka kritis** (suhu, waktu, batas simpan, takaran). Kalau angkanya belum diketahui, pakai patokan aman dari `references/jenis-sop.md` dan tandai "usulan, cek R&D".
2. **Pilih jenis SOP dan bentuk yang paling jelas untuk prosesnya.** Lihat `references/jenis-sop.md` untuk isi khas tiap jenis. Ada 3 layout:
   - `langkah`: landscape, panel info kiri + 4–8 foto langkah. Untuk proses atau resep.
   - `kartu`: portrait, daftar item dengan foto, cara, dan BATAS. Untuk penyimpanan, display, atau standar porsi.
   - `checklist`: portrait, tabel centang harian. Untuk opening/closing/cleaning.

   Kalau tidak ada yang cocok (misalnya diagram alur keputusan, poster angka kunci, atau peta station), buat bentuk lain. Pilih apa yang paling cepat dipahami crew.
3. **Tulis isinya dengan aturan teks pendek** (`references/format-dan-desain.md`):
   - 1 halaman per proses
   - judul langkah 1–3 kata kapital
   - 1 kalimat per langkah, berisi angka
   - kotak DILARANG berisi 1–3 kesalahan paling sering
4. **Siapkan foto.** Urutan prioritas: foto asli dari user → foto asli berlisensi bebas (`scripts/cari_foto_wikimedia.py`) → ilustrasi AI yang realistis, diberi tanda "foto ilustrasi".
   - Satu proses = objek yang sama dari langkah ke langkah.
   - Latar foto seragam.
   - Seragamkan rasio dan ukuran dengan `scripts/siapkan_foto.py`.
   - Lihat dulu setiap foto sebelum dipakai. Fotonya harus benar-benar menunjukkan tindakan di langkah itu.
5. **Buat dokumennya** dengan menulis spec JSON lalu menjalankan:
   ```bash
   node scripts/build_sop.js spec.json SOP_Nama.docx
   ```
   Contoh spec ada di `assets/contoh_spec.json`. Logo Blue Turtle ada di `assets/logo_blueturtle.png`.
6. **Cek kejelasan dan tampilan sebelum dikirim.** Jalankan daftar uji di `references/standar-sop-jelas.md`.
   - Ubah ke PDF dan render tiap halaman jadi gambar (perintahnya ada di format-dan-desain.md), lalu **lihat gambarnya**.
   - Cek: tiap proses pas 1 halaman, tidak ada teks yang meluber atau terpotong, foto tidak gepeng atau blur, urutan langkah jelas, dan angka sama dengan resep atau BOM.
7. **Kirim dalam format yang diminta.**
   - **Google Docs**: upload .docx ke Drive dengan konversi ke Google Docs. Default kalau user tidak menyebut format.
   - **Word**: kirim .docx.
   - **Siap cetak**: kirim PDF.

   Sebutkan jumlah halaman dan apa yang ada di tiap halaman.

## Aturan penting

- **Revisi teks** pada Google Doc yang sudah ada: edit langsung di dokumen itu supaya link tetap sama. Baca dokumennya dulu dan cek hasilnya setelah diedit.
- **Mengganti atau menambah foto**:
  - Google Docs hanya bisa menyisipkan gambar dari link publik, dan **file user tidak boleh dijadikan publik**.
  - Jadi buat ulang .docx dengan foto baru lalu upload sebagai dokumen baru.
  - Beri tahu user bahwa link-nya berubah.
  - Pindahkan versi lama ke trash **hanya kalau user setuju**.
- **Angka di SOP harus sama** dengan resep, BOM, atau keputusan R&D yang terbaru. Kalau ada yang bertentangan (misalnya SOP menulis 4 sachet tapi isi hampers sudah tanpa sachet), sebutkan dan tanyakan mana yang benar.
- **Keamanan pangan tidak boleh dikompromikan demi kecepatan.** Contohnya goreng setengah matang lalu disimpan, atau thawing di suhu ruang. Tulis versi yang aman di SOP, dan masukkan alasan singkatnya ke kotak DILARANG.
- **Cantumkan versi dan tanggal di footer**, misalnya "v1.0 • 08-12-2026 • R&D". Tambahkan juga keterangan "foto ilustrasi" kalau fotonya bukan foto asli outlet.
- **Tanya user sebelum memasukkan isi SOP ke file lain** (BOM, POS), kecuali user memintanya.

## Referensi

| File | Baca saat |
|---|---|
| `references/standar-sop-jelas.md` | **Selalu**: apa yang membuat SOP jelas, struktur isi wajib, dan daftar uji sebelum dikirim |
| `references/cara-industri-membuat-sop.md` | Memahami cara tim R&D dan bisnis kuliner lain membuat SOP: hierarki dokumen (kebijakan, SOP, instruksi kerja, recipe card, form), siapa yang membuat, alur 8 tahap, struktur SOP formal (HACCP/ISO/halal), format yang lazim, dan gaya per jenis bisnis |
| `references/format-dan-desain.md` | Menulis isi, menyusun spec JSON, memilih dan merapikan foto, cek tampilan, upload ke Google Docs |
| `references/jenis-sop.md` | Menentukan isi untuk jenis SOP tertentu (produksi, holding, penyimpanan, opening/closing, cleaning, penerimaan, packing, kasir, minyak goreng, dll.) |
| `references/kontrol-dan-training.md` | Penomoran dan versi SOP, approval, sosialisasi dan training, audit, membuat turunan (poster, checklist, slide training), dan review SOP lama |
| `references/konteks-blueturtle.md` | User bekerja di grup Blue Turtle (BT, KPU, MHH, Rumpro): cara Blue Turtle membuat SOP, gaya yang pernah dipakai, dan SOP yang sudah ada |

## Jawaban akhir ke user

Pendek dan jelas. Sertakan link dokumen atau file, jumlah halaman beserta isinya, angka yang kamu usulkan atau ubah (tandai yang perlu dicek R&D), dan saran uji coba singkat. Contoh: "coba jalankan 1 kali di store sebelum dicetak".

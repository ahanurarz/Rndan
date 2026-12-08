# Konteks grup Blue Turtle (baca hanya kalau user bekerja di grup ini)

**Brand:**
- Blue Turtle Chicken & Coffee (BT)
- Kedai Panjang Umur (KPU)
- Mama's Hot Hands (MHH)
- Karu Kaffe
- Central kitchen **Rumpro**

## Gaya yang pernah dipakai (contoh, belum format baku)
- **Belum ada format SOP yang disetujui sebagai standar.** User ingin SOP yang jelas dari segi isi dan bentuk. Pakai gaya di bawah sebagai titik awal saja, dan tawarkan perbaikan kalau ada bentuk yang lebih jelas.
- Spec brand yang pernah dipakai:
  ```json
  {"warna": "0A5A99", "warna_panel": "E7F0F8", "logo": "<path>/assets/logo_blueturtle.png", "font": "Arial"}
  ```
  Logo ada di folder `assets/` skill ini. Salin ke folder spec atau tulis path lengkapnya.
- Garis dan bingkai biru, logo di kanan atas setiap halaman, judul kapital biru.
- Kicker:
  - `BLUE TURTLE / SOP STORE • <TOPIK>`
  - `BLUE TURTLE / <PROGRAM> • <TANGGAL>`
  - `RUMPRO / CENTRAL KITCHEN • SOP PENYIMPANAN`
- Footer: "Foto ilustrasi • R&D Blue Turtle" ditambah versi dan tanggal.
- User mau SOP yang **cukup dilihat gambarnya langsung paham**:
  - teks minimal
  - foto asli atau realistis yang konsisten, latar seragam
  - tidak blur, tidak "terlihat AI", ukuran foto seragam
- Format default: **Google Docs**. Kadang juga PDF A4 untuk dicetak hari itu.
- Akun Google yang tersambung bisa berbeda dengan akun Drive user. Kalau file user tidak ditemukan, minta user upload langsung di chat atau share ke akun yang tersambung.
- File Google **tidak boleh dijadikan publik**. Untuk mengganti foto, buat dokumen baru (link berubah). Hapus versi lama hanya kalau user setuju.

## SOP yang sudah pernah dibuat (bahan pembanding, boleh diperbaiki)
- **SOP Hampers Blue Turtle**: 5 halaman landscape.
  - 01 Whole Chicken
  - 02–04 Kopi 1 L (Blue Turtle, Pistachio, Butterscotch)
  - 05 Packing Hampers
- **SOP Stok Whole Chicken di Jam Ramai**: 1 halaman, 8 langkah, panel KAPAN/BERAPA/BAHAN/PERALATAN/DILARANG, timeline 90 menit.
- **SOP Penyimpanan Rumpro**: 6 halaman portrait layout kartu (per kategori bahan, BATAS merah, pita WAJIB, gambar lapisan tisu pangan).

## Angka yang sering muncul (cek lagi ke R&D/BOM kalau mungkin sudah berubah)
- **Whole chicken**:
  - 700–800 g, tepung adonan 150 g
  - goreng 150°C selama 12 menit, dibalik di menit 3, 6, dan 9
  - inti >75°C di 4 titik, tiriskan 5 menit
  - warmer ≥60°C, maksimal 90 menit sejak mulai goreng
  - maksimal 2 ekor di warmer, goreng lagi saat stok tersisa 1 ekor
  - refresh 1 kali dengan api kecil selama 1 menit
  - **Tidak boleh** digoreng 10 menit lalu disimpan.
- **Kopi 1 L hampers**:
  - biji kopi 90 g, espresso 150 g, creamer bubuk 150 g, UHT 700 ml
  - air panas: 100 g (original), 70 g (pistachio/butterscotch)
  - gula aren: 65/20/15 g; pistachio syrup 70 g; butterscotch syrup 80 g
  - chiller 0–4°C, maksimal 3 hari
- Untuk resep, BOM, dan SKU, pakai skill **bom-rnd-blueturtle**. Untuk isi teknis R&D, pakai skill **rnd-kuliner**.

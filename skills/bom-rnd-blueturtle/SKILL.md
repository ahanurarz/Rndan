---
name: bom-rnd-blueturtle
description: Cara membuat, menambah, dan mengubah BOM (Bill of Materials / resep + HPP) untuk tim R&D grup Blue Turtle — brand Blue Turtle (BT), Kedai Panjang Umur (KPU), dan Mama's Hot Hands (MHH) — di Google Sheet "BT - BOM Blue Turtle Existing". Pakai skill ini setiap kali user minta bikin BOM menu baru, bikin WIP/resep setengah jadi, menghitung HPP atau %COGS, menambah bahan baru ke Master Bahan, membuat atau mengecek SKU menu/modifier, mengubah yield (misalnya "1 kg jadi 10 pcs"), atau bertanya kenapa harga di BOM tidak ikut harga purchasing — walaupun user tidak menyebut kata "BOM" atau "skill" secara langsung, misalnya "tolong masukin menu katsu baru ke hitungan", "HPP sambal matah berapa ya", atau "ini resep KPU yang baru".
---

# BOM R&D Blue Turtle, KPU & Mama's Hot Hands

Skill ini menjelaskan cara kerja file BOM grup Blue Turtle dan urutan langkah yang benar supaya HPP selalu ikut harga purchasing terbaru, dan setiap menu cuma punya satu SKU.

Balas user dalam **bahasa Indonesia** yang santai dan jelas. User adalah tim R&D/dapur, bukan programmer. Jangan pakai istilah teknis seperti "array formula" atau "lookup" tanpa penjelasan singkat.

## File yang dipakai

| File | ID | Isinya |
|---|---|---|
| **BT - BOM Blue Turtle Existing** (file utama) | `16aVvhcAeTZpppozlawwtherp_-UuTGycKeABhwV-nxc` | Semua BOM, harga bahan, WIP, dan Master SKU |
| BT_Dashboard Item Sold/SKU | `1X2s8fWbOTO8qyJcopdtL75e3lr-eCg2_-P-9Mup-91c` | Penjualan per SKU. Tab Database SKU **ditarik otomatis** dari Master SKU Menu, jadi jangan diketik manual |
| PO Pooling (purchasing) | `1e8z-jz0MtV3LgCZ-ebgoNRAcbYaJsXhKsMW3EWwLU70` | Sumber harga beli. Hanya dibaca, jangan diubah |

Struktur kolom tiap tab dijelaskan di `references/struktur-file.md`. Baca file itu sebelum menulis ke sheet mana pun.

## Alur harga (kenapa urutannya penting)

```
PO Pooling → PO_Data → Master Bahan Ahan (kolom P = Unit Cost Aktif)
                               ↓                      ↑
                          BOM WIP (HPP/unit WIP di kolom K) ──┘ (bahan bertipe WIP)
                               ↓
          BOM Menu New / BOM Modifier / BOM Ahan (dicari berdasarkan NAMA bahan)
```

Semua BOM menu mencari harga berdasarkan **nama bahan yang persis sama** dengan kolom B di Master Bahan Ahan. Kalau nama bahan di BOM beda sedikit saja (spasi, huruf besar-kecil, singkatan), harganya kosong atau malah memakai harga lama. Karena itu, setiap bahan harus sudah ada di Master Bahan dulu, baru boleh dipakai di BOM.

## Langkah membuat BOM menu baru

1. **Kumpulkan resep dari user**: nama menu persis seperti di POS, brand (BT/KPU/MHH), daftar bahan, qty, dan satuan per porsi. Termasuk kemasan (box, cup, handgloves, saus sachet) dan minyak goreng yang terserap. Kalau ada yang kurang jelas, tanya dulu, jangan menebak qty.
2. **Cek resep itu final atau masih trial.** Resep yang masih trial jangan dimasukkan ke BOM sebelum user bilang sudah final. Kalau masih trial, buat lembar trial terpisah saja.
3. **Cek setiap bahan di Master Bahan Ahan (kolom A/B).**
   - Sudah ada: pakai **nama persis** dari kolom B.
   - Belum ada: tambahkan dulu (lihat "Menambah bahan baru").
   - Bahan setengah jadi (bumbu, saus, ayam marinasi, adonan): pastikan WIP-nya sudah ada di BOM WIP. Kalau belum, buat dulu (lihat "Membuat WIP").
4. **Cek atau buat SKU menu** di tab **Master SKU Menu** (lihat "Aturan SKU").
5. **Tulis BOM-nya di BOM Menu New**: satu baris per bahan, beri satu baris kosong antar menu. Yang diisi manual cuma kolom **B** (nama menu), **D** (nama bahan), dan **E** (qty). Kolom A, C, F, G, H terisi otomatis, jadi jangan diketik. Isi harga jual di J/L kalau user memberikannya.
6. **Kalau menu punya pilihan modifier** (pilihan nasi, saus, minuman paket), resep modifiernya ditulis di **BOM Modifier**, bukan di BOM menu.
7. **Cek hasilnya** (lihat bagian "Verifikasi").

## Menambah bahan baru ke Master Bahan Ahan

Tambahkan baris baru di bagian bawah tabel. Isi:
- **A** SKU bahan sesuai kode purchasing (misalnya BDR0061, SBH0013). Tanya ke user atau cari di PO_Data. Jangan mengarang kode baru.
- **B** nama bahan. Nama inilah yang nanti ditulis di BOM.
- **C** satuan resep (gr / mL / pcs / porsi / lembar).
- **D** tipe: `Beli`, `WIP`, atau `Statis`.
- **E** SKU harga di PO. Biasanya sama dengan A. Kolom F–L dan Q terisi otomatis dari PO.
- **M** satuan acuan di PO, dan **N** isi per satuan beli dalam satuan resep. Contoh: Jrg 18 L → 18000 mL, Ball 15 Kg → 15000 gr. N inilah yang mengubah harga beli menjadi harga per gram/mL.
- **O** harga manual per satuan resep. Isi **hanya kalau bahan itu belum pernah dibeli lewat PO**. Begitu ada PO, harga otomatis pindah ke harga PO.
- **P** salin rumus dari baris di atasnya, jangan diketik manual: `=IF(AND(ISNUMBER(Gn),N(Nn)>0),Gn/Nn,IF(ISNUMBER(On),On,""))`

Kalau **Status (Q)** berbunyi "UoM beli berubah - cek isi", artinya satuan beli di PO berubah. Isi kolom N harus dicek ulang dan disesuaikan.

## Membuat WIP (resep setengah jadi)

WIP ditulis di tab **BOM WIP** sebagai blok, di bawah bagian brand yang benar:
- `▶ BLUE TURTLE (BT)`
- `▶ MAMA'S HOT HANDS (MHH)`
- `▶ KEDAI PANJANG UMUR (KPU)`

Cara paling aman: **salin satu blok WIP yang sudah ada** (copy-paste beserta rumusnya), lalu ganti isinya.

- Baris pertama blok berisi **A** SKU WIP, **B** nama WIP, **I** yield per batch, **J** satuan yield, dan **N** sumber resep. **K** (HPP/unit) dan **L** (total biaya batch) adalah rumus. Rentang rumus K dan L harus mencakup semua baris bahan di blok itu. Misalnya kalau blok punya 6 bahan, ubah rentang `G89:G92` jadi rentang 6 baris.
- Setiap baris bahan: **C** SKU bahan, **D** nama bahan, **E** qty, **F** satuan. **G** pakai rumus standar (salin dari baris lain, jangan ketik harga):
  `=IFERROR(1/(1/IF(LEFT(Cn,3)="WIP",XLOOKUP(Cn,$A$5:$A,$K$5:$K),XLOOKUP(TRIM(Cn),'Master Bahan Ahan'!$A:$A,'Master Bahan Ahan'!$P:$P))),"")`
- Kolom **M** (sumber harga) dan **O** (catatan) diisi untuk menjelaskan asumsi. Misalnya: "Yield = total bahan, perlu timbang aktual".
- Pakai nomor **WIP berikutnya yang belum terpakai**. Cek dulu kolom A di BOM WIP **dan** di Master Bahan, karena beberapa nomor (WIP0083–0088) sudah dipakai di KPU.
- Setelah blok jadi, **daftarkan WIP itu di Master Bahan Ahan**: A = SKU WIP, B = nama, C = satuan yield, D = `WIP`, dan P = `=IFERROR(1/(1/XLOOKUP(TRIM(An),'BOM WIP'!$A:$A,'BOM WIP'!$K:$K)),"")`. Tanpa langkah ini, menu yang memakai WIP itu tidak dapat harga.

**Yield harus angka aktual dari dapur.** Yield sangat menentukan HPP. Contohnya katsu: 1 kg fillet jadi 10 pcs reguler atau 20 pcs kecil, selisih HPP-nya dua kali lipat. Kalau user belum tahu yield-nya, tulis asumsi di kolom O dan minta tim dapur menimbang aktual. Contoh yield yang sudah dikonfirmasi:
- **Ayam (WIP0001)**: 1 kg ayam = 7 pcs.
- **Chicken Katsu reguler (WIP0032)**: 1 kg fillet = 10 pcs (±100 gr).
- **Katsu Kecil (WIP0069)**: setengah dari WIP0032 (±50 gr, setara 20 pcs/kg). Dipakai di menu Chicken Bites Rice Set.
- **Ayam Utuh Marinated (WIP0048)**: 5 ekor + 1635 gr bumbu WIP0047.

## Aturan SKU (satu sumber)

Semua SKU, baik menu maupun modifier, ada di **satu tab: Master SKU Menu** di file BOM. Tab lain hanya mengambil dari sini: sku generated, mapping sku menu, mapping modifier, BOM Menu New kolom A, BOM Modifier kolom B, dan Database SKU di Dashboard.

Kolom Master SKU Menu: **A** SKU, **B** numbering, **C** nama persis seperti di POS/BOM, **D** nama utama (diisi kalau baris ini adalah nama lain/alias), **E** tipe (`Menu` / `Modifier`).

- **Selalu cek dulu sebelum membuat SKU baru.** Bandingkan nama yang mirip, termasuk versi promo, CMP, 17an, [11.11 Go], [BT]/[FS], Influencer, dan Flash Sale. Menu yang isinya sama tetapi namanya beda di POS **memakai SKU yang sama**: tambahkan baris alias dengan SKU lama dan isi kolom D. Menu baru hanya dibuat kalau isinya memang berbeda.
- **Menu baru:** SKU `#` + 4 digit, satu angka setelah nomor terbesar yang sudah ada (cek seluruh kolom A). E = `Menu`.
- **Modifier baru:** `MOD` + 4 digit berikutnya. E = `Modifier`.
- **WIP dan saus jual** memakai SKU WIP-nya (misalnya WIP0011 untuk Sambal Roa).
- Kalau ragu apakah dua menu itu sama, **tanya user**. Contoh yang perlu ditanyakan: apakah menu Karu sama resepnya dengan Blue Turtle, atau Spicy vs Aromatic Spicy. Jangan menebak diam-diam.
- Jangan mengetik SKU di tab Database SKU Dashboard atau di sku generated. Semuanya otomatis ikut Master.

## Harga manual (pengecualian)

Kalau harga satu bahan memang tidak bisa ikut PO, gunakan pengecualian sesuai tempatnya:
- **BOM Menu New**: isi harga di kolom Y dan tulis `manual` di kolom Z.
- **BOM Modifier**: isi kolom AA dan tulis `manual` di kolom AB.
- **BOM WIP**: ketik angkanya langsung di G, lalu jelaskan alasannya di O.

Contoh alasan yang wajar: satuan per lembar (daun salam Rp40/lembar, daun jeruk Rp80/lembar, sudah disetujui R&D), air, harga nasi matang per gram, atau bahan yang belum pernah dibeli. Selalu tulis alasannya di kolom catatan. Kalau tidak, harga manual akan disangka lupa diperbarui.

## Verifikasi (wajib sebelum lapor ke user)

Baca ulang sheet setelah menulis, lalu cek:
1. Tidak ada bahan dengan status "Belum ada harga" atau unit cost kosong di menu/WIP yang baru.
2. Kolom C (SKU bahan) di BOM Menu New terisi untuk semua baris. Kalau kosong, berarti nama bahannya tidak cocok dengan Master Bahan.
3. SKU menu muncul di kolom A dan bukan "⚠ Belum ada SKU".
4. HPP masuk akal. Bandingkan dengan menu sejenis dan hitung %COGS-nya. Target %COGS ada di BOM Ahan!B1 (32%).
5. Kalau mengubah WIP atau yield, cek beberapa menu yang memakai WIP itu dan sebutkan ke user berapa HPP-nya naik atau turun.

## Batasan

- **Jangan pernah membuat file jadi publik** ("anyone with link"). Kalau perlu membagikan, pakai file atau akses baru yang dibatasi.
- Jangan mengubah file PO Pooling milik purchasing.
- Sebelum mengubah banyak baris sekaligus (mengganti rumus satu kolom, menghapus baris), buat cadangan dulu. Caranya: duplikat tab lalu sembunyikan, beri nama "(backup <tanggal>)".
- Jangan memasukkan data pribadi user ke layanan luar.

## Format laporan ke user

Tutup pekerjaan dengan ringkasan singkat dalam bahasa Indonesia:
- Apa yang dibuat atau diubah, di tab mana, dengan link file.
- HPP dan %COGS hasilnya, termasuk dampak ke menu lain kalau ada.
- Daftar asumsi atau tebakan yang perlu dicek user, misalnya yield yang belum ditimbang, harga manual, atau alias SKU.
- Apa yang masih perlu diisi user.

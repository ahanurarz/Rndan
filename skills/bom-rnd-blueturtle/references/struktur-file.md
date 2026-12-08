# Struktur file "BT - BOM Blue Turtle Existing"

ID: `16aVvhcAeTZpppozlawwtherp_-UuTGycKeABhwV-nxc`

Kolom berlabel **(manual)** diisi orang. Kolom lainnya berisi rumus, jadi jangan diketik. Kalau perlu baris baru dengan rumus, salin baris yang sudah ada.

## Daftar isi
1. Master SKU Menu
2. Master Bahan Ahan
3. BOM WIP
4. BOM Menu New
5. BOM Modifier
6. BOM Ahan
7. Tab pendukung SKU
8. Dashboard

---

## 1. Master SKU Menu (sheetId 1274091490)
Satu-satunya sumber SKU untuk menu dan modifier.

| Kolom | Isi |
|---|---|
| A (manual) | SKU: `#0001` untuk menu, `MOD0001` untuk modifier, `WIP00xx` untuk saus/WIP jual |
| B (manual) | Numbering, biasanya sama dengan SKU |
| C (manual) | Nama persis seperti di POS/BOM. Pencarian SKU tidak membedakan huruf besar-kecil dan spasi di depan/belakang |
| D (manual) | Nama utama, diisi kalau baris ini alias (nama lain untuk SKU yang sama) |
| E (manual) | `Menu` atau `Modifier` |

- Baris menu ada di atas, baris modifier di bawah, mulai sekitar baris 677.
- Kalau ada nama yang sama di menu dan modifier (misalnya "Sambal Roa"), keduanya dibedakan lewat kolom E.
- Dashboard menarik A1:D1500 lewat IMPORTRANGE.

## 2. Master Bahan Ahan (sheetId 503)
Baris 1 berisi judul, baris 2 header, data mulai baris 3.

| Kolom | Isi |
|---|---|
| A (manual) | SKU bahan / WIP |
| B (manual) | Nama bahan. **Ini kunci pencarian semua BOM menu** |
| C (manual) | Satuan resep |
| D (manual) | Tipe: Beli / WIP / Statis |
| E (manual) | SKU harga PO |
| F–L | Otomatis dari PO_Data: item, harga PO terakhir, satuan beli, tanggal, supplier, harga sebelumnya, Δ% |
| M (manual) | Satuan acuan isi |
| N (manual) | Isi per satuan beli, dihitung dalam satuan resep |
| O (manual) | Harga manual per satuan resep (dipakai kalau belum ada PO) |
| P | **Unit Cost Aktif** (rumus) = G/N, atau O kalau G kosong. Untuk bahan WIP: diambil dari BOM WIP!K |
| Q | Status (OK / UoM beli berubah - cek isi / ...) |
| R | Jumlah menu yang memakai bahan ini |

Tab **LOG Harga Ahan** mencatat perubahan harga untuk SKU yang tercantum di kolom E.

## 3. BOM WIP (sheetId 1192469641)
Baris 1–2 berisi judul dan cara baca, baris 3 header. Bagian per brand diawali baris "▶ BLUE TURTLE (BT)", "▶ MAMA'S HOT HANDS (MHH)", dan "▶ KEDAI PANJANG UMUR (KPU)". Antar blok WIP ada satu baris kosong.

| Kolom | Isi |
|---|---|
| A, B (manual, baris pertama blok) | SKU WIP, nama WIP |
| C, D (manual) | SKU bahan, nama bahan |
| E, F (manual) | Qty, satuan |
| G | Harga per satuan. Rumus standar ada di SKILL.md. Kalau harga diketik manual, warnanya oranye |
| H | Subtotal = E×G |
| I, J (manual, baris pertama) | Yield per batch, satuan yield |
| K | HPP/unit = `=IFERROR(L/I/(COUNT(G..)=ROWS(G..))/(MIN(G..)>0))`. Hasilnya kosong kalau ada harga yang belum terisi |
| L | Total biaya batch = SUM(H blok) |
| M | Sumber harga (rumus) |
| N (manual) | Sumber resep |
| O (manual) | Catatan / asumsi |

## 4. BOM Menu New (sheetId 762076375)
Header di baris 1. Satu baris per bahan, dengan satu baris kosong antar menu.

| Kolom | Isi |
|---|---|
| A | SKU menu (otomatis dari sku generated, yang mengambil dari Master SKU Menu) |
| B (manual) | Nama menu |
| C | SKU bahan (otomatis dari nama di D) |
| D (manual) | Nama bahan, harus persis sama dengan Master Bahan!B |
| E (manual) | Qty |
| F | Satuan (otomatis) |
| G | Unit cost (otomatis dari Master Bahan!P, atau dari Y kalau Z = manual) |
| H | Total = E×G |
| I | Cost menu (HPP) |
| J / L / O (manual) | Harga jual dine in / online / naik harga |
| K / M / P | %COGS |
| N (manual) | Aktif / Tidak Aktif |
| Y (manual) | Unit cost lama / harga manual |
| Z (manual) | Isi `manual` supaya G memakai harga di Y |
| AA (manual) | Catatan harga |

## 5. BOM Modifier (sheetId 641815894)
Kolomnya mirip BOM Menu New:

| Kolom | Isi |
|---|---|
| A (manual) | Type (`Modifier`) |
| B | SKU MOD (otomatis) |
| C (manual) | Nama modifier |
| D | SKU bahan (otomatis) |
| E (manual) | Nama bahan |
| F (manual) | Qty |
| G | Satuan (otomatis) |
| H | Unit cost (otomatis) |
| I | Total |
| J | Cost menu |
| K–Q | Harga jual dan %COGS |
| AA (manual) | Harga manual |
| AB (manual) | Isi `manual` untuk memakai harga di AA |
| AC (manual) | Catatan harga |

## 6. BOM Ahan (sheetId 501)
Tampilan ringkas BOM per menu.
- B1 berisi target %COGS (32%).
- Kolom: Kategori, SKU Menu, Nama Menu, SKU Bahan, Bahan, Qty, UoM, Unit Cost, Total Cost, HPP Menu, Harga Jual Dine In, %COGS Dine In, Harga Jual Online, %COGS Online, Aktif, Cek vs Target, Status Harga Bahan, Tgl PO Terakhir.

## 7. Tab pendukung SKU (tersembunyi, isinya otomatis semua)
- **sku generated**: B = daftar unik menu dari BOM Menu New, C = SKU dari master. F = daftar unik modifier dari BOM Modifier, G = SKU MOD dari master. Kalau tertulis "⚠ Belum ada SKU", berarti nama itu harus ditambahkan di Master SKU Menu.
- **mapping sku menu**: B = nama di POS, C = SKU dari master.
- **mapping modifier**: B = nama modifier di POS, C = SKU MOD dari master. Kalau C kosong untuk pilihan seperti Dada, Take Away, atau Packaging, itu memang normal.

## 8. Dashboard "BT_Dashboard Item Sold/SKU"
- **Database SKU** A1 = `IMPORTRANGE(file BOM, "'Master SKU Menu'!A1:D1500")`. Jangan diketik.
- **Database** kolom Q–T dan **BT - Item Sold** mencari SKU berdasarkan nama di Database SKU.
- Cadangan isi lama ada di tab tersembunyi "Database SKU (backup lama 8 Des)".

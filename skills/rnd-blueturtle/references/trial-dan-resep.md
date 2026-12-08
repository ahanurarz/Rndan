# Trial, skala resep & uji rasa

## Daftar isi
1. Mengubah skala resep
2. Konversi bahan pengganti
3. Lembar trial
4. Uji rasa (organoleptik)
5. Uji yield & shrinkage
6. Proposal trial / project

---

## 1. Mengubah skala resep

**Langkah:**
1. Tentukan **basis**. Bisa per 1 kg bahan utama, per batch, atau per N pcs. Contoh: per 7 pcs = 1 kg ayam BT.
2. Hitung **faktor**: faktor = basis baru ÷ basis lama.
3. Kalikan setiap bahan dengan faktor itu, lalu **bulatkan ke angka yang bisa ditimbang**:
   - Di bawah 10 g: bulatkan ke 0,5 g.
   - 10–100 g: bulatkan ke 1 g.
   - Di atas 100 g: bulatkan ke 5 g.
   - Bumbu kuat (garam, cabai bubuk, MSG/petcin, cuka) jangan dibulatkan terlalu kasar. Cantumkan angka desimalnya.
4. **Jangan langsung dikali untuk:**
   - Cairan rendaman. Yang penting ayamnya terendam. Hitung per berat ayam, tapi cek wadahnya.
   - Minyak goreng. Itu kebutuhan alat. Yang dihitung adalah minyak yang terserap.
   - Waktu marinasi dan waktu masak. Waktu tidak ikut berubah karena skala.
   - Ragi, baking powder, dan pengemulsi pada skala besar. Uji dulu.
5. Tulis di bawah tabel: basis, faktor, dan aturan pembulatan yang dipakai.

**Contoh:** resep per 1 kg ayam (bumbu 20 g, bawang putih 5 g, chicken powder 5 g) diubah ke per 10 pcs (±1.300 g ayam). Faktornya 1,3, jadi hasilnya bumbu 26 g, bawang putih 6,5 g, chicken powder 6,5 g.

## 2. Konversi bahan pengganti (patokan, perlu diuji)

| Dari | Ke | Patokan |
|---|---|---|
| Susu UHT 100 mL | Susu bubuk full cream | ±13 g + 87 mL air |
| Bawang putih segar 8 g | Bawang putih bubuk | ±2,7 g |
| Buttermilk 1 L | Susu UHT + cuka/lemon | 1 L susu + ±7 g cuka 5% (diamkan 10 menit) |
| Daun salam / daun jeruk | gram | ±0,5 g/lembar (timbang aktual) |
| Beras 53 g | Nasi matang | ±140 g |

Kalau patokan ini dipakai di trial, catat di lembar trial bahwa angkanya masih patokan.

## 3. Lembar trial (isi wajib)

1. **Header** pita R&D, judul, dan baris identitas: tanggal, PIC/crew, lokasi, supplier/batch bahan, berat rata-rata per pcs, merek bahan kunci.
2. **Tujuan** satu kalimat. Contoh: "membandingkan … Rasa harus tetap sama dengan K".
3. **Tabel cara yang diuji**: kode (K, M1, M2, …), deskripsi singkat, waktu, dan hal yang perlu diperhatikan. Jumlah sampel per kode, misalnya 10 pcs.
4. **Tabel gramasi per sampel**. Satu kolom per kode, dengan `= K` untuk bahan yang sama. Di bawah tabel tulis dasar perhitungannya.
5. **Cara kerja** per kode. Langkah pendek, ada suhu dan waktu.
6. **Catatan proses** yang diisi tangan per kode: jam mulai/selesai, total waktu, suhu chiller/minyak, berat sebelum/sesudah.
7. **Form nilai** (bagian 4) dan kotak **kesimpulan dan keputusan**: lanjut, ulang, atau stop.

Usahakan muat 2 halaman. Kalau resep diubah skalanya, misalnya "jadikan untuk 7 pcs", ubah semua tabel gramasi dan teks dasar perhitungannya. Jangan cuma tabelnya.

## 4. Uji rasa (organoleptik)

- **Panelis** minimal 5 orang. Campur orang dapur dan non-dapur. Jangan cuma yang membuat resep.
- **Sampel diberi kode acak 3 digit**, misalnya 482 atau 157. Urutan penyajian diacak dan panelis tidak tahu mana K.
- **Skala hedonik 1–5**: 1 = sangat tidak suka, 2 = tidak suka, 3 = biasa, 4 = suka, 5 = sangat suka.
- **Atribut fried chicken**: tampilan/warna, kerenyahan kulit, juiciness, rasa bumbu sampai ke dalam, asin, aroma, dan berminyak (makin rendah makin baik).
  - Saus: kekentalan, rasa, pedas, after-taste.
  - Minuman: manis, body, aroma, balance.
- **Uji beda dengan K**: tanyakan juga "Apakah sampel ini berbeda dari standar? Ya/Tidak. Kalau ya, apa bedanya?" Untuk perubahan proses yang targetnya "rasa tetap sama", **pertanyaan ini lebih penting daripada skor suka**.
- **Rekap**: rata-rata per atribut per kode, dan berapa orang yang menjawab "berbeda".
  - Sampel dianggap **lolos** kalau rata-ratanya tidak lebih rendah dari K lebih dari 0,5 di atribut kunci, dan mayoritas panelis tidak bisa membedakannya dari K.
- Untuk produk goreng, **uji 2 kali**: langsung setelah digoreng, dan setelah 30–60 menit (simulasi warmer atau delivery).

## 5. Uji yield & shrinkage

- Timbang di setiap tahap: mentah → setelah marinasi (pick-up) → setelah dusting (coating) → matang. Hitung % perubahannya di setiap tahap.
- **Yield WIP** = berat jadi ÷ total bahan. Kalau berat jadinya belum ditimbang, pakai total bahan dan tulis "perlu timbang aktual".
- Lakukan **minimal 3 batch**, lalu pakai rata-ratanya. Catat juga supplier dan ukuran ayam.
- Hasil yield ini yang dimasukkan ke BOM WIP (kolom yield). Pakai skill bom-rnd-blueturtle untuk itu.

## 6. Proposal trial / project (untuk MOM atau atasan)

Struktur yang sudah dipakai:
1. **Latar belakang dan target.** Proses sekarang beserta angka waktunya, masalahnya, dan target dari MOM.
2. **Alternatif** (2–4 opsi, diberi nomor 01, 02, …). Masing-masing berisi alur singkat dengan panah →, target waktu, benefit, dan risiko.
3. **Tabel perbandingan**: waktu, bahan, limbah, beban store, potensi hemat, dan risiko. Opsi existing ditaruh sebagai kolom pertama.
4. **Rencana trial**: kode sampel, jumlah, parameter yang diukur, dan siapa mengerjakan apa.
5. **Kriteria lolos dan timeline.** Hal yang butuh pihak luar ditulis terpisah, misalnya quotation supplier atau uji shelf life.

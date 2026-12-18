/**
 * BLUE TURTLE / R&D • TEST FOOD
 * Script pembuat Google Form "Test Food" otomatis.
 *
 * CARA PAKAI (±2 menit):
 * 1. Buka https://script.google.com  →  klik "New project" / "Proyek baru".
 * 2. Hapus semua isi editor, lalu paste SELURUH isi file ini.
 * 3. (Opsional) Edit daftar TOPPING_FROYO dan RASA_GEHU di bawah sesuai std.
 * 4. Klik Save (ikon disket), pilih fungsi "buatFormTestFood", klik Run.
 * 5. Izinkan akses (Review permissions → pilih akun → Advanced → Go to project → Allow).
 * 6. Buka "Execution log" di bawah: di situ muncul LINK ISI FORM (untuk panelis),
 *    LINK EDIT FORM, dan LINK SPREADSHEET hasil jawaban.
 */

// ====== BISA DIEDIT ======
var JUDUL_FORM = 'Test Food – Menu Baru R&D';

// Topping standar froyo (sesuaikan dengan std froyo store kalau ada yang beda)
var TOPPING_FROYO = [
  'Cente manis',
  'Boba / pearl',
  'Jelly',
  'Oreo crumble',
  'Granola',
  'Cornflakes',
  'Choco chips',
  'Mochi',
  'Buah segar (stroberi / mangga / kiwi)',
  'Saus cokelat',
  'Saus stroberi',
  'Saus karamel',
  'Madu'
];

// Rasa gehu yang disajikan (sesuaikan)
var RASA_GEHU = [
  'Gehu original',
  'Gehu pedas',
  'Gehu keju',
  'Gehu ayam'
];

// Menu yang dites (selain froyo & gehu yang punya pertanyaan khusus)
var MENU = [
  { nama: 'Ayam Kukus Sambel-sambelan', pedas: true },
  { nama: 'Tahu Kukus Matah', pedas: true },
  { nama: 'Perkedel Keju', pedas: false, catatan: 'Porsi tes: 2 pcs per orang.' },
  { nama: 'Nasgor Matah', pedas: true },
  { nama: 'Nasgor Teri Terasi', pedas: true },
  { nama: 'Mie Lendir Ayam Suwir Matah & Roa', pedas: true }
];
// ====== SAMPAI SINI ======

var SKALA = ['1', '2', '3', '4', '5'];
var KET_SKALA = 'Skala: 1 = sangat tidak suka · 2 = tidak suka · 3 = biasa · 4 = suka · 5 = sangat suka';
var ATRIBUT = ['Tampilan', 'Aroma', 'Rasa', 'Tekstur', 'Porsi', 'Keseluruhan'];
var JAR = ['Kurang', 'Pas', 'Terlalu'];
var LAYAK = ['Layak jual seperti ini', 'Layak jual dengan perbaikan', 'Belum layak jual'];

function buatFormTestFood() {
  var form = FormApp.create(JUDUL_FORM);
  form.setDescription(
    'BLUE TURTLE / R&D • TEST FOOD\n\n' +
    'Terima kasih sudah ikut test food! Cicipi tiap menu, lalu beri nilai sejujurnya.\n' +
    KET_SKALA + '\n\n' +
    'Tips: minum air putih di antara menu supaya rasa sebelumnya tidak terbawa.'
  );
  form.setProgressBar(true);
  form.setCollectEmail(false);

  // --- Data panelis ---
  form.addSectionHeaderItem().setTitle('Data Panelis');
  form.addTextItem().setTitle('Nama').setRequired(true);
  form.addTextItem().setTitle('Divisi / Posisi / Store').setRequired(true);
  form.addDateItem().setTitle('Tanggal test food').setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Toleransi pedas kamu')
    .setChoiceValues(['Tidak suka pedas', 'Sedang', 'Suka pedas banget'])
    .setRequired(true);

  // --- Froyo ---
  form.addPageBreakItem().setTitle('Froyo').setHelpText(KET_SKALA);
  form.addGridItem()
    .setTitle('Froyo (base, tanpa topping)')
    .setRows(['Tampilan', 'Aroma', 'Rasa', 'Tekstur / kelembutan', 'Keseluruhan'])
    .setColumns(SKALA).setRequired(true);
  form.addGridItem()
    .setTitle('Froyo – tingkat rasa')
    .setRows(['Tingkat manis', 'Tingkat asam (yogurt)'])
    .setColumns(JAR).setRequired(true);
  form.addGridItem()
    .setTitle('Nilai tiap topping (isi yang kamu coba saja)')
    .setHelpText(KET_SKALA)
    .setRows(TOPPING_FROYO)
    .setColumns(SKALA);
  form.addCheckboxItem()
    .setTitle('Topping favorit kamu (boleh lebih dari 1)')
    .setChoiceValues(TOPPING_FROYO).showOtherOption(true);
  form.addCheckboxItem()
    .setTitle('Topping yang sebaiknya diganti / dihapus')
    .setChoiceValues(TOPPING_FROYO.concat(['Tidak ada']));
  tambahPenutupMenu(form, 'Froyo');

  // --- Menu utama ---
  MENU.forEach(function (m) {
    var page = form.addPageBreakItem().setTitle(m.nama);
    page.setHelpText((m.catatan ? m.catatan + '\n' : '') + KET_SKALA);
    form.addGridItem()
      .setTitle(m.nama + ' – penilaian')
      .setRows(ATRIBUT).setColumns(SKALA).setRequired(true);
    var rowsJar = ['Tingkat asin'];
    if (m.pedas) rowsJar.push('Tingkat pedas');
    form.addGridItem()
      .setTitle(m.nama + ' – tingkat rasa')
      .setRows(rowsJar).setColumns(JAR).setRequired(true);
    tambahPenutupMenu(form, m.nama);
  });

  // --- Gehu semua rasa ---
  form.addPageBreakItem().setTitle('Gehu (semua rasa)').setHelpText(KET_SKALA);
  form.addGridItem()
    .setTitle('Gehu – nilai keseluruhan per rasa')
    .setRows(RASA_GEHU).setColumns(SKALA).setRequired(true);
  form.addGridItem()
    .setTitle('Gehu – penilaian umum')
    .setRows(['Tampilan', 'Kerenyahan kulit', 'Isian (jumlah & rasa)', 'Berminyak (5 = tidak berminyak)'])
    .setColumns(SKALA).setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Rasa gehu favorit')
    .setChoiceValues(RASA_GEHU).setRequired(true);
  tambahPenutupMenu(form, 'Gehu');

  // --- Penutup ---
  form.addPageBreakItem().setTitle('Kesimpulan');
  var semuaMenu = ['Froyo'].concat(MENU.map(function (m) { return m.nama; })).concat(['Gehu']);
  form.addMultipleChoiceItem()
    .setTitle('Menu paling enak menurut kamu')
    .setChoiceValues(semuaMenu).setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Menu yang paling perlu diperbaiki')
    .setChoiceValues(semuaMenu).setRequired(true);
  form.addParagraphTextItem().setTitle('Saran / masukan lain');

  form.setConfirmationMessage('Terima kasih! Jawabanmu sudah tersimpan 🙏');

  // --- Spreadsheet jawaban ---
  var ss = SpreadsheetApp.create(JUDUL_FORM + ' (Jawaban)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  Logger.log('LINK ISI FORM (kirim ke panelis): ' + form.getPublishedUrl());
  Logger.log('LINK SHORT: ' + form.shortenFormUrl(form.getPublishedUrl()));
  Logger.log('LINK EDIT FORM: ' + form.getEditUrl());
  Logger.log('LINK SPREADSHEET JAWABAN: ' + ss.getUrl());
}

function tambahPenutupMenu(form, nama) {
  form.addMultipleChoiceItem()
    .setTitle(nama + ' – layak jual?')
    .setChoiceValues(LAYAK).setRequired(true);
  form.addParagraphTextItem()
    .setTitle(nama + ' – catatan / saran perbaikan');
}

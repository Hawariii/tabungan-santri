/** Struktur database. Urutan kolom = urutan header di sheet. */
const SCHEMA = {
  Users: ['user_id', 'username', 'nama', 'role', 'password_hash', 'salt', 'aktif', 'created_at'],
  Santri: ['nis', 'nama', 'kelas', 'no_hp_wali', 'aktif', 'saldo', 'updated_at'],
  Transaksi: ['trx_id', 'nis', 'jenis', 'nominal', 'status', 'alasan', 'ref_trx_id', 'request_id',
    'dibuat_oleh', 'dibuat_at', 'diputus_oleh', 'diputus_at', 'catatan_putusan', 'saldo_sesudah'],
  AuditLog: ['waktu', 'user', 'aksi', 'target', 'detail'],
  Config: ['key', 'value']
};
// Kolom yang harus teks agar NIS/ID dengan angka 0 di depan tidak berubah jadi angka.
const TEXT_COLUMNS = { Users: ['user_id', 'username'], Santri: ['nis', 'no_hp_wali'], Transaksi: ['trx_id', 'nis', 'ref_trx_id', 'request_id'] };

/**
 * Jalankan manual dari editor. Aman diulang: sheet yang sudah ada tidak ditimpa,
 * tapi akan error jika header-nya berbeda dari SCHEMA.
 */
function setupSheets() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(SCHEMA).forEach(function (name) {
    const headers = SCHEMA[name];
    let sh = ss.getSheetByName(name);
    if (!sh) sh = ss.insertSheet(name);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
      sh.setFrozenRows(1);
    } else {
      const current = sh.getRange(1, 1, 1, headers.length).getValues()[0];
      if (current.join('|') !== headers.join('|')) {
        throw new Error('Header sheet "' + name + '" tidak sesuai. Diharapkan: ' + headers.join(', '));
      }
    }
    (TEXT_COLUMNS[name] || []).forEach(function (col) {
      sh.getRange(1, headers.indexOf(col) + 1, sh.getMaxRows(), 1).setNumberFormat('@');
    });
  });
  console.log('setupSheets selesai.');
}

/**
 * Buat akun ADMIN atau ATASAN pertama. Password tidak ditulis di kode:
 * isi Script Properties INIT_USERNAME, INIT_PASSWORD, INIT_NAMA, INIT_ROLE, lalu jalankan.
 * Properti dihapus otomatis setelah berhasil. Ditolak jika role itu sudah punya akun.
 */
function buatAkunAwal() {
  const props = PropertiesService.getScriptProperties();
  const p = props.getProperties();
  const role = String(p.INIT_ROLE || '').toUpperCase();
  if (['ADMIN', 'ATASAN'].indexOf(role) < 0) throw new Error('INIT_ROLE harus ADMIN atau ATASAN.');
  if (getRows_('Users').some(function (u) { return u.role === role; })) {
    throw new Error('Akun ' + role + ' sudah ada. Akun berikutnya dibuat lewat aplikasi.');
  }
  createUser_(p.INIT_USERNAME, p.INIT_PASSWORD, p.INIT_NAMA, role, 'SETUP');
  ['INIT_USERNAME', 'INIT_PASSWORD', 'INIT_NAMA', 'INIT_ROLE'].forEach(function (k) { props.deleteProperty(k); });
  console.log('Akun ' + role + ' dibuat.');
}

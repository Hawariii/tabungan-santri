/** Akses Google Sheets. Baris 1 tiap sheet = header. */

function sheet_(name) {
  const sh = SpreadsheetApp.getActive().getSheetByName(name);
  if (!sh) throw new Error('Sheet "' + name + '" belum ada. Jalankan setupSheets().');
  return sh;
}

/** Semua baris sebagai objek {header: nilai}. */
function getRows_(name) {
  const values = sheet_(name).getDataRange().getValues();
  const headers = values.shift();
  return values.map(function (r) {
    const o = {};
    headers.forEach(function (h, i) { o[h] = r[i]; });
    return o;
  });
}

/** Tambah satu baris sesuai urutan header. Kolom yang tidak dikirim diisi kosong. */
function appendRow_(name, obj) {
  const sh = sheet_(name);
  const headers = SCHEMA[name];
  sh.appendRow(headers.map(function (h) { return obj[h] === undefined ? '' : safeCell_(obj[h]); }));
}

function findUserByUsername_(username) {
  const u = String(username).trim().toLowerCase();
  return getRows_('Users').find(function (r) { return String(r.username).toLowerCase() === u; }) || null;
}

function audit_(user, aksi, target, detail) {
  appendRow_('AuditLog', { waktu: nowIso_(), user: user, aksi: aksi, target: target || '', detail: detail || '' });
}

/** Error yang pesannya aman ditampilkan ke user. */
class AppError extends Error {}

function nowIso_() {
  return Utilities.formatDate(new Date(), 'Asia/Jakarta', "yyyy-MM-dd'T'HH:mm:ssXXX");
}

/** Cegah formula injection: teks yang diawali = + - @ disimpan sebagai teks biasa. */
function safeCell_(v) {
  return (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
}

function bytesToHex_(bytes) {
  return bytes.map(function (b) { return ((b + 256) % 256).toString(16).padStart(2, '0'); }).join('');
}

/** Bungkus fungsi API: error AppError dikirim ke client, error lain disembunyikan. */
function respond_(fn) {
  try {
    return { ok: true, data: fn() };
  } catch (e) {
    if (e instanceof AppError) return { ok: false, error: e.message };
    console.error(e && e.stack || e);
    return { ok: false, error: 'Terjadi kesalahan pada server.' };
  }
}

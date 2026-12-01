const ROLES = ['SANTRI', 'ADMIN', 'ATASAN'];
const SESSION_TTL = 6 * 60 * 60;     // detik, batas maksimum CacheService
const MAX_FAIL = 5;
const LOCK_TTL = 15 * 60;            // detik
// shortcut: SHA-256 berulang karena GAS tidak punya bcrypt; ukur waktu login di GAS, naikkan jika cepat.
// Mengubah angka ini membuat semua password lama tidak cocok lagi.
const HASH_ITER = 2000;

function hashPassword_(password, salt) {
  let h = String(password);
  for (let i = 0; i < HASH_ITER; i++) {
    h = bytesToHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + h, Utilities.Charset.UTF_8));
  }
  return h;
}

function validateCredentials_(username, password) {
  username = String(username || '').trim();
  password = String(password || '');
  if (!/^[A-Za-z0-9._-]{3,50}$/.test(username)) throw new AppError('Username 3-50 karakter: huruf, angka, titik, _ atau -.');
  if (password.length < 8 || password.length > 100) throw new AppError('Password minimal 8 karakter.');
  return { username: username, password: password };
}

/** Dipakai buatAkunAwal sekarang, dan manajemen akun di Tahap 2. */
function createUser_(username, password, nama, role, oleh) {
  const c = validateCredentials_(username, password);
  nama = String(nama || '').trim();
  if (!nama || nama.length > 100) throw new AppError('Nama wajib diisi (maks. 100 karakter).');
  if (ROLES.indexOf(role) < 0) throw new AppError('Role tidak valid.');
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (findUserByUsername_(c.username)) throw new AppError('Username sudah dipakai.');
    const salt = Utilities.getUuid();
    appendRow_('Users', {
      user_id: Utilities.getUuid(), username: c.username, nama: nama, role: role,
      password_hash: hashPassword_(c.password, salt), salt: salt, aktif: true, created_at: nowIso_()
    });
    audit_(oleh, 'CREATE_USER', c.username, role);
  } finally {
    lock.releaseLock();
  }
}

function login_(username, password) {
  const uname = String(username || '').trim().toLowerCase();
  const fail = 'Username atau password salah.';
  if (!uname || !password || uname.length > 50) throw new AppError(fail);
  const cache = CacheService.getScriptCache();
  const failKey = 'fail_' + uname;
  const fails = Number(cache.get(failKey) || 0);
  if (fails >= MAX_FAIL) throw new AppError('Terlalu banyak percobaan. Coba lagi 15 menit lagi.');

  const u = findUserByUsername_(uname);
  if (!u || u.aktif !== true || hashPassword_(password, u.salt) !== u.password_hash) {
    cache.put(failKey, String(fails + 1), LOCK_TTL);
    audit_(uname, 'LOGIN_FAIL', '', '');
    throw new AppError(fail);
  }
  cache.remove(failKey);
  const session = { user_id: u.user_id, username: u.username, nama: u.nama, role: u.role };
  const token = Utilities.getUuid() + Utilities.getUuid();
  cache.put('sess_' + token, JSON.stringify(session), SESSION_TTL);
  audit_(u.username, 'LOGIN', '', '');
  return { token: token, user: session };
}

function getSession_(token) {
  if (typeof token !== 'string' || !/^[0-9a-f-]{72}$/.test(token)) return null;
  const raw = CacheService.getScriptCache().get('sess_' + token);
  return raw ? JSON.parse(raw) : null;
}

/**
 * Penjaga akses untuk SETIAP fungsi API. Identitas & role diambil dari session di server,
 * tidak pernah dari data client.
 * shortcut: akun yang dinonaktifkan tetap punya session sampai kedaluwarsa (maks. 6 jam); tangani di Tahap 2.
 */
function requireRole_(token, roles) {
  const s = getSession_(token);
  if (!s) throw new AppError('Sesi berakhir. Silakan login lagi.');
  if (roles.indexOf(s.role) < 0) throw new AppError('Akses ditolak.');
  return s;
}

function logout_(token) {
  const s = getSession_(token);
  if (s) {
    CacheService.getScriptCache().remove('sess_' + token);
    audit_(s.username, 'LOGOUT', '', '');
  }
}

/**
 * Jalankan runTests() dari editor GAS setelah setupSheets().
 * Catatan: tes lockout menulis 5-6 baris LOGIN_FAIL ke AuditLog dengan user "__test_lock__".
 */
function runTests() {
  const results = [];
  function t(name, fn) {
    try { fn(); results.push('LULUS  ' + name); } catch (e) { results.push('GAGAL  ' + name + ' -> ' + e.message); }
  }
  function eq(a, b, msg) { if (a !== b) throw new Error((msg || '') + ' diharapkan ' + b + ', didapat ' + a); }
  function throwsApp(fn, msg) {
    try { fn(); } catch (e) { if (e instanceof AppError) return; throw e; }
    throw new Error('seharusnya ditolak: ' + msg);
  }
  const cache = CacheService.getScriptCache();

  t('hash konsisten & bergantung salt', function () {
    eq(hashPassword_('rahasia123', 's1'), hashPassword_('rahasia123', 's1'));
    eq(hashPassword_('rahasia123', 's1') === hashPassword_('rahasia123', 's2'), false, 'beda salt');
    eq(hashPassword_('rahasia123', 's1').length, 64);
  });

  t('validasi kredensial', function () {
    throwsApp(function () { validateCredentials_('ab', 'password123'); }, 'username pendek');
    throwsApp(function () { validateCredentials_('admin;drop', 'password123'); }, 'karakter aneh');
    throwsApp(function () { validateCredentials_('admin', 'pendek'); }, 'password pendek');
    eq(validateCredentials_(' admin ', 'password123').username, 'admin');
  });

  t('safeCell_ menetralkan formula', function () {
    eq(safeCell_('=SUM(A1)'), "'=SUM(A1)");
    eq(safeCell_('Ahmad'), 'Ahmad');
    eq(safeCell_(5000), 5000);
  });

  t('token palsu/kosong ditolak', function () {
    eq(getSession_(null), null);
    eq(getSession_('abc'), null);
    eq(getSession_('0'.repeat(72)), null);
    throwsApp(function () { requireRole_('x', ROLES); }, 'token palsu');
  });

  t('role guard', function () {
    const token = Utilities.getUuid() + Utilities.getUuid();
    cache.put('sess_' + token, JSON.stringify({ user_id: 't', username: 't', nama: 'T', role: 'SANTRI' }), 60);
    eq(requireRole_(token, ['SANTRI']).role, 'SANTRI');
    throwsApp(function () { requireRole_(token, ['ADMIN', 'ATASAN']); }, 'santri ke fungsi admin');
    logout_(token);
    throwsApp(function () { requireRole_(token, ['SANTRI']); }, 'token setelah logout');
  });

  t('lockout setelah 5 gagal', function () {
    const u = '__test_lock__';
    cache.remove('fail_' + u);
    for (let i = 0; i < MAX_FAIL; i++) {
      try { login_(u, 'salah12345'); } catch (e) { eq(e.message, 'Username atau password salah.'); }
    }
    try { login_(u, 'salah12345'); throw new Error('tidak terkunci'); }
    catch (e) { eq(e.message.indexOf('Terlalu banyak') === 0, true, 'pesan lockout'); }
    cache.remove('fail_' + u);
  });

  console.log(results.join('\n'));
  return results;
}

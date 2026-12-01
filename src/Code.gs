function doGet() {
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('Tabungan Santri')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function include(name) {
  return HtmlService.createHtmlOutputFromFile(name).getContent();
}

// ===== API (dipanggil via google.script.run) =====

function apiLogin(username, password) {
  return respond_(function () { return login_(username, password); });
}

function apiLogout(token) {
  return respond_(function () { logout_(token); return true; });
}

function apiMe(token) {
  return respond_(function () { return requireRole_(token, ROLES); });
}

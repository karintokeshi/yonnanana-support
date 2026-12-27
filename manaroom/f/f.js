// ともだちコードを # の後ろから読んで出すだけ（# の後ろはサーバーに送られない。ここでもどこにも送らない）
(function () {
  var raw = (location.hash || '').replace(/^#/, '').toUpperCase().replace(/-/g, '');
  var ok = /^[2-9A-HJ-NP-Z]{8}$/.test(raw);
  var code = document.getElementById('code');
  if (!ok) {
    document.getElementById('none').hidden = false;
    return;
  }
  var shown = raw.slice(0, 4) + '-' + raw.slice(4);
  code.textContent = shown;
  var btn = document.getElementById('copy');
  if (!navigator.clipboard) return;
  btn.hidden = false;
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(shown).then(function () {
      document.getElementById('done').hidden = false;
    });
  });
})();

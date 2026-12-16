/* Meta Length Counter - (c) 2026 anjasshop.ch - MIT License */
(function () {
  var LIMITS = [['meta_title', 60], ['meta_description', 160]];
  var TITLES = {
    de: 'Verwendete Zeichen / empfohlene Länge',
    fr: 'Caractères utilisés / longueur recommandée',
    it: 'Caratteri usati / lunghezza consigliata',
    en: 'Characters used / recommended length'
  };
  var tip = TITLES[window.MLC_LANG] || TITLES.en;

  function limitFor(input) {
    var key = (input.name || '') + ' ' + (input.id || '');
    for (var i = 0; i < LIMITS.length; i++) {
      if (key.indexOf(LIMITS[i][0]) !== -1) { return LIMITS[i][1]; }
    }
    return 0;
  }

  function update(input) {
    var rec = limitFor(input);
    if (!rec) { return; }
    var wrap = input.closest('.js-text-with-length-counter');
    var out = wrap && wrap.querySelector('.js-countable-text');
    if (!out) { return; }
    var len = Array.from(input.value.replace(/\r\n/g, '\n')).length;
    var txt = len + ' / ' + rec;
    if (out.textContent !== txt) { out.textContent = txt; }
    out.title = tip;
    out.style.color = len > rec ? '#d9534f' : '';
    out.style.fontWeight = len > rec ? '700' : '';
    out.style.minWidth = '4.5em';
  }

  function updateAll() {
    document.querySelectorAll('.js-text-with-length-counter .js-countable-input').forEach(update);
  }

  // The core writes its value on every input; we overwrite it right after.
  document.addEventListener('input', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('js-countable-input')) {
      setTimeout(function () { update(e.target); }, 0);
    }
  });

  function init() {
    updateAll();
    var timer = null;
    new MutationObserver(function (muts) {
      var added = muts.some(function (m) {
        return Array.prototype.some.call(m.addedNodes, function (n) { return n.nodeType === 1; });
      });
      if (!added) { return; }
      clearTimeout(timer);
      timer = setTimeout(updateAll, 100);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();

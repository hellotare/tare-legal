(function () {
  var HOME = 'index.html';
  function getLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'de' || q === 'en') return q;
    try { var s = localStorage.getItem('tareLang'); if (s === 'de' || s === 'en') return s; } catch (e) {}
    return 'en';
  }
  function apply(lang) {
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang);
    try { localStorage.setItem('tareLang', lang); } catch (e) {}
    // carry language on internal links (legal pages + home)
    document.querySelectorAll('a[data-keeplang]').forEach(function (a) {
      var base = a.getAttribute('href').split('?')[0].split('#')[0];
      var hash = a.getAttribute('data-hash') || '';
      a.setAttribute('href', base + '?lang=' + lang + hash);
    });
  }
  var cur = getLang();
  apply(cur);
  document.addEventListener('DOMContentLoaded', function () {
    apply(getLang());
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { apply(b.classList.contains('de') ? 'de' : 'en'); });
    });
  });
  window.__tareHome = HOME;
})();

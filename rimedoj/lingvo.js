// Language switch: EO / TH. Choice is remembered; ?lang=th or ?lang=eo overrides.
(function () {
  var root = document.documentElement;

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang;
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.set === lang));
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang') || 'eo');
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        apply(b.dataset.set);
        try { localStorage.setItem('valsejo-lang', b.dataset.set); } catch (e) {}
      });
    });
  });
})();

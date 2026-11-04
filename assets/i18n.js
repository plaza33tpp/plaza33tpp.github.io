/* Plaza 33 · idioma, precios y navegación (compartido por todas las páginas).
   El HTML trae el español; window.__I18N__ trae los demás idiomas por clave data-i18n. */
(function () {
  var I18N = window.__I18N__ || {};
  var SUP = window.__LANGS__ || ['es'];
  var KEY = 'p33lang';
  var current = 'es';

  var els = [].slice.call(document.querySelectorAll('[data-i18n]'));
  els.forEach(function (el) { el.setAttribute('data-es', el.textContent); });
  var phs = [].slice.call(document.querySelectorAll('[data-i18n-ph]'));
  phs.forEach(function (el) { el.setAttribute('data-es-ph', el.getAttribute('placeholder') || ''); });

  function tr(lang, key, es) { return lang === 'es' ? es : ((I18N[lang] && I18N[lang][key]) || es); }

  function apply(lang) {
    if (SUP.indexOf(lang) < 0) lang = 'es';
    current = lang;
    document.documentElement.lang = lang;
    els.forEach(function (el) { el.textContent = tr(lang, el.getAttribute('data-i18n'), el.getAttribute('data-es')); });
    phs.forEach(function (el) { el.setAttribute('placeholder', tr(lang, el.getAttribute('data-i18n-ph'), el.getAttribute('data-es-ph'))); });

    // Nombre original en español bajo el título traducido (para pedirlo al mozo)
    [].forEach.call(document.querySelectorAll('.dish, .drink-list li'), function (d) {
      var n = d.querySelector('.dish-name, .dn'), o = d.querySelector('.dish-orig');
      if (!n || !o) return;
      var es = n.getAttribute('data-es');
      if (lang !== 'es' && n.textContent !== es) { o.textContent = es; o.style.display = 'block'; }
      else { o.textContent = ''; o.style.display = 'none'; }
    });

    // Precios: número pelado en español; S/ + ≈ dólares en los demás idiomas
    [].forEach.call(document.querySelectorAll('[data-sol]'), function (el) {
      var pm = el.querySelector('.pm'), pu = el.querySelector('.pu');
      if (!pm) return;
      var sol = el.getAttribute('data-sol'), usd = el.getAttribute('data-usd');
      if (lang === 'es') { pm.textContent = sol; if (pu) pu.textContent = ''; }
      else { pm.textContent = 'S/ ' + sol; if (pu) pu.textContent = '≈ $' + usd; }
    });

    var lg = document.querySelector('.langbtn .lg');
    if (lg) lg.textContent = lang.toUpperCase();
    [].forEach.call(document.querySelectorAll('.langmenu button'), function (b) {
      b.setAttribute('aria-current', b.getAttribute('data-l') === lang ? 'true' : 'false');
    });
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('p33:lang', { detail: lang }));
  }

  window.P33 = { lang: function () { return current; } };

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
  apply(saved || (SUP.indexOf(nav) >= 0 ? nav : 'es'));

  // Selector de idioma
  var btn = document.querySelector('.langbtn'), menu = document.querySelector('.langmenu');
  function close() { menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  if (btn && menu) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      btn.setAttribute('aria-expanded', menu.classList.toggle('open') ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      apply(b.getAttribute('data-l'));
      close();
    });
    document.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  // Barra de secciones: resalta la sección visible y la mantiene a la vista
  var links = [].slice.call(document.querySelectorAll('.catnav-inner a[href^="#"]'));
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var inner = document.querySelector('.catnav-inner'), cur = null;
  if ('IntersectionObserver' in window && links.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var a = map[e.target.id];
        if (!a || a === cur) return;
        if (cur) cur.classList.remove('active');
        a.classList.add('active');
        cur = a;
        var r = a.getBoundingClientRect(), nr = inner.getBoundingClientRect();
        if (r.left < nr.left || r.right > nr.right) inner.scrollLeft += r.left - nr.left - nr.width / 2 + r.width / 2;
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Barra "Reservar" del celular: se aparta cuando ya hay otro botón a la vista o se está llenando el formulario
  var bar = document.querySelector('.reserve-bar');
  var near = [].slice.call(document.querySelectorAll('[data-reserve-near]'));
  function placeBar() {
    if (!bar) return;
    bar.classList.toggle('off', near.some(function (el) {
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    }));
  }
  placeBar();

  // Volver arriba
  var top = document.querySelector('.totop');
  if (top) {
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { top.classList.toggle('show', window.scrollY > 640); placeBar(); ticking = false; });
    }, { passive: true });
  }
})();

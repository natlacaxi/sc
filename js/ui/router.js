/* Navigation entre vues par hash (#convertir, #calculatrice…), montage paresseux. */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui;
  var views = {}, current = null;

  ui.views = [
    { id: 'convertir', label: 'Convertir', icon: 'convert' },
    { id: 'calculatrice', label: 'Calculatrice', icon: 'calc' },
    { id: 'periodique', label: 'Tableau périodique', short: 'Éléments', icon: 'atom' },
    { id: 'explorer', label: 'Explorer', icon: 'book' },
    { id: 'apropos', label: 'À propos', icon: 'info' }
  ];

  ui.register = function (id, mount) { views[id] = { mount: mount, mounted: false }; };

  ui.go = function (id, params) {
    if (!views[id]) id = 'convertir';
    var v = views[id], root = document.getElementById('view-' + id);
    ui.views.forEach(function (x) {
      var s = document.getElementById('view-' + x.id); if (s) s.hidden = x.id !== id;
    });
    if (!v.mounted) { v.mounted = true; v.mount(root, params || {}); }
    else if (v.onshow) v.onshow(params || {});
    current = id;
    ui.$$('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var def = ui.views.filter(function (x) { return x.id === id; })[0];
    document.title = def.label + ' — TalcoScientis';
    if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    window.scrollTo(0, 0);
  };
  ui.onShow = function (id, fn) { if (views[id]) views[id].onshow = fn; };
  ui.currentView = function () { return current; };
  /** '#convertir?q=length&f=m&t=km&v=12' → { id, params } */
  ui.parseHash = function (hash) {
    var h = String(hash || location.hash).replace(/^#/, ''), i = h.indexOf('?'), id = i < 0 ? h : h.slice(0, i), p = {};
    if (i >= 0) h.slice(i + 1).split('&').forEach(function (kv) { var a = kv.split('='); if (a[0]) p[a[0]] = decodeURIComponent((a[1] || '').replace(/\+/g, ' ')); });
    return { id: id, params: p };
  };

  ui.buildNav = function () {
    var top = ui.$('#tabs'), bottom = ui.$('#bottomnav');
    ui.views.forEach(function (v) {
      function link(cls) {
        return ui.h('a' + cls, { href: '#' + v.id, 'data-nav': v.id, onclick: function (e) { e.preventDefault(); ui.go(v.id); } },
          ui.icon(v.icon, 22), ui.h('span', { text: cls === '.tab' ? v.label : (v.short || v.label) }));
      }
      top.appendChild(link('.tab')); bottom.appendChild(link('.bn'));
    });
  };

  window.addEventListener('hashchange', function () {
    var ph = ui.parseHash();
    if (ph.id && views[ph.id] && (ph.id !== current || ph.params.f)) ui.go(ph.id, ph.params);
  });
})();

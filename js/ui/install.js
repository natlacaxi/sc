/* PWA : service worker, bouton « Installer », état hors ligne. */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui, h = ui.h;
  var deferred = null;

  function standalone() { return (globalThis.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
  function platform() {
    var ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/.test(ua)) return 'android';
    if (/Firefox/.test(ua)) return 'firefox';
    return 'desktop';
  }
  var HELP = {
    ios: ['Sur iPhone / iPad (Safari) :', 'Touchez le bouton Partager (carré avec une flèche), puis « Sur l’écran d’accueil ».'],
    android: ['Sur Android (Chrome) :', 'Ouvrez le menu ⋮ puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».'],
    firefox: ['Firefox :', 'Firefox sur ordinateur n’installe pas les applications web. Utilisez Chrome ou Edge, ou Firefox sur Android (menu ⋮ → Installer).'],
    desktop: ['Chrome / Edge / Brave :', 'Cliquez sur l’icône d’installation à droite de la barre d’adresse, ou ouvrez le menu ⋮ → « Installer TalcoScientis ».']
  };

  ui.install = function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (c) { if (c && c.outcome === 'accepted') ui.toast('Installation en cours…'); deferred = null; refresh(); });
      return;
    }
    if (standalone()) { ui.toast('Déjà installée ✓'); return; }
    var dlg = document.getElementById('install-help'), p = HELP[platform()];
    ui.clear(dlg);
    dlg.appendChild(h('div.dlg', h('header.dlg-head', h('h2', { text: 'Installer TalcoScientis' }), h('button.icon-btn', { type: 'button', 'aria-label': 'Fermer', onclick: function () { dlg.close(); } }, ui.icon('close'))),
      h('div.el-body', h('p', h('b', { text: p[0] })), h('p', { text: p[1] }),
        h('p.hint', { text: 'Le site doit être ouvert en HTTPS (GitHub Pages le fait automatiquement) pour pouvoir s’installer.' }))));
    dlg.showModal(); dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
  };

  function refresh() {
    var b = document.getElementById('btn-install');
    if (b) b.hidden = standalone();
  }

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; refresh(); });
  window.addEventListener('appinstalled', function () { deferred = null; ui.toast('TalcoScientis est installée ✓'); refresh(); });

  function netBadge() {
    var el = document.getElementById('net'); if (!el) return;
    el.hidden = navigator.onLine;
  }
  window.addEventListener('online', netBadge); window.addEventListener('offline', netBadge);

  ui.initPwa = function () {
    refresh(); netBadge();
    var b = document.getElementById('btn-install'); if (b) b.addEventListener('click', ui.install);
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
    var reloading = false;
    navigator.serviceWorker.register('sw.js').then(function (reg) {
      reg.addEventListener('updatefound', function () {
        var w = reg.installing; if (!w) return;
        w.addEventListener('statechange', function () {
          if (w.state === 'installed' && navigator.serviceWorker.controller) { ui.toast('Nouvelle version prête — mise à jour…', 2500); w.postMessage('SKIP_WAITING'); }
        });
      });
    }).catch(function () { /* hors HTTPS ou bloqué : l'app fonctionne quand même */ });
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (reloading) return; reloading = true; location.reload(); });
  };
})();

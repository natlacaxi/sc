/* Stockage local tolérant aux erreurs (navigation privée, quota…). */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var PREFIX = 'talcoscientis.';
  var mem = {};

  function ls() { try { return globalThis.localStorage || null; } catch (e) { return null; } }

  TS.store = {
    get: function (key, def) {
      try {
        var s = ls(); var raw = s ? s.getItem(PREFIX + key) : mem[key];
        return raw == null ? def : JSON.parse(raw);
      } catch (e) { return def; }
    },
    set: function (key, val) {
      try {
        var raw = JSON.stringify(val), s = ls();
        if (s) s.setItem(PREFIX + key, raw); else mem[key] = raw;
      } catch (e) { mem[key] = JSON.stringify(val); }
    },
    remove: function (key) { try { var s = ls(); if (s) s.removeItem(PREFIX + key); } catch (e) {} delete mem[key]; }
  };

  /** réglages utilisateur centralisés */
  var defaults = { theme: 'auto', digits: 10, notation: 'auto', angle: 'deg' };
  TS.settings = {
    get: function (k) { var s = TS.store.get('settings', {}); return s[k] == null ? defaults[k] : s[k]; },
    set: function (k, v) { var s = TS.store.get('settings', {}); s[k] = v; TS.store.set('settings', s); }
  };
})();

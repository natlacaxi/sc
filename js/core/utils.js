/* Utilitaires génériques (sans DOM). */
(function () {
  'use strict';
  var TS = globalThis.TS;

  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  var SUP_REV = {};
  Object.keys(SUP).forEach(function (k) { SUP_REV[SUP[k]] = k; });

  TS.u = {
    /** minuscules + sans accents + espaces normalisés (pour la recherche) */
    norm: function (s) {
      return String(s == null ? '' : s)
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[µμ]/g, 'u')
        .replace(/œ/g, 'oe').replace(/æ/g, 'ae')
        .replace(/[’']/g, "'")
        .replace(/\s+/g, ' ').trim();
    },
    clamp: function (x, a, b) { return Math.min(b, Math.max(a, x)); },
    debounce: function (fn, ms) {
      var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a); }, ms); };
    },
    escapeHtml: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
    },
    sup: function (n) { return String(n).split('').map(function (c) { return SUP[c] || c; }).join(''); },
    unsup: function (s) { return String(s).split('').map(function (c) { return SUP_REV[c] || c; }).join(''); },
    isSupChar: function (c) { return Object.prototype.hasOwnProperty.call(SUP_REV, c); },
    uniq: function (a) { return Array.from(new Set(a)); },
    sortFr: function (a, key) {
      var col = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });
      return a.slice().sort(function (x, y) { return col.compare(key ? key(x) : x, key ? key(y) : y); });
    },
    /** arrondi à n chiffres significatifs, retourne un nombre */
    sig: function (x, n) { return x === 0 || !isFinite(x) ? x : Number(x.toPrecision(n || 15)); },
    gcd: function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; },
    copy: function (text) {
      if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(text).catch(function () { return false; });
      }
      return Promise.resolve(false);
    }
  };
})();

/* Formatage et lecture des nombres (convention française). */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var NNBSP = ' ';

  function group(intPart) {
    return intPart.replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
  }

  /** x en notation scientifique lisible : 1,2345 × 10⁻⁷ */
  function sci(x, digits, eng) {
    if (x === 0) return '0';
    if (!isFinite(x)) return isNaN(x) ? 'NaN' : (x < 0 ? '−∞' : '∞');
    var s = Math.abs(x).toExponential(Math.max(0, digits - 1)); // "1.2345e-7"
    var m = s.split('e'), mant = parseFloat(m[0]), exp = parseInt(m[1], 10);
    if (eng) {
      var shift = ((exp % 3) + 3) % 3;
      exp -= shift; mant *= Math.pow(10, shift);
    }
    var ms = String(Number(mant.toPrecision(digits))).replace('.', ',');
    return (x < 0 ? '−' : '') + ms + (exp === 0 ? '' : ' × 10' + TS.u.sup(exp));
  }

  /**
   * Formate un nombre.
   * opts.digits   : chiffres significatifs (défaut 10)
   * opts.notation : 'auto' | 'sci' | 'eng' | 'fixed'
   */
  function number(x, opts) {
    opts = opts || {};
    var digits = opts.digits || 10;
    var notation = opts.notation || 'auto';
    if (typeof x !== 'number') x = Number(x);
    if (isNaN(x)) return 'NaN';
    if (!isFinite(x)) return x < 0 ? '−∞' : '∞';
    if (x === 0) return '0';
    var ax = Math.abs(x);
    if (notation === 'sci') return sci(x, digits, false);
    if (notation === 'eng') return sci(x, digits, true);
    if (notation === 'auto' && (ax >= 1e15 || ax < 1e-6)) return sci(x, digits, false);
    // notation décimale : on s'appuie sur toPrecision puis on dé-exponentie
    var p = Number(x.toPrecision(digits));
    var str;
    if (ax >= 1e21 || ax < 1e-7) {
      str = p.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 });
    } else {
      str = String(p);
      if (/e/i.test(str)) str = p.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 20 });
    }
    var neg = str[0] === '-'; if (neg) str = str.slice(1);
    var parts = str.split('.');
    var out = group(parts[0]) + (parts[1] ? ',' + parts[1] : '');
    return (neg ? '−' : '') + out;
  }

  /** forme brute copiable (point décimal, notation e) */
  function raw(x, digits) {
    if (!isFinite(x)) return String(x);
    return String(Number(x.toPrecision(digits || 15)));
  }

  /** lit "1 234,5", "1e-3", "2,5×10^4", "1/3", "−7" → nombre ou NaN */
  function parse(str) {
    if (typeof str === 'number') return str;
    var s = String(str == null ? '' : str).trim();
    if (!s) return NaN;
    s = s.replace(/[\s\u00a0\u202f_]/g, '').replace(/[−–—]/g, '-')
      .replace(/(?:×|x|\*|·)10([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+)/i, function (_, e) { return 'e' + TS.u.unsup(e); })
      .replace(/(?:×|x|\*|·)10\^?([+-]?\d+)/i, 'e$1');
    if (/^[+-]?\d+([.,]\d+)?\/[+-]?\d+([.,]\d+)?$/.test(s)) {
      var f = s.split('/');
      return Number(f[0].replace(',', '.')) / Number(f[1].replace(',', '.'));
    }
    s = s.replace(',', '.');
    if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s)) return NaN;
    return Number(s);
  }

  TS.fmt = { number: number, sci: sci, raw: raw, parse: parse, group: group, NNBSP: NNBSP };
})();

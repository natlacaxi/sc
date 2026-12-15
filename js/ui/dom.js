/* Aides DOM : création d'éléments, icônes SVG, raccourcis. */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var ui = TS.ui = TS.ui || {};

  /** h('div.classe#id', { attr: 'v', onclick: fn }, enfants…) */
  ui.h = function (sel, attrs) {
    var m = /^([a-z0-9-]*)((?:[.#][\w-]+)*)$/i.exec(sel) || [], tag = m[1] || 'div', el = document.createElement(tag);
    (m[2] || '').replace(/([.#])([\w-]+)/g, function (_, k, v) { if (k === '.') el.classList.add(v); else el.id = v; });
    var i = 1;
    if (attrs && typeof attrs === 'object' && !(attrs instanceof Node) && !Array.isArray(attrs)) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (k === 'text') el.textContent = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'class') v.split(' ').forEach(function (c) { if (c) el.classList.add(c); });
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k === 'value') el.value = v;
        else if (k === 'checked' || k === 'disabled' || k === 'hidden' || k === 'selected') { if (v) el.setAttribute(k, ''); }
        else el.setAttribute(k, v === true ? '' : v);
      });
      i = 2;
    }
    for (; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  };
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { append(el, x); });
    else if (c instanceof Node) el.appendChild(c);
    else el.appendChild(document.createTextNode(String(c)));
  }
  ui.$ = function (s, r) { return (r || document).querySelector(s); };
  ui.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  ui.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };

  var ICONS = {
    convert: 'M7 7h11l-3-3M17 17H6l3 3M18 7l-3 3M6 17l3-3',
    calc: 'M6 3h12a1 1 0 011 1v16a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1zM8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2M16 16h0',
    atom: 'M12 12m-1.6 0a1.6 1.6 0 103.2 0 1.6 1.6 0 10-3.2 0M12 4c4.4 0 8 3.6 8 8s-3.6 8-8 8M4.2 6.5c3.4-2 9 1.3 12.4 7.2s3.4 9.6 0 7.7M19.8 6.5c-3.4-2-9 1.3-12.4 7.2s-3.4 9.6 0 7.7',
    book: 'M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h10',
    info: 'M12 11v6M12 7.5h.01M12 3a9 9 0 100 18 9 9 0 000-18z',
    swap: 'M7 7h11l-3-3M17 17H6l3 3',
    copy: 'M9 9h10v11H9zM5 15V4h10',
    close: 'M6 6l12 12M18 6L6 18',
    search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM20 20l-4-4',
    sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5',
    moon: 'M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z',
    download: 'M12 4v11M7 11l5 5 5-5M5 20h14',
    back: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    plus: 'M12 5v14M5 12h14',
    minus: 'M5 12h14',
    trash: 'M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13',
    star: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z',
    kbd: 'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M7 14h10'
  };
  ui.icon = function (name, size) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', size || 20); s.setAttribute('height', size || 20);
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.8');
    s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', ICONS[name] || ICONS.info); s.appendChild(p);
    return s;
  };
})();

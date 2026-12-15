/* Menus déroulants et curseurs « façon iOS » : remplacent les contrôles natifs (Windows/Android) par les nôtres. */
(function () {
  'use strict';
  var TS = globalThis.TS, ui = TS.ui, h = ui.h;
  var selDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
  var rngDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
  var openMenu = null;

  function closeMenu() {
    if (!openMenu) return;
    var m = openMenu; openMenu = null;
    m.menu.remove(); if (m.back) m.back.remove();
    m.btn.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', m.onKey, true); window.removeEventListener('resize', closeMenu);
    document.removeEventListener('pointerdown', m.onOut, true); window.removeEventListener('scroll', m.onScroll, true);
  }

  function enhanceSelect(sel) {
    if (sel._ts) return; sel._ts = true;
    var label = h('span.sel-label'), btn = h('button.sel-btn', { type: 'button', 'aria-haspopup': 'listbox', 'aria-expanded': 'false' }, label,
      h('span.sel-chev', { 'aria-hidden': 'true' }));
    sel.classList.add('sel-native'); sel.tabIndex = -1; sel.setAttribute('aria-hidden', 'true');
    sel.parentNode.insertBefore(btn, sel.nextSibling);
    var lbl = sel.getAttribute('aria-label'); if (lbl) btn.setAttribute('aria-label', lbl);
    if (sel.id) { btn.dataset.for = sel.id; }

    function sync() {
      var o = sel.options[sel.selectedIndex];
      label.textContent = o ? o.textContent : '';
      btn.disabled = sel.disabled;
    }
    Object.defineProperty(sel, 'value', { configurable: true, get: function () { return selDesc.get.call(sel); }, set: function (v) { selDesc.set.call(sel, v); sync(); } });
    new MutationObserver(sync).observe(sel, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    sync();

    function open() {
      closeMenu();
      var sheet = innerWidth < 720;
      var menu = h('div.sel-menu' + (sheet ? '.sheet' : ''), { role: 'listbox', tabindex: -1 });
      var items = [];
      function addOpt(o) {
        var on = o.index === sel.selectedIndex;
        var it = h('button.sel-item' + (on ? '.on' : ''), { type: 'button', role: 'option', 'aria-selected': String(on), disabled: o.disabled, onclick: function () {
          selDesc.set.call(sel, o.value); sync(); closeMenu(); sel.dispatchEvent(new Event('change', { bubbles: true })); sel.dispatchEvent(new Event('input', { bubbles: true })); btn.focus();
        } }, h('span.sel-check', { text: on ? '✓' : '' }), h('span.sel-text', { text: o.textContent }));
        items.push(it); menu.appendChild(it); return it;
      }
      Array.prototype.forEach.call(sel.children, function (c) {
        if (c.tagName === 'OPTGROUP') { menu.appendChild(h('div.sel-group', { text: c.label })); Array.prototype.forEach.call(c.children, addOpt); }
        else addOpt(c);
      });
      var host = sel.closest('dialog') || document.body, back = null;
      if (sheet) { back = h('div.sel-back', { onclick: closeMenu }); host.appendChild(back); }
      host.appendChild(menu);
      if (!sheet) {
        var r = btn.getBoundingClientRect(), w = Math.max(r.width, 220);
        menu.style.minWidth = w + 'px';
        var below = innerHeight - r.bottom - 12, above = r.top - 12, up = below < 240 && above > below;
        menu.style.maxHeight = Math.min(up ? above : below, 420) + 'px';
        menu.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
        if (up) menu.style.bottom = (innerHeight - r.top + 6) + 'px'; else menu.style.top = (r.bottom + 6) + 'px';
      }
      var cur = items[sel.selectedIndex] || items[0]; if (cur) { cur.scrollIntoView({ block: 'center' }); }
      var typed = '', tt = 0;
      var m = openMenu = { menu: menu, back: back, btn: btn,
        onKey: function (e) {
          var idx = items.indexOf(document.activeElement);
          if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(); btn.focus(); }
          else if (e.key === 'ArrowDown') { e.preventDefault(); (items[Math.min(items.length - 1, idx + 1)] || items[0]).focus(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); (items[Math.max(0, idx - 1)] || items[0]).focus(); }
          else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
          else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
          else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
            clearTimeout(tt); typed += e.key.toLowerCase(); tt = setTimeout(function () { typed = ''; }, 700);
            var f = items.filter(function (i) { return i.textContent.replace('✓', '').trim().toLowerCase().indexOf(typed) === 0; })[0]; if (f) f.focus();
          }
        },
        onOut: function (e) { if (!menu.contains(e.target) && !btn.contains(e.target)) closeMenu(); },
        onScroll: function (e) { if (!menu.contains(e.target)) closeMenu(); } };
      document.addEventListener('keydown', m.onKey, true); document.addEventListener('pointerdown', m.onOut, true);
      window.addEventListener('resize', closeMenu); if (!sheet) window.addEventListener('scroll', m.onScroll, true);
      btn.setAttribute('aria-expanded', 'true'); (cur || menu).focus({ preventScroll: true });
    }
    btn.addEventListener('click', function () { if (openMenu && openMenu.btn === btn) closeMenu(); else open(); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
  }

  function paint(r) {
    var min = parseFloat(r.min || 0), max = parseFloat(r.max || 100), v = parseFloat(rngDesc.get.call(r));
    r.style.setProperty('--p', (max > min ? ((v - min) / (max - min)) * 100 : 0) + '%');
  }
  function enhanceRange(r) {
    if (r._ts) return; r._ts = true;
    Object.defineProperty(r, 'value', { configurable: true, get: function () { return rngDesc.get.call(r); }, set: function (v) { rngDesc.set.call(r, v); paint(r); } });
    r.addEventListener('input', function () { paint(r); });
    new MutationObserver(function () { paint(r); }).observe(r, { attributes: true, attributeFilter: ['min', 'max', 'value'] });
    paint(r);
  }

  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    if (root.tagName === 'SELECT') enhanceSelect(root); else if (root.tagName === 'INPUT' && root.type === 'range') enhanceRange(root);
    if (root.querySelectorAll) {
      Array.prototype.forEach.call(root.querySelectorAll('select'), enhanceSelect);
      Array.prototype.forEach.call(root.querySelectorAll('input[type=range]'), enhanceRange);
    }
  }
  ui.enhanceControls = function () {
    scan(document.body);
    new MutationObserver(function (list) { list.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, scan); }); }).observe(document.body, { childList: true, subtree: true });
  };
})();

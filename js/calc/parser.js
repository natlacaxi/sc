/* Analyseur d'expressions : texte → arbre → valeur.
   Syntaxe : + − × ÷ ^ ! % (pourcentage), mod, parenthèses, multiplication implicite (2π, 3(4+1)),
   fonctions (sin, ln, sqrt, ncr…), constantes (π, e, c, h…), variables (x = 3), 0x1F, 0b101, 0o17, notation 1,5e-3. */
(function () {
  'use strict';
  var TS = globalThis.TS;

  function perr(msg, pos) { var e = new Error(msg); e.pos = pos; return e; }

  function normalize(s) {
    return String(s)
      .replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-')
      .replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/√\s*/g, 'sqrt ').replace(/π/g, 'pi').replace(/τ/g, 'tau').replace(/φ/g, 'phi')
      .replace(/∞/g, 'inf').replace(/\*\*/g, '^').replace(/[  ]/g, ' ');
  }

  function tokenize(src) {
    var s = normalize(src), i = 0, n = s.length, out = [], stack = [], m, c;
    while (i < n) {
      c = s[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      var rest = s.slice(i);
      if ((m = /^0[xX][0-9a-fA-F]+/.exec(rest))) { out.push({ t: 'num', v: parseInt(m[0], 16), p: i }); i += m[0].length; continue; }
      if ((m = /^0[bB][01]+/.exec(rest))) { out.push({ t: 'num', v: parseInt(m[0].slice(2), 2), p: i }); i += m[0].length; continue; }
      if ((m = /^0[oO][0-7]+/.exec(rest))) { out.push({ t: 'num', v: parseInt(m[0].slice(2), 8), p: i }); i += m[0].length; continue; }
      if ((m = /^(?:\d+(?:[.,]\d+)?|[.,]\d+)(?:[eE][+-]?\d+)?/.exec(rest)) && !(m[0][0] === ',' )) {
        var txt = m[0];
        // virgule : décimale seulement hors appel de fonction
        if (txt.indexOf(',') >= 0 && stack[stack.length - 1] === 'f') {
          var k = txt.indexOf(','); txt = txt.slice(0, k);
        }
        out.push({ t: 'num', v: parseFloat(txt.replace(',', '.')), p: i }); i += txt.length; continue;
      }
      if ((m = /^[A-Za-z_À-ɏͰ-Ͽ][A-Za-z0-9_À-ɏͰ-Ͽ]*/.exec(rest))) {
        out.push({ t: 'id', v: m[0], p: i }); i += m[0].length; continue;
      }
      if (c === '(') {
        var prev = out[out.length - 1];
        stack.push(prev && prev.t === 'id' && TS.CalcFn.table[prev.v.toLowerCase()] ? 'f' : 'g');
        out.push({ t: '(', p: i }); i++; continue;
      }
      if (c === ')') { stack.pop(); out.push({ t: ')', p: i }); i++; continue; }
      if (c === ';' || c === ',') { out.push({ t: ',', p: i }); i++; continue; }
      if ('+-*/^!%'.indexOf(c) >= 0) { out.push({ t: c, p: i }); i++; continue; }
      throw perr('Caractère inattendu : « ' + c + ' »', i);
    }
    return out;
  }

  function parse(src) {
    var tk = tokenize(src), pos = 0;
    function peek() { return tk[pos]; }
    function eat(t) { var x = tk[pos]; if (!x || x.t !== t) throw perr('« ' + t + ' » attendu', x ? x.p : src.length); pos++; return x; }
    function startsPrimary(t) { return t && (t.t === 'num' || t.t === 'id' || t.t === '('); }

    function additive() {
      var l = term(), t;
      while ((t = peek()) && (t.t === '+' || t.t === '-')) { pos++; l = { k: 'bin', op: t.t, l: l, r: term() }; }
      return l;
    }
    function term() {
      var l = unary(), t;
      for (;;) {
        t = peek();
        if (t && (t.t === '*' || t.t === '/')) { pos++; l = { k: 'bin', op: t.t, l: l, r: unary() }; }
        else if (t && t.t === 'id' && t.v.toLowerCase() === 'mod') { pos++; l = { k: 'bin', op: 'mod', l: l, r: unary() }; }
        else if (startsPrimary(t)) { l = { k: 'bin', op: '*', l: l, r: unary() }; }
        else break;
      }
      return l;
    }
    function unary() {
      var t = peek();
      if (t && t.t === '-') { pos++; return { k: 'neg', e: unary() }; }
      if (t && t.t === '+') { pos++; return unary(); }
      return power();
    }
    function power() {
      var b = postfix(), t = peek();
      if (t && t.t === '^') { pos++; return { k: 'bin', op: '^', l: b, r: unary() }; }
      return b;
    }
    function postfix() {
      var e = primary(), t;
      while ((t = peek()) && (t.t === '!' || t.t === '%')) {
        if (t.t === '%' && startsPrimary(tk[pos + 1])) break;   // « 7 % 3 » n'est pas un pourcentage
        pos++; e = t.t === '!' ? { k: 'fact', e: e } : { k: 'pct', e: e };
      }
      return e;
    }
    function primary() {
      var t = peek();
      if (!t) throw perr("Expression incomplète", src.length);
      if (t.t === 'num') { pos++; return { k: 'num', v: t.v }; }
      if (t.t === '(') {
        pos++; var e = additive(); eat(')'); return e;
      }
      if (t.t === 'id') {
        pos++;
        var name = t.v, low = name.toLowerCase();
        var nx = peek();
        if (TS.CalcFn.table[low]) {
          if (nx && nx.t === '(') {
            pos++; var args = [];
            if (peek() && peek().t === ')') { pos++; return { k: 'call', f: low, a: args, p: t.p }; }
            args.push(additive());
            while (peek() && peek().t === ',') { pos++; args.push(additive()); }
            eat(')');
            return { k: 'call', f: low, a: args, p: t.p };
          }
          if (startsPrimary(nx) || (nx && nx.t === '-')) return { k: 'call', f: low, a: [unary()], p: t.p };  // sin 30
          return { k: 'call', f: low, a: [], p: t.p };
        }
        return { k: 'var', n: name, p: t.p };
      }
      throw perr('Symbole inattendu', t.p);
    }

    if (!tk.length) throw perr('Expression vide', 0);
    var tree = additive();
    if (pos < tk.length) throw perr('Symbole inattendu', tk[pos].p);
    return tree;
  }

  function lookup(name, ctx) {
    if (ctx.vars && Object.prototype.hasOwnProperty.call(ctx.vars, name)) return ctx.vars[name];
    var C = TS.Const.byId;
    if (Object.prototype.hasOwnProperty.call(C, name)) return C[name].value;
    var low = name.toLowerCase();
    if (low === 'inf' || low === 'infini') return Infinity;
    if (Object.prototype.hasOwnProperty.call(C, low)) return C[low].value;
    throw new Error('Variable ou constante inconnue : « ' + name + ' »');
  }

  function evalNode(n, ctx) {
    switch (n.k) {
      case 'num': return n.v;
      case 'var': return lookup(n.n, ctx);
      case 'neg': return -evalNode(n.e, ctx);
      case 'fact': var f = evalNode(n.e, ctx); return TS.CalcFn.fact(f);
      case 'pct': return evalNode(n.e, ctx) / 100;
      case 'call':
        var fn = TS.CalcFn.table[n.f];
        var args = n.a.map(function (a) { return evalNode(a, ctx); });
        if (!args.length && ['rand'].indexOf(n.f) < 0) throw new Error('« ' + n.f + ' » attend un argument');
        return fn(args, ctx);
      case 'bin':
        var a, b;
        if ((n.op === '+' || n.op === '-') && n.r.k === 'pct') {          // 200 + 10 % = 220
          a = evalNode(n.l, ctx); b = evalNode(n.r.e, ctx) / 100;
          return n.op === '+' ? a * (1 + b) : a * (1 - b);
        }
        a = evalNode(n.l, ctx); b = evalNode(n.r, ctx);
        switch (n.op) {
          case '+': return a + b;
          case '-': return a - b;
          case '*': return a * b;
          case '/': if (b === 0) throw new Error('Division par zéro'); return a / b;
          case '^': return Math.pow(a, b);
          case 'mod': return ((a % b) + b) % b;
        }
    }
    throw new Error('Nœud inconnu');
  }

  TS.Parser = { parse: parse, tokenize: tokenize, evalTree: evalNode,
    evaluate: function (src, ctx) { return evalNode(parse(src), ctx || {}); } };
})();

#!/usr/bin/env python3
"""TalcoScientis — convertisseur en ligne de commande (Python).

  python3 tsconv.py 12 km mi
  python3 tsconv.py 100 degC degF
  python3 tsconv.py 90 km/h m/s
  python3 tsconv.py --search cheval
"""
import os
import re
import sys
import unicodedata

HERE = os.path.dirname(os.path.abspath(__file__))
TSV = os.path.join(HERE, "..", "data", "units.tsv")

SI = {"Q": 30, "R": 27, "Y": 24, "Z": 21, "E": 18, "P": 15, "T": 12, "G": 9, "M": 6, "k": 3, "h": 2, "da": 1,
      "d": -1, "c": -2, "m": -3, "u": -6, "µ": -6, "μ": -6, "n": -9, "p": -12, "f": -15, "a": -18, "z": -21, "y": -24, "r": -27, "q": -30}
BIN = {"Ki": 10, "Mi": 20, "Gi": 30, "Ti": 40, "Pi": 50, "Ei": 60, "Zi": 70, "Yi": 80}


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    return "".join(c for c in s if unicodedata.category(c) != "Mn").replace("·", "*").replace(" ", "")


class Unit:
    __slots__ = ("id", "symbol", "names", "factor", "offset", "dim", "quantity", "prefixable", "binary")


def load():
    units = {}
    with open(TSV, encoding="utf-8") as f:
        for line in f:
            if line.startswith("#") or not line.strip():
                continue
            p = line.rstrip("\n").split("\t")
            u = Unit()
            u.id, u.symbol, u.names = p[0], p[1], p[2].split("|")
            u.factor, u.offset = float(p[3]), float(p[4])
            u.dim = tuple(int(x) for x in p[5].split(","))
            u.quantity, u.prefixable, u.binary = p[6], p[7] == "1", p[8] == "1"
            units[u.id] = u
    return units


UNITS = load()
INDEX = {}
for _u in UNITS.values():
    for _k in [_u.id, _u.symbol] + _u.names:
        INDEX.setdefault(norm(_k), _u)
# symboles sensibles à la casse (m / M, Pa / pa…) : on garde aussi la forme exacte
EXACT = {}
for _u in UNITS.values():
    EXACT.setdefault(_u.symbol, _u)
    EXACT.setdefault(_u.id, _u)


def find_atom(tok):
    """Retourne (unité, exposant de 10 du préfixe, base 10 ou 2) pour 'km', 'MiB', 'gramme'…"""
    if tok in EXACT:
        return EXACT[tok], 0, 10
    if tok in INDEX or norm(tok) in INDEX:
        return INDEX.get(tok) or INDEX[norm(tok)], 0, 10
    if ":" in tok:  # forme identifiant : k:m
        pre, base = tok.split(":", 1)
        u = UNITS.get(base)
        if u and pre in SI and u.prefixable:
            return u, SI[pre], 10
        if u and pre in BIN and u.binary:
            return u, BIN[pre], 2
    for pre in sorted(list(BIN) + list(SI), key=len, reverse=True):
        if tok.startswith(pre) and len(tok) > len(pre):
            rest = tok[len(pre):]
            u = EXACT.get(rest) or INDEX.get(norm(rest))
            if not u:
                continue
            if pre in BIN and u.binary:
                return u, BIN[pre], 2
            if pre in SI and u.prefixable:
                return u, SI[pre], 10
    raise ValueError("unité inconnue : %r" % tok)


def parse(expr):
    """Retourne (facteur_SI, décalage, dimension) d'une expression : km/h, N*m, m^2, 1/s, kg·m²/s²…"""
    e = expr.strip().replace("·", "*").replace("⋅", "*").replace("²", "^2").replace("³", "^3").replace(" ", "")
    num, _, den = e.partition("/")
    dim = [0] * 9
    factor, offset = 1.0, 0.0
    atoms = 0
    for part, sign in ((num, 1), (den, -1)):
        if not part or part == "1":
            continue
        for tok in part.split("*"):
            m = re.fullmatch(r"(.+?)\^(-?\d+)", tok)
            exp = 1
            if m:
                tok, exp = m.group(1), int(m.group(2))
            exp *= sign
            u, pe, pb = find_atom(tok)
            mult = (10.0 ** pe if pb == 10 else 2.0 ** pe)
            factor *= (u.factor * mult) ** exp
            dim = [a + b * exp for a, b in zip(dim, u.dim)]
            atoms += 1
            if u.offset and atoms == 1 and exp == 1 and not den and "*" not in part:
                offset = u.offset
    if offset and atoms != 1:
        raise ValueError("une échelle à décalage (°C, °F…) ne peut pas être composée")
    return factor, offset, tuple(dim)


def convert(value, src, dst):
    f1, o1, d1 = parse(src)
    f2, o2, d2 = parse(dst)
    if d1 != d2:
        raise ValueError("dimensions incompatibles : %s et %s" % (src, dst))
    return (value * f1 + o1 - o2) / f2


def search(q, limit=15):
    nq = norm(q)
    out = []
    for u in UNITS.values():
        keys = [norm(u.id), norm(u.symbol)] + [norm(n) for n in u.names]
        if nq in keys:
            out.append((0, u))
        elif any(nq in k for k in keys):
            out.append((1, u))
    out.sort(key=lambda t: (t[0], len(t[1].id)))
    return [u for _, u in out[:limit]]


def fmt(x):
    if x == 0:
        return "0"
    a = abs(x)
    return ("%.10g" % x) if 1e-4 <= a < 1e12 else ("%.10e" % x)


def main(argv):
    if len(argv) >= 2 and argv[0] == "--search":
        for u in search(" ".join(argv[1:])):
            print("%-14s %-8s %s  [%s]" % (u.id, u.symbol, u.names[0], u.quantity))
        return 0
    if len(argv) != 3:
        print(__doc__)
        return 2
    try:
        v = float(argv[0].replace(",", "."))
        r = convert(v, argv[1], argv[2])
    except ValueError as err:
        print("Erreur :", err, file=sys.stderr)
        return 1
    print("%s %s = %s %s" % (fmt(v), argv[1], fmt(r), argv[2]))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

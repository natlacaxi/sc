/* Magnétisme */
(function () {
  var Q = TS.Units.quantity;
  Q("mflux", {
    name: "Flux magnétique", dim: "M L2 T-2 I-1", domain: "elec", si: "Wb",
    desc: "Flux du champ magnétique à travers une surface.",
    extra: ["V*s", "T*m^2"],
    rows: [
      ["Wb", "weber", "Wb", 1, "1 V·s = 1 T·m² ; unité SI.", "cp[m,µ,n,k]"],
      ["Mx", "maxwell|ligne magnétique", "Mx", 1e-8, "Unité CGS : 1 G·cm².", "p[k,M]"],
      ["phi0", "quantum de flux magnétique", "Φ₀", 2.067833848e-15, "h/2e : flux quantifié dans un supraconducteur.", ""]
    ]
  });
  Q("bfield", {
    name: "Induction magnétique", dim: "M T-2 I-1", domain: "elec", si: "T",
    desc: "Densité de flux magnétique (champ B). Champ terrestre ≈ 50 µT ; IRM : 1,5 à 3 T.",
    extra: ["Wb/m^2", "V*s/m^2", "N/A*m"],
    rows: [
      ["T", "tesla", "T", 1, "1 Wb/m² ; unité SI de champ magnétique.", "cp[m,µ,n,p,k]"],
      ["Gs", "gauss|G", "G", 1e-4, "Unité CGS : 10⁻⁴ T.", "cp[m,k]"],
      ["gamma", "gamma (magnétisme)", "γ", 1e-9, "1 nT ; géomagnétisme.", ""],
      ["B_earth", "champ magnétique terrestre (moyen)", "B⊕", 5e-5, "≈ 50 µT à la surface.", ""]
    ]
  });
  Q("hfield", {
    name: "Excitation magnétique (champ H)", dim: "I L-1", domain: "elec", si: "A/m",
    desc: "Champ magnétique H, lié à B par la perméabilité du milieu.",
    extra: ["A/m", "k:A/m", "A/c:m", "A/in", "At/m", "At/in"],
    rows: [
      ["Oe", "œrsted|oersted|Oe", "Oe", 1000 / (4 * Math.PI), "Unité CGS : 1 Oe = 1 000/(4π) A/m ≈ 79,58 A/m.", "cp[m,k]"]
    ]
  });
})();

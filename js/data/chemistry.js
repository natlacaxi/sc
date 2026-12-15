/* Chimie */
(function () {
  var Q = TS.Units.quantity;
  Q("amount", {
    name: "Quantité de matière", dim: "N", domain: "chim", si: "mol",
    desc: "Nombre d'entités élémentaires : 1 mol = 6,022 140 76 × 10²³ entités.",
    rows: [
      ["mol", "mole|mol", "mol", 1, "Unité SI : fixée par la constante d'Avogadro.", "cp[k,m,µ,n,p]"],
      ["lbmol", "livre-mole|lb-mol|pound-mole", "lbmol", 453.59237, "453,592 mol ; génie chimique anglo-saxon.", ""],
      ["entity", "entité élémentaire|particule", "ent.", 1 / 6.02214076e23, "Un atome, une molécule, un ion…", ""],
      ["dozen_mol", "douzaine de moles", "dz mol", 12, "12 mol.", ""]
    ]
  });
  Q("molarity", {
    name: "Concentration molaire", dim: "N L-3", domain: "chim", si: "mol/m³",
    desc: "Moles de soluté par volume de solution.",
    extra: ["mol/m^3", "mol/L", "m:mol/L", "µ:mol/L", "n:mol/L", "k:mol/m^3", "mol/c:m^3", "m:mol/m^3"],
    rows: [
      ["Mmol", "molaire|mol par litre|M", "M", 1000, "1 mol/L ; sigle courant de concentration molaire.", "cp[m,µ,n,p]"],
      ["pH", "pH (concentration en ions H₃O⁺)|ph", "pH", 1, "pH = −log₁₀[H₃O⁺] : plus il est bas, plus c'est acide. (neutre = 7)", "c", 0,
        [function (ph) { return 1000 * Math.pow(10, -ph); }, function (c) { return -Math.log10(c / 1000); }]],
      ["pOH", "pOH (concentration en ions HO⁻)", "pOH", 1, "pOH = −log₁₀[HO⁻] ; pH + pOH = 14 à 25 °C.", "", 0,
        [function (p) { return 1000 * Math.pow(10, -p); }, function (c) { return -Math.log10(c / 1000); }]]
    ]
  });
  Q("molarmass", {
    name: "Masse molaire", dim: "M N-1", domain: "chim", si: "kg/mol",
    desc: "Masse d'une mole de substance : numériquement égale à la masse atomique/moléculaire en daltons.",
    extra: ["g/mol", "k:g/mol", "lb/lbmol", "k:g/k:mol", "m:g/m:mol"],
    rows: []
  });
  Q("catalytic", {
    name: "Activité catalytique", dim: "N T-1", domain: "chim", si: "kat",
    desc: "Vitesse de transformation d'un substrat par un catalyseur ou une enzyme.",
    extra: ["mol/s", "µ:mol/min", "m:mol/s", "mol/min"],
    rows: [
      ["kat", "katal|kat", "kat", 1, "1 mol/s ; unité SI.", "cp[m,µ,n,k]"],
      ["enzU", "unité enzymatique|U (enzyme)", "U", 1e-6 / 60, "1 µmol/min ≈ 16,67 nkat.", "cp[m,k]"]
    ]
  });
})();

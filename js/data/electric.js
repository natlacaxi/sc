/* Électricité */
(function () {
  var Q = TS.Units.quantity;
  Q("current", {
    name: "Courant électrique", dim: "I", domain: "elec", si: "A",
    desc: "Débit de charge électrique ; l'ampère est une unité de base du SI.",
    rows: [
      ["A", "ampère|ampere|amp", "A", 1, "Unité SI : 1 C/s ; fixée par la charge élémentaire.", "cp[k,m,µ,n,p]"],
      ["abA", "abampère|biot|Bi", "abA", 10, "Unité CGS-EMU : 10 A.", ""],
      ["statA", "statampère|statampere", "statA", 3.33564095198e-10, "Unité CGS-ESU.", ""],
      ["At", "ampère-tour|ampere-turn", "At", 1, "Force magnétomotrice d'un bobinage.", ""],
      ["Gb", "gilbert|Gb", "Gb", 10 / (4 * Math.PI), "Unité CGS de force magnétomotrice.", ""]
    ]
  });
  Q("charge", {
    name: "Charge électrique", dim: "I T", domain: "elec", si: "C",
    desc: "Quantité d'électricité ; capacité d'une batterie (A·h).",
    extra: ["A*s", "A*h", "m:A*h", "k:A*h"],
    rows: [
      ["C", "coulomb", "C", 1, "1 A·s ; unité SI de charge.", "cp[m,µ,n,p,k]"],
      ["Ah", "ampère-heure|ampere-hour|Ah", "Ah", 3600, "Capacité de batterie : 1 Ah = 3 600 C.", "cp[m,k]"],
      ["e", "charge élémentaire|e", "e", 1.602176634e-19, "Charge du proton : 1,602 176 634 × 10⁻¹⁹ C exactement.", ""],
      ["faraday", "faraday|constante de Faraday", "Fd", 96485.33212, "Charge d'une mole d'électrons.", ""],
      ["abC", "abcoulomb", "abC", 10, "Unité CGS-EMU.", ""],
      ["statC", "statcoulomb|franklin|Fr", "Fr", 3.33564095198e-10, "Unité CGS-ESU.", ""]
    ]
  });
  Q("voltage", {
    name: "Tension électrique", dim: "M L2 T-3 I-1", domain: "elec", si: "V",
    desc: "Différence de potentiel électrique.",
    rows: [
      ["V", "volt", "V", 1, "1 W/A ; unité SI de tension.", "cp[k,M,m,µ,n]"],
      ["abV", "abvolt", "abV", 1e-8, "Unité CGS-EMU.", ""],
      ["statV", "statvolt", "statV", 299.792458, "Unité CGS-ESU.", ""],
      ["dBV", "décibel-volt|dBV", "dBV", 1, "Niveau relatif à 1 V (amplitude) : U = 10^(L/20) V.", "", 0,
        [function (l) { return Math.pow(10, l / 20); }, function (u) { return 20 * Math.log10(u); }]],
      ["dBu", "décibel-unloaded|dBu", "dBu", 1, "Niveau audio pro relatif à 0,7746 V.", "", 0,
        [function (l) { return 0.7745966692414834 * Math.pow(10, l / 20); }, function (u) { return 20 * Math.log10(u / 0.7745966692414834); }]],
      ["dBmV", "décibel-millivolt|dBmV", "dBmV", 1, "Niveau relatif à 1 mV ; câble TV.", "", 0,
        [function (l) { return 1e-3 * Math.pow(10, l / 20); }, function (u) { return 20 * Math.log10(u / 1e-3); }]],
      ["dBuV", "décibel-microvolt|dBµV", "dBµV", 1, "Niveau relatif à 1 µV ; mesures CEM.", "", 0,
        [function (l) { return 1e-6 * Math.pow(10, l / 20); }, function (u) { return 20 * Math.log10(u / 1e-6); }]]
    ]
  });
  Q("resistance", {
    name: "Résistance électrique", dim: "M L2 T-3 I-2", domain: "elec", si: "Ω",
    desc: "Opposition au passage du courant (loi d'Ohm : U = R·I).",
    rows: [
      ["ohm", "ohm|Ω", "Ω", 1, "1 V/A ; unité SI de résistance.", "cp[m,k,M,G,µ]"],
      ["abohm", "abohm", "abΩ", 1e-9, "Unité CGS-EMU.", ""],
      ["statohm", "statohm", "statΩ", 8.9875517923e11, "Unité CGS-ESU.", ""],
      ["R_K", "constante de von Klitzing", "R_K", 25812.80745, "h/e² : quantum de résistance de l'effet Hall quantique.", ""],
      ["Z0", "impédance du vide", "Z₀", 376.730313668, "Impédance caractéristique de l'espace libre.", ""]
    ]
  });
  Q("conductance", {
    name: "Conductance électrique", dim: "M-1 L-2 T3 I2", domain: "elec", si: "S",
    desc: "Inverse de la résistance.",
    rows: [
      ["S", "siemens|mho|℧", "S", 1, "1 A/V = 1 Ω⁻¹ ; aussi appelé mho.", "cp[m,µ,k,n]"],
      ["abS", "absiemens", "abS", 1e9, "Unité CGS-EMU.", ""],
      ["statS", "statsiemens", "statS", 1.11265005605e-12, "Unité CGS-ESU.", ""],
      ["G0", "quantum de conductance", "G₀", 7.748091729e-5, "2e²/h ; conductance quantifiée.", ""]
    ]
  });
  Q("capacitance", {
    name: "Capacité électrique", dim: "M-1 L-2 T4 I2", domain: "elec", si: "F",
    desc: "Charge stockée par volt appliqué.",
    rows: [
      ["farad", "farad", "F", 1, "1 C/V ; unité SI de capacité.", "cp[m,µ,n,p,f,k]"],
      ["abF", "abfarad", "abF", 1e9, "Unité CGS-EMU.", ""],
      ["statF", "statfarad|centimètre (capacité CGS)", "statF", 1.11265005605e-12, "Unité CGS-ESU ≈ 1,11 pF.", ""],
      ["jar", "jarre (capacité)|jar", "jar", 1.11265e-9, "Ancienne unité ≈ 1 nF.", ""]
    ]
  });
  Q("inductance", {
    name: "Inductance", dim: "M L2 T-2 I-2", domain: "elec", si: "H",
    desc: "Flux magnétique par ampère.",
    rows: [
      ["henry", "henry", "H", 1, "1 Wb/A ; unité SI d'inductance.", "cp[m,µ,n,p,k]"],
      ["abH", "abhenry", "abH", 1e-9, "Unité CGS-EMU : 1 nH.", ""],
      ["statH", "stathenry", "statH", 8.9875517923e11, "Unité CGS-ESU.", ""]
    ]
  });
  Q("resistivity", {
    name: "Résistivité électrique", dim: "M L3 T-3 I-2", domain: "elec", si: "Ω·m",
    desc: "Résistance spécifique d'un matériau (cuivre ≈ 1,7 × 10⁻⁸ Ω·m).",
    extra: ["ohm*m", "ohm*c:m", "µ:ohm*c:m", "ohm*m:m^2/m", "ohm*in", "ohm*ft"],
    rows: [
      ["ohm_mm2_m", "ohm millimètre carré par mètre|Ω·mm²/m", "Ω·mm²/m", 1e-6, "Câblerie : 1 Ω·mm²/m = 1 µΩ·m.", "c"],
      ["cmil_ft", "ohm circular mil par pied", "Ω·cmil/ft", 1.6624261e-9, "Fils américains (AWG).", ""]
    ]
  });
  Q("conductivity", {
    name: "Conductivité électrique", dim: "M-1 L-3 T3 I2", domain: "elec", si: "S/m",
    desc: "Inverse de la résistivité (cuivre ≈ 5,96 × 10⁷ S/m).",
    extra: ["S/m", "S/c:m", "m:S/c:m", "µ:S/c:m", "m:S/m", "k:S/m", "M:S/m"],
    rows: [
      ["iacs", "% IACS (cuivre recuit)|IACS", "%IACS", 5.8e5, "Conductivité relative au cuivre recuit international (100 % = 58 MS/m).", "c"]
    ]
  });
  Q("efield", {
    name: "Champ électrique", dim: "M L T-3 I-1", domain: "elec", si: "V/m",
    desc: "Force électrique par unité de charge.",
    extra: ["V/m", "k:V/m", "V/c:m", "k:V/c:m", "M:V/m", "m:V/m", "µ:V/m", "V/m:m", "V/in"],
    rows: [
      ["statV_cm", "statvolt par centimètre", "statV/cm", 29979.2458, "Unité CGS-ESU.", ""],
      ["dBuVm", "décibel-microvolt par mètre|dBµV/m", "dBµV/m", 1, "Champ rayonné relatif à 1 µV/m ; CEM, antennes.", "c", 0,
        [function (l) { return 1e-6 * Math.pow(10, l / 20); }, function (e) { return 20 * Math.log10(e / 1e-6); }]]
    ]
  });
})();

/* Pression (et contrainte) — facteurs en pascals */
TS.Units.quantity("pressure", {
  name: "Pression", dim: "M L-1 T-2", domain: "mec", si: "Pa",
  desc: "Force par unité de surface ; aussi contrainte mécanique et densité d'énergie volumique.",
  extra: ["N/m^2", "N/c:m^2", "N/m:m^2", "kgf/c:m^2", "k:N/m^2"],
  rows: [
    ["Pa", "pascal", "Pa", 1, "1 N/m² ; unité SI de pression.", "cp[k,M,G,h,m]"],
    ["bar", "bar", "bar", 1e5, "100 000 Pa ≈ pression atmosphérique.", "cp[m]"],
    ["atm", "atmosphère normale|atmosphere|atm", "atm", 101325, "Pression atmosphérique standard : 101 325 Pa.", "c"],
    ["at", "atmosphère technique|kgf/cm²", "at", 98066.5, "1 kgf/cm².", ""],
    ["torr", "torr|Torr", "Torr", 101325 / 760, "1/760 d'atmosphère ≈ 133,32 Pa.", "cp[m]"],
    ["mmHg", "millimètre de mercure|mmHg", "mmHg", 133.322387415, "Pression artérielle ; baromètre.", "c"],
    ["cmHg", "centimètre de mercure|cmHg", "cmHg", 1333.22387415, "10 mmHg.", ""],
    ["inHg", "pouce de mercure|inHg", "inHg", 3386.389, "Baromètre aéronautique américain.", "c"],
    ["mmH2O", "millimètre d'eau|mmH2O|mm d'eau", "mmH₂O", 9.80665, "≈ 9,81 Pa (= 1 kgf/m²).", ""],
    ["cmH2O", "centimètre d'eau|cmH2O", "cmH₂O", 98.0665, "Respiration ; ventilation médicale.", ""],
    ["inH2O", "pouce d'eau|inH2O", "inH₂O", 249.08891, "Chauffage, ventilation (HVAC).", ""],
    ["ftH2O", "pied d'eau|ftH2O", "ftH₂O", 2989.0669, "12 pouces d'eau.", ""],
    ["psi", "livre par pouce carré|psi|lbf/in²", "psi", 6894.757293168, "Pneus, hydraulique anglo-saxonne.", "cp[k,M]"],
    ["psf", "livre par pied carré|psf", "psf", 47.88025898, "1/144 psi.", ""],
    ["ksi", "kilolivre par pouce carré|ksi", "ksi", 6894757.293168, "1 000 psi ; acier de construction.", ""],
    ["tsf", "tonne courte par pied carré|tsf", "tsf", 95760.518, "Mécanique des sols américaine.", ""],
    ["osi", "once par pouce carré|osi", "osi", 430.9223, "1/16 psi.", ""],
    ["barye", "barye|dyne par cm²", "Ba", 0.1, "Unité CGS : 1 dyn/cm².", "p[m]"],
    ["pieze", "pièze|pieze", "pz", 1000, "1 sn/m² ; unité MTS.", ""],
    ["dbspl", "décibel SPL (réf. 20 µPa)|dB SPL", "dB SPL", 1, "Niveau de pression acoustique : p = 20 µPa × 10^(L/20).", "c", 0,
      [function (l) { return 20e-6 * Math.pow(10, l / 20); }, function (p) { return 20 * Math.log10(p / 20e-6); }]]
  ]
});

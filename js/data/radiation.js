/* Radioactivité et dosimétrie */
(function () {
  var Q = TS.Units.quantity;
  Q("activity", {
    name: "Activité radioactive", dim: "T-1", domain: "rad", si: "Bq",
    desc: "Nombre de désintégrations par seconde d'une source radioactive.",
    rows: [
      ["Bq", "becquerel", "Bq", 1, "1 désintégration par seconde ; unité SI.", "cp[k,M,G,T,m]"],
      ["Ci", "curie", "Ci", 3.7e10, "Activité de 1 g de radium 226 : 3,7 × 10¹⁰ Bq.", "cp[m,µ,n,p,k]"],
      ["Rd", "rutherford|Rd", "Rd", 1e6, "10⁶ désintégrations par seconde.", ""],
      ["dpm", "désintégration par minute|dpm", "dpm", 1 / 60, "Comptage de laboratoire.", ""],
      ["dps", "désintégration par seconde|dps", "dps", 1, "Identique au becquerel.", ""]
    ]
  });
  Q("absdose", {
    name: "Dose absorbée", dim: "L2 T-2", domain: "rad", si: "Gy",
    desc: "Énergie déposée par kilogramme de matière irradiée (1 Gy = 1 J/kg).",
    rows: [
      ["Gy", "gray", "Gy", 1, "1 J/kg ; unité SI de dose absorbée.", "cp[m,µ,k]"],
      ["rad_dose", "rad (dose)", "rd", 0.01, "Unité CGS : 100 erg/g = 0,01 Gy.", "p[m]"],
      ["erg_g", "erg par gramme|erg/g", "erg/g", 1e-4, "1 rad = 100 erg/g.", ""]
    ]
  });
  Q("doseeq", {
    name: "Dose équivalente / efficace", dim: "L2 T-2", domain: "rad", si: "Sv",
    desc: "Dose absorbée pondérée par la nocivité du rayonnement et des tissus.",
    rows: [
      ["Sv", "sievert", "Sv", 1, "1 J/kg pondéré ; unité SI de dose équivalente.", "cp[m,µ,n,k]"],
      ["rem", "rem|röntgen equivalent man", "rem", 0.01, "100 rem = 1 Sv.", "cp[m]"],
      ["BED", "dose équivalente banane|banana equivalent dose", "BED", 1e-7, "≈ 0,1 µSv : dose reçue en mangeant une banane (potassium 40).", ""],
      ["flight_pc", "vol Paris–New York (dose moyenne)", "vol PNY", 5e-5, "≈ 50 µSv (rayonnement cosmique), ordre de grandeur.", ""],
      ["annual_nat", "irradiation naturelle annuelle moyenne (France)", "naturelle/an", 2.9e-3, "≈ 2,9 mSv/an en France.", ""]
    ]
  });
  Q("exposure", {
    name: "Exposition aux rayonnements", dim: "M-1 T I", domain: "rad", si: "C/kg",
    desc: "Charge produite par ionisation dans l'air par kilogramme.",
    extra: ["C/k:g", "m:C/k:g"],
    rows: [
      ["roentgen", "röntgen|roentgen", "R", 2.58e-4, "Exposition de 2,58 × 10⁻⁴ C/kg ; ionisation de l'air.", "cp[m,µ]"]
    ]
  });
})();

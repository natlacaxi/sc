/* Photométrie */
(function () {
  var Q = TS.Units.quantity, FT2 = 0.09290304;
  Q("luminous", {
    name: "Intensité lumineuse", dim: "J", domain: "lum", si: "cd",
    desc: "Flux lumineux par unité d'angle solide dans une direction.",
    rows: [
      ["cd", "candela", "cd", 1, "Unité SI de base : ≈ une bougie ordinaire.", "cp[m,k,µ]"],
      ["bougie", "bougie décimale|bougie", "bd", 1.02, "Ancienne unité française ≈ 1,02 cd.", ""],
      ["hefner", "bougie Hefner|Hefnerkerze", "HK", 0.903, "Étalon allemand ≈ 0,903 cd.", ""],
      ["carcel", "carcel", "carcel", 9.74, "Lampe à huile étalon (≈ 9,74 cd).", ""]
    ]
  });
  Q("lflux", {
    name: "Flux lumineux", dim: "J A2", domain: "lum", si: "lm",
    desc: "Puissance lumineuse perçue : une ampoule LED de 10 W ≈ 800 lm.",
    extra: ["cd*sr"],
    rows: [
      ["lm", "lumen", "lm", 1, "1 cd·sr ; unité SI de flux lumineux.", "cp[k,m]"]
    ]
  });
  Q("illum", {
    name: "Éclairement", dim: "J A2 L-2", domain: "lum", si: "lx",
    desc: "Flux lumineux reçu par unité de surface.",
    extra: ["lm/m^2", "lm/ft^2", "lm/c:m^2"],
    rows: [
      ["lx", "lux", "lx", 1, "1 lm/m² ; plein soleil ≈ 100 000 lx.", "cp[k,m]"],
      ["fc", "bougie-pied|footcandle|fc", "fc", 1 / FT2, "1 lm/ft² ≈ 10,764 lx.", "c"],
      ["phot", "phot|ph", "ph", 1e4, "1 lm/cm² = 10 000 lx.", "p[m]"],
      ["nox", "nox", "nx", 1e-3, "Vision nocturne.", ""]
    ]
  });
  Q("luminance", {
    name: "Luminance", dim: "J L-2", domain: "lum", si: "cd/m²",
    desc: "Intensité lumineuse par unité de surface apparente : écrans, ciel, lampes.",
    extra: ["cd/m^2", "cd/ft^2", "cd/c:m^2", "cd/in^2"],
    rows: [
      ["nit", "nit|nt", "nit", 1, "1 cd/m² ; luminosité des écrans.", "c"],
      ["stilb", "stilb|sb", "sb", 1e4, "1 cd/cm².", ""],
      ["apostilb", "apostilb|asb", "asb", 1 / Math.PI, "1/π cd/m².", ""],
      ["lambert", "lambert|La", "La", 1e4 / Math.PI, "10⁴/π cd/m².", ""],
      ["footlambert", "foot-lambert|fL", "fL", 1 / (Math.PI * FT2), "Cinéma : 1 fL ≈ 3,426 cd/m².", ""],
      ["skot", "skot", "skot", 1e-3 / Math.PI, "Vision scotopique.", ""],
      ["bril", "bril", "bril", 1e-7 / Math.PI, "10⁻¹¹ lambert.", ""]
    ]
  });
  Q("irradiance", {
    name: "Éclairement énergétique (flux surfacique)", dim: "M T-3", domain: "lum", si: "W/m²",
    desc: "Puissance par unité de surface : rayonnement solaire, chauffage.",
    extra: ["W/m^2", "k:W/m^2", "m:W/m^2", "W/c:m^2", "m:W/c:m^2", "btu_h/ft^2", "cal/c:m^2*min", "W/ft^2"],
    rows: [
      ["solar_const", "constante solaire", "S₀", 1361, "≈ 1 361 W/m² au sommet de l'atmosphère.", "c"],
      ["sun_peak", "ensoleillement standard (1 sun)", "1 sun", 1000, "Conditions standard des panneaux solaires : 1 000 W/m².", ""],
      ["langley_min", "langley par minute|Ly/min", "Ly/min", 697.8, "1 cal/(cm²·min).", ""],
      ["dBIL", "niveau d'intensité sonore (dB IL)|dB IL", "dB IL", 1, "I = 10⁻¹² W/m² × 10^(L/10) ; référence à 1 pW/m².", "c", 0,
        [function (l) { return 1e-12 * Math.pow(10, l / 10); }, function (i) { return 10 * Math.log10(i / 1e-12); }]]
    ]
  });
})();

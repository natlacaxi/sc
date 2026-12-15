/* Masse volumique, masse linéique, masse surfacique */
(function () {
  var Q = TS.Units.quantity;
  Q("density", {
    name: "Masse volumique", dim: "M L-3", domain: "mat", si: "kg/m³",
    desc: "Masse par unité de volume (eau ≈ 1 000 kg/m³). Inclut les concentrations massiques (mg/L).",
    extra: ["k:g/m^3", "g/c:m^3", "g/m:L", "k:g/L", "g/L", "m:g/L", "µ:g/m^3", "t/m^3", "lb/ft^3", "lb/gal_us", "lb/in^3", "oz/in^3", "slug/ft^3", "m:g/m^3", "µ:g/L", "n:g/L"],
    rows: [
      ["sg", "densité relative à l'eau|densité|specific gravity", "d", 1000, "Rapport à la masse volumique de l'eau (≈ 1 000 kg/m³) ; sans unité usuelle.", "c"],
      ["rho_air", "masse volumique de l'air (niveau mer)", "ρair", 1.225, "1,225 kg/m³ à 15 °C.", ""],
      ["api", "degré API|°API", "°API", 1, "Pétrole : d = 141,5/(131,5 + °API) ; plus c'est lourd, plus c'est bas.", "", 0,
        [function (a) { return 141.5 / (131.5 + a) * 999.016; }, function (r) { return 141.5 * 999.016 / r - 131.5; }]],
      ["baume", "degré Baumé (liquides plus denses que l'eau)|°Bé", "°Bé", 1, "d = 145/(145 − °Bé).", "", 0,
        [function (b) { return 145 / (145 - b) * 999.016; }, function (r) { return 145 - 145 * 999.016 / r; }]],
      ["ppmw", "ppm massique dans l'eau (mg/L)", "ppm(eau)", 0.001, "1 mg/L ≈ 1 ppm dans l'eau.", ""],
      ["ppbw", "ppb massique dans l'eau (µg/L)", "ppb(eau)", 1e-6, "1 µg/L ≈ 1 ppb dans l'eau.", ""]
    ]
  });
  Q("lindens", {
    name: "Masse linéique", dim: "M L-1", domain: "mat", si: "kg/m",
    desc: "Masse par unité de longueur : fils, câbles, textiles.",
    extra: ["k:g/m", "g/m", "lb/ft", "lb/yd", "oz/in", "k:g/k:m"],
    rows: [
      ["tex", "tex", "tex", 1e-6, "1 g pour 1 000 m de fil.", "cp[m,d,k]"],
      ["denier", "denier|den", "den", 1e-3 / 9000, "1 g pour 9 000 m ; bas et collants.", "c"],
      ["Nm_count", "numéro métrique (Nm)|Nm", "Nm(fil)", 1, "Nm = longueur en mètres de 1 g de fil (inverse de la masse linéique).", "", 0,
        [function (n) { return 1 / (1000 * n); }, function (b) { return 1 / (1000 * b); }]],
      ["Ne_count", "numéro anglais coton (Ne)|Ne", "Ne", 1, "Écheveaux de 840 yd par livre ; Ne 30 = 30 × 840 yd/lb.", "", 0,
        [function (n) { return 0.45359237 / (n * 840 * 0.9144); }, function (b) { return 0.45359237 / (b * 840 * 0.9144); }]],
      ["kgkm", "kilogramme par kilomètre|kg/km", "kg/km", 1e-3, "Câbles.", ""]
    ]
  });
  Q("surfdens", {
    name: "Masse surfacique (grammage)", dim: "M L-2", domain: "mat", si: "kg/m²",
    desc: "Masse par unité de surface : papier, tissu, isolants.",
    extra: ["k:g/m^2", "g/m^2", "oz/yd^2", "oz/ft^2", "lb/ft^2", "lb/yd^2", "g/c:m^2", "t/ha", "k:g/ha", "lb/acre"],
    rows: [
      ["gsm", "gramme par mètre carré|grammage|g/m²|gsm", "g/m²", 0.001, "80 g/m² : papier d'imprimante standard.", "c"],
      ["lb_bond", "livre papier bond (17×22 po, 500 f.)|lb bond", "lb bond", 0.00376, "1 lb bond ≈ 3,76 g/m².", ""],
      ["lb_text", "livre papier texte (25×38 po, 500 f.)|lb text", "lb text", 0.0014801, "1 lb text ≈ 1,48 g/m².", ""],
      ["lb_cover", "livre papier couverture (20×26 po, 500 f.)|lb cover", "lb cover", 0.002708, "1 lb cover ≈ 2,71 g/m².", ""],
      ["momme_s", "momme (soie)", "mm(soie)", 0.00434, "1 momme ≈ 4,34 g/m² : épaisseur de la soie.", ""]
    ]
  });
})();

/* Vitesse, accélération */
(function () {
  var Q = TS.Units.quantity;
  Q("speed", {
    name: "Vitesse", dim: "L T-1", domain: "mec", si: "m/s",
    desc: "Distance parcourue par unité de temps.",
    extra: ["m/s", "k:m/h", "mi/h", "ft/s", "k:m/s", "c:m/s", "m/min", "k:m/min", "in/s", "mi/s", "ft/min", "m:m/s", "µ:m/s", "m/h", "nmi/h"],
    rows: [
      ["kn", "nœud|noeud|knot|kt", "kn", 1852 / 3600, "1 mille marin par heure ≈ 0,514 m/s.", "c"],
      ["mach", "mach|nombre de Mach (niveau de la mer)", "Ma", 340.294, "Vitesse du son dans l'air à 15 °C, niveau de la mer.", "c"],
      ["c", "vitesse de la lumière|c|vitesse de la lumière dans le vide", "c", 299792458, "Constante universelle : exactement 299 792 458 m/s.", "c"],
      ["v_sound20", "vitesse du son (air, 20 °C)", "v_son", 343.2, "≈ 343 m/s ≈ 1 236 km/h.", ""],
      ["v_sound_w", "vitesse du son (eau douce)", "v_son(eau)", 1482, "≈ 1 482 m/s à 20 °C.", ""],
      ["v_esc", "vitesse de libération terrestre", "v_lib", 11186, "Vitesse pour s'arracher à l'attraction de la Terre.", ""],
      ["v_orb", "vitesse orbitale basse (Terre)", "v_orb", 7800, "≈ 7,8 km/s : vitesse de l'ISS.", ""],
      ["v_earth_orb", "vitesse orbitale de la Terre", "v⊕", 29780, "Vitesse moyenne autour du Soleil.", ""],
      ["furlong_fn", "furlong par quinzaine", "fur/qz", 201.168 / 1209600, "Unité humoristique : 1,66 × 10⁻⁴ m/s.", ""],
      ["beaufort", "force Beaufort|beaufort|échelle de Beaufort", "Bft", 1, "Échelle du vent de 0 à 12 : v ≈ 0,836·B^(3/2) m/s.", "", 0,
        [function (b) { return 0.836 * Math.pow(b, 1.5); }, function (v) { return Math.pow(v / 0.836, 2 / 3); }]]
    ]
  });
  Q("accel", {
    name: "Accélération", dim: "L T-2", domain: "mec", si: "m/s²",
    desc: "Variation de vitesse par unité de temps.",
    extra: ["m/s^2", "ft/s^2", "c:m/s^2", "k:m/h*s", "mi/h*s"],
    rows: [
      ["g0", "gravité standard|g|accélération normale de la pesanteur", "g₀", 9.80665, "Accélération normale de la pesanteur : 9,806 65 m/s² exactement.", "c"],
      ["gal", "gal|galilée|galileo", "Gal", 0.01, "1 cm/s² ; gravimétrie.", "cp[m]"],
      ["g_moon", "gravité lunaire", "g☾", 1.62, "≈ 1/6 de g.", ""],
      ["g_mars", "gravité martienne", "g♂", 3.72076, "≈ 38 % de g.", ""],
      ["g_venus", "gravité vénusienne", "g♀", 8.87, "≈ 90 % de g.", ""],
      ["g_jup", "gravité de Jupiter (nuages)", "g♃", 24.79, "≈ 2,5 g.", ""],
      ["g_sun", "gravité solaire (surface)", "g☉", 274, "≈ 28 g.", ""],
      ["eotvos_a", "accélération de Planck", "aP", 5.560816e51, "c / tP : l'accélération maximale théorique.", ""]
    ]
  });
})();

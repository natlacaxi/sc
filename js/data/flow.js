/* Viscosité, débits, consommation de carburant */
(function () {
  var Q = TS.Units.quantity;
  Q("viscosity", {
    name: "Viscosité dynamique", dim: "M L-1 T-1", domain: "mec", si: "Pa·s",
    desc: "Résistance d'un fluide à l'écoulement (miel ≫ eau ≫ air).",
    extra: ["m:Pa*s", "k:g/m*s", "lb/ft*s"],
    rows: [
      ["Pas", "pascal-seconde|pascal seconde|Pa·s", "Pa·s", 1, "1 N·s/m² ; eau à 20 °C ≈ 1 mPa·s.", "cp[m,µ]"],
      ["poise", "poise", "P", 0.1, "Unité CGS ; le centipoise (cP) vaut 1 mPa·s.", "cp[c,m]"],
      ["reyn", "reyn", "reyn", 6894.757293168, "1 lbf·s/in².", ""],
      ["slug_fts", "slug par pied-seconde", "slug/(ft·s)", 47.88025898, "Viscosité anglo-saxonne.", ""],
      ["pl", "poiseuille|Pl", "Pl", 1, "Ancien nom français du Pa·s.", ""]
    ]
  });
  Q("kinvisc", {
    name: "Viscosité cinématique", dim: "L2 T-1", domain: "mec", si: "m²/s",
    desc: "Viscosité dynamique divisée par la masse volumique ; aussi diffusivité.",
    extra: ["m^2/s", "c:m^2/s", "m:m^2/s", "ft^2/s", "in^2/s"],
    rows: [
      ["stokes", "stokes|St", "St", 1e-4, "1 cm²/s ; le centistokes (cSt) vaut 1 mm²/s.", "cp[c,m]"]
    ]
  });
  Q("volflow", {
    name: "Débit volumique", dim: "L3 T-1", domain: "mec", si: "m³/s",
    desc: "Volume écoulé par unité de temps.",
    extra: ["m^3/s", "m^3/h", "L/min", "L/s", "L/h", "m:L/min", "gal_us/min", "ft^3/min", "ft^3/s", "m^3/min"],
    rows: [
      ["gpm", "gallon par minute|gpm|GPM", "gpm", 0.003785411784 / 60, "Pompes et plomberie américaines.", "c"],
      ["cfm", "pied cube par minute|cfm|CFM", "cfm", 0.028316846592 / 60, "Ventilation, aspirateurs.", "c"],
      ["cusec", "cusec|pied cube par seconde", "cusec", 0.028316846592, "Hydrologie américaine.", ""],
      ["bpd", "baril par jour|bpd|barrel per day", "bpd", 0.158987294928 / 86400, "Production de pétrole.", "c"],
      ["mgd", "million de gallons par jour|MGD", "MGD", 1e6 * 0.003785411784 / 86400, "Distribution d'eau potable américaine.", ""],
      ["sverdrup", "sverdrup|Sv (océan)", "Sverdrup", 1e6, "10⁶ m³/s ; flux des courants marins.", ""]
    ]
  });
  Q("massflow", {
    name: "Débit massique", dim: "M T-1", domain: "mec", si: "kg/s",
    desc: "Masse écoulée par unité de temps.",
    extra: ["k:g/s", "k:g/h", "k:g/min", "g/s", "t/h", "lb/s", "lb/h", "lb/min"],
    rows: [
      ["tph", "tonne par heure|t/h", "t/h", 1000 / 3600, "Vrac, convoyeurs.", "c"],
      ["tpd", "tonne par jour|t/j", "t/j", 1000 / 86400, "Production industrielle.", ""],
      ["tpy", "tonne par an|t/an", "t/an", 1000 / 31557600, "Émissions annuelles.", ""],
      ["pph", "livre par heure|lb/h", "lb/h", 0.45359237 / 3600, "Débit de vapeur ou de carburant.", ""]
    ]
  });
  Q("fuel", {
    name: "Consommation de carburant (distance par volume)", dim: "L-2", domain: "mec", si: "m⁻²",
    desc: "Autonomie par volume de carburant. Attention : L/100 km est l'inverse de km/L (conversion non proportionnelle).",
    rows: [
      ["kmL", "kilomètre par litre|km/L", "km/L", 1e6, "Distance parcourue avec 1 L.", "c"],
      ["L100", "litre aux 100 km|L/100 km", "L/100km", 1, "Consommation européenne : 6 L/100 km ≈ 16,7 km/L.", "c", 0,
        [function (x) { return 1e8 / x; }, function (b) { return 1e8 / b; }]],
      ["mpg_us", "mile par gallon US|mpg", "mpg", 1609.344 / 0.003785411784, "Autonomie américaine.", "c"],
      ["mpg_uk", "mile par gallon impérial|mpg UK", "mpg(UK)", 1609.344 / 0.00454609, "Autonomie britannique.", ""],
      ["kmgal", "kilomètre par gallon US", "km/gal", 1000 / 0.003785411784, "", ""],
      ["Lkm", "litre par kilomètre|L/km", "L/km", 1, "Inverse de km/L ×1 000.", "", 0,
        [function (x) { return 1e6 / x; }, function (b) { return 1e6 / b; }]],
      ["gal100mi", "gallon US aux 100 miles|gal/100 mi", "gal/100mi", 1, "Format américain « consommation ».", "", 0,
        [function (x) { return 160934.4 / (x * 0.003785411784); }, function (b) { return 160934.4 / (b * 0.003785411784); }]]
    ]
  });
})();

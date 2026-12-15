/* Angle plan, angle solide, vitesse angulaire */
(function () {
  var Q = TS.Units.quantity, PI = Math.PI;
  Q("angle", {
    name: "Angle plan", dim: "A", domain: "geo", si: "rad",
    desc: "Ouverture entre deux demi-droites. Le radian est sans dimension, mais on le suit ici pour éviter les confusions.",
    extra: [],
    rows: [
      ["rad", "radian", "rad", 1, "Angle interceptant un arc égal au rayon ; 2π rad = un tour.", "cp[m,µ]"],
      ["deg", "degré|degree|degrés", "°", PI / 180, "1/360 de tour.", "c"],
      ["gon", "grade|gon|gradian", "gon", PI / 200, "1/400 de tour : l'angle droit vaut 100 gon.", "c"],
      ["arcmin", "minute d'arc|arcminute", "′", PI / 10800, "1/60 de degré.", "c"],
      ["arcsec", "seconde d'arc|arcsecond", "″", PI / 648000, "1/3 600 de degré ; en astronomie : mas = milliseconde d'arc.", "cp[m,µ]"],
      ["turn", "tour|révolution|turn", "tr", 2 * PI, "Un cercle complet : 360° = 2π rad.", "c"],
      ["quadrant", "quadrant|angle droit", "quad", PI / 2, "Un quart de tour : 90°.", ""],
      ["sextant", "sextant", "sext", PI / 3, "Un sixième de tour : 60°.", ""],
      ["octant", "octant", "oct", PI / 4, "Un huitième de tour : 45°.", ""],
      ["compass_pt", "point de compas|rhumb", "pt compas", 2 * PI / 32, "1/32 de tour : 11,25° (rose des vents).", ""],
      ["mil_nato", "milliradian OTAN|mil (OTAN)", "mil", 2 * PI / 6400, "1/6 400 de tour ; artillerie.", ""],
      ["mil_ussr", "mil (ex-URSS)", "mil(URSS)", 2 * PI / 6000, "1/6 000 de tour.", ""],
      ["mil_swe", "streck (Suède)", "streck", 2 * PI / 6300, "1/6 300 de tour.", ""],
      ["hour_angle", "heure (angle horaire)", "h(angle)", 2 * PI / 24, "1/24 de tour = 15°.", ""],
      ["min_angle", "minute de temps (angle)", "min(angle)", 2 * PI / 1440, "1/1 440 de tour = 15′.", ""],
      ["sec_angle", "seconde de temps (angle)", "s(angle)", 2 * PI / 86400, "1/86 400 de tour = 15″.", ""],
      ["zodiac", "signe du zodiaque|zodiaque", "signe", PI / 6, "30° d'écliptique.", ""],
      ["pct_slope", "pente en pourcentage|pente (%)", "% pente", 1, "100 × tan θ : 100 % = 45°.", "", 0,
        [function (p) { return Math.atan(p / 100); }, function (a) { return 100 * Math.tan(a); }]]
    ]
  });
  Q("solidangle", {
    name: "Angle solide", dim: "A2", domain: "geo", si: "sr",
    desc: "Ouverture d'un cône dans l'espace : 4π stéradians pour une sphère entière.",
    rows: [
      ["sr", "stéradian|steradian", "sr", 1, "Angle solide interceptant sur une sphère une aire égale à r².", "cp[m,µ]"],
      ["sphere", "sphère entière|spat", "sphère", 4 * PI, "4π sr.", ""],
      ["hemisphere", "hémisphère", "hémisph.", 2 * PI, "2π sr.", ""],
      ["deg2", "degré carré|square degree", "deg²", Math.pow(PI / 180, 2), "Ciel : 41 253 degrés carrés au total.", "c"],
      ["arcmin2", "minute d'arc carrée", "arcmin²", Math.pow(PI / 10800, 2), "1/3 600 de degré carré.", ""],
      ["arcsec2", "seconde d'arc carrée", "arcsec²", Math.pow(PI / 648000, 2), "Résolution des images astronomiques.", ""]
    ]
  });
  Q("angvel", {
    name: "Vitesse angulaire", dim: "A T-1", domain: "mec", si: "rad/s",
    desc: "Angle balayé par unité de temps.",
    extra: ["rad/s", "deg/s", "deg/min", "turn/s", "arcsec/s", "arcsec/h", "deg/h", "rad/min"],
    rows: [
      ["rpm_a", "tour par minute (vitesse angulaire)|rpm|tr/min", "tr/min", 2 * PI / 60, "Moteurs, disques, éoliennes.", "c"],
      ["rps_a", "tour par seconde (vitesse angulaire)|rps|tr/s", "tr/s", 2 * PI, "1 tr/s = 2π rad/s.", "c"],
      ["rph_a", "tour par heure|rph", "tr/h", 2 * PI / 3600, "Rotation très lente.", ""],
      ["rpd_a", "tour par jour", "tr/j", 2 * PI / 86400, "Rotation de la Terre : ≈ 1,0027 tr/j.", ""],
      ["earth_rot", "vitesse de rotation de la Terre", "Ω⊕", 7.2921159e-5, "Vitesse angulaire sidérale de la Terre.", ""]
    ]
  });
})();

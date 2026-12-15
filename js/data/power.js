/* Puissance — facteurs en watts */
TS.Units.quantity("power", {
  name: "Puissance", dim: "M L2 T-3", domain: "mec", si: "W",
  desc: "Énergie transférée par unité de temps.",
  extra: ["J/s", "k:J/s", "k:cal/h", "ft_lbf/s"],
  rows: [
    ["W", "watt", "W", 1, "1 J/s ; unité SI de puissance.", "cp[k,M,G,T,m,µ]"],
    ["hp", "cheval-vapeur anglais|horsepower|hp|HP", "hp", 745.69987158227022, "Mécanique : 550 ft·lbf/s ≈ 745,7 W.", "c"],
    ["ch", "cheval-vapeur|cheval métrique|PS|CV|ch", "ch", 735.49875, "75 kgf·m/s = 735,498 75 W ; puissance des moteurs en Europe.", "c"],
    ["hp_e", "cheval électrique|horsepower (electrical)", "hp(él)", 746, "746 W exactement.", ""],
    ["hp_b", "cheval chaudière|boiler horsepower", "hp(chaud.)", 9809.5, "≈ 9,81 kW ; production de vapeur.", ""],
    ["cv_fisc", "cheval fiscal (≈ 1 CV)", "CV fisc.", 735.49875, "Unité administrative ; n'a plus de lien direct avec la puissance.", ""],
    ["btu_h", "BTU par heure|BTU/h|btu/h", "BTU/h", 1055.05585262 / 3600, "Climatisation et chauffage américains.", "c"],
    ["ton_ref", "tonne de réfrigération|ton of refrigeration", "TR", 3516.8528420667, "12 000 BTU/h : fusion d'une tonne courte de glace en 24 h.", ""],
    ["cal_s", "calorie par seconde|cal/s", "cal/s", 4.184, "Puissance thermique.", ""],
    ["kcal_h", "kilocalorie par heure|kcal/h", "kcal/h", 4184 / 3600, "Chauffage ; thermies.", ""],
    ["erg_s", "erg par seconde|erg/s", "erg/s", 1e-7, "Puissance CGS.", ""],
    ["poncelet", "poncelet", "p", 980.665, "100 kgf·m/s ; ancienne unité française.", ""],
    ["VA", "voltampère|volt-ampere|VA", "VA", 1, "Puissance apparente en courant alternatif.", "cp[k,M,m]"],
    ["var", "var|voltampère réactif", "var", 1, "Puissance réactive.", "p[k,M]"],
    ["L_sun", "luminosité solaire", "L☉", 3.828e26, "Puissance rayonnée par le Soleil (UAI).", ""],
    ["P_planck", "puissance de Planck", "PP", 3.628e52, "Puissance maximale théorique.", ""],
    ["dBW", "décibel-watt|dBW", "dBW", 1, "Niveau de puissance relatif à 1 W : P = 10^(L/10) W.", "c", 0,
      [function (l) { return Math.pow(10, l / 10); }, function (p) { return 10 * Math.log10(p); }]],
    ["dBm", "décibel-milliwatt|dBm", "dBm", 1, "Niveau relatif à 1 mW ; radio, Wi-Fi, fibre : 0 dBm = 1 mW.", "c", 0,
      [function (l) { return 1e-3 * Math.pow(10, l / 10); }, function (p) { return 10 * Math.log10(p / 1e-3); }]]
  ]
});

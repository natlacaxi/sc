/* Grandeurs thermiques */
(function () {
  var Q = TS.Units.quantity, BTU = 1055.05585262, LB = 0.45359237, FT = 0.3048, IN = 0.0254;
  var DF = 5 / 9;
  Q("specenergy", {
    name: "Énergie massique", dim: "L2 T-2", domain: "therm", si: "J/kg",
    desc: "Énergie par kilogramme : pouvoir calorifique, énergie d'une batterie (Wh/kg), chaleur latente.",
    extra: ["J/k:g", "k:J/k:g", "M:J/k:g", "m^2/s^2", "k:m^2/s^2"],
    rows: [
      ["J_kg", "joule par kilogramme|J/kg", "J/kg", 1, "Aussi égal au gray ou au sievert (m²/s²).", "cp[k,M,G]"],
      ["cal_g", "calorie par gramme|cal/g", "cal/g", 4184, "Chaleur latente, aliments.", "c"],
      ["kcal_kg", "kilocalorie par kilogramme|kcal/kg", "kcal/kg", 4184, "= cal/g.", ""],
      ["btu_lb", "BTU par livre|BTU/lb", "BTU/lb", BTU / LB, "2 326 J/kg exactement (BTU IT).", ""],
      ["Wh_kg", "wattheure par kilogramme|Wh/kg", "Wh/kg", 3600, "Densité énergétique des batteries (Li-ion ≈ 250 Wh/kg).", "c"],
      ["kWh_kg", "kilowattheure par kilogramme|kWh/kg", "kWh/kg", 3.6e6, "Combustibles.", ""],
      ["c2", "c² (énergie de masse)", "c²", 299792458 * 299792458, "E = mc² : 1 kg ↔ 8,99 × 10¹⁶ J.", ""],
      ["eV_u", "électronvolt par unité de masse atomique", "eV/u", 1.602176634e-19 / 1.66053906660e-27, "Énergie par nucléon en physique nucléaire.", "p[k,M,G]"]
    ]
  });
  Q("heatcap", {
    name: "Capacité thermique / entropie", dim: "M L2 T-2 Th-1", domain: "therm", si: "J/K",
    desc: "Énergie nécessaire pour élever une masse donnée de 1 K ; aussi entropie et constante de Boltzmann.",
    extra: ["J/K", "k:J/K", "cal/K", "k:cal/K", "btu/degF".replace("degF", "dF"), "W*h/K"],
    rows: [
      ["kB", "constante de Boltzmann|k_B", "k_B", 1.380649e-23, "Entropie d'un état accessible : 1,380 649 × 10⁻²³ J/K.", ""],
      ["eV_K", "électronvolt par kelvin", "eV/K", 1.602176634e-19, "Entropie en physique des particules.", ""],
      ["btu_R", "BTU par degré Rankine", "BTU/°R", BTU / DF, "1 899,1 J/K.", ""]
    ]
  });
  Q("specheat", {
    name: "Capacité thermique massique", dim: "L2 T-2 Th-1", domain: "therm", si: "J/(kg·K)",
    desc: "Énergie pour chauffer 1 kg de 1 K : eau ≈ 4 186 J/(kg·K) ; air ≈ 1 005 ; cuivre ≈ 385.",
    extra: ["J/k:g*K", "k:J/k:g*K", "cal/g*K", "J/g*K", "btu/lb*dF"],
    rows: [
      ["J_kgK", "joule par kilogramme-kelvin|J/(kg·K)", "J/(kg·K)", 1, "Unité SI.", "cp[k]"],
      ["cal_gC", "calorie par gramme et par °C|cal/(g·°C)", "cal/(g·°C)", 4184, "L'eau vaut ≈ 1 cal/(g·°C).", "c"],
      ["btu_lbF", "BTU par livre et par °F|BTU/(lb·°F)", "BTU/(lb·°F)", BTU / LB / DF, "4 186,8 J/(kg·K).", "c"],
      ["Wh_kgK", "wattheure par kilogramme-kelvin", "Wh/(kg·K)", 3600, "", ""]
    ]
  });
  Q("thermcond", {
    name: "Conductivité thermique", dim: "M L T-3 Th-1", domain: "therm", si: "W/(m·K)",
    desc: "Aptitude d'un matériau à conduire la chaleur : cuivre ≈ 400, béton ≈ 1,7, laine de verre ≈ 0,04.",
    extra: ["W/m*K", "m:W/m*K", "k:W/m*K", "W/c:m*K", "cal/s*c:m*K"],
    rows: [
      ["W_mK", "watt par mètre-kelvin|W/(m·K)", "W/(m·K)", 1, "Unité SI.", "cp[m,k]"],
      ["btu_in", "BTU·pouce par heure, pied carré et °F|BTU·in/(h·ft²·°F)", "BTU·in/(h·ft²·°F)", BTU * IN / (3600 * FT * FT * DF), "≈ 0,1442 W/(m·K) ; isolants américains.", "c"],
      ["btu_ft", "BTU par heure, pied et °F|BTU/(h·ft·°F)", "BTU/(h·ft·°F)", BTU / (3600 * FT * DF), "≈ 1,7307 W/(m·K).", ""],
      ["cal_scm", "calorie par seconde, cm et °C|cal/(s·cm·°C)", "cal/(s·cm·°C)", 4.184 / 0.01, "418,4 W/(m·K).", ""],
      ["kcal_hm", "kilocalorie par heure, mètre et °C", "kcal/(h·m·°C)", 4184 / 3600, "≈ 1,1622 W/(m·K).", ""]
    ]
  });
  Q("rvalue", {
    name: "Résistance thermique surfacique (R)", dim: "M-1 T3 Th", domain: "therm", si: "m²·K/W",
    desc: "Pouvoir isolant d'une paroi (plus R est grand, mieux elle isole). Inverse du coefficient U.",
    extra: ["m^2*K/W", "c:m^2*K/W", "ft^2*dF*h/btu"],
    rows: [
      ["RSI", "RSI|résistance thermique SI|m²·K/W", "RSI", 1, "Valeur R en unités SI (isolation en France : R en m²·K/W).", "c"],
      ["Rus", "valeur R américaine|R-value (US)|R-US", "R-US", 3600 * FT * FT * DF / BTU, "h·ft²·°F/BTU ; 1 R-US ≈ 0,1761 m²·K/W.", "c"],
      ["clo", "clo|vêtement", "clo", 0.155, "Isolation vestimentaire : une tenue d'affaires ≈ 1 clo.", ""],
      ["tog", "tog", "tog", 0.1, "Couettes : 1 tog = 0,1 m²·K/W.", ""]
    ]
  });
  Q("uvalue", {
    name: "Coefficient de transmission thermique (U)", dim: "M T-3 Th-1", domain: "therm", si: "W/(m²·K)",
    desc: "Déperdition d'une paroi par m² et par kelvin d'écart (inverse de R).",
    extra: ["W/m^2*K", "btu_h/ft^2*dF", "k:W/m^2*K", "m:W/m^2*K"],
    rows: [
      ["U_si", "watt par mètre carré et kelvin|W/(m²·K)", "W/(m²·K)", 1, "Unité SI de U.", "c"],
      ["U_us", "BTU/(h·ft²·°F)|U américain", "BTU/(h·ft²·°F)", BTU / (3600 * FT * FT * DF), "≈ 5,678 W/(m²·K).", ""]
    ]
  });
})();

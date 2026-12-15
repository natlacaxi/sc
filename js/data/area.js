/* Surface — facteurs en m² */
TS.Units.quantity("area", {
  name: "Surface", dim: "L2", domain: "geo", si: "m²",
  desc: "Étendue d'une région plane ou d'une surface.",
  extra: ["m^2", "k:m^2", "c:m^2", "m:m^2", "µ:m^2", "ft^2", "in^2", "yd^2", "mi^2"],
  rows: [
    ["ha", "hectare", "ha", 1e4, "100 ares ; 10 000 m². Unité agricole courante.", "c"],
    ["are", "are", "a", 100, "100 m² ; carré de 10 m de côté.", "p[h]"],
    ["acre", "acre", "ac", 4046.8564224, "≈ 4 047 m² ; 1/640 de mile carré (acre international).", "c"],
    ["barn", "barn|grange", "b", 1e-28, "Section efficace en physique nucléaire : « large comme une porte de grange ».", "p[m,µ,n,p,f]"],
    ["sqin", "pouce carré|square inch", "sq in", 0.00064516, "Pouce × pouce.", ""],
    ["sqft", "pied carré|square foot", "sq ft", 0.09290304, "Surface immobilière anglo-saxonne.", "c"],
    ["sqyd", "yard carré|square yard", "sq yd", 0.83612736, "9 pieds carrés.", ""],
    ["sqmi", "mile carré|square mile", "sq mi", 2589988.110336, "640 acres.", "c"],
    ["sqrod", "perche carrée|square rod", "sq rd", 25.29285264, "1/160 d'acre.", ""],
    ["sqchain", "chaîne carrée|square chain", "sq ch", 404.68564224, "1/10 d'acre.", ""],
    ["rood", "rood", "rood", 1011.7141056, "1/4 d'acre.", ""],
    ["section", "section (arpentage US)|section", "section", 2589988.110336, "1 mile carré, base du cadastre des États-Unis.", ""],
    ["township", "township", "twp", 93239571.972, "36 sections (≈ 93,2 km²).", ""],
    ["cmil", "circular mil|mil circulaire", "cmil", Math.PI / 4 * 2.54e-5 * 2.54e-5, "Aire d'un disque de 1 mil de diamètre ; section des fils.", ""],
    ["dunam", "dounam|dunam", "dunam", 1000, "Unité ottomane encore utilisée au Proche-Orient.", ""],
    ["mu", "mu (chinois)", "mu", 10000 / 15, "1/15 d'hectare (≈ 667 m²).", ""],
    ["qing", "qing", "qing", 10000 / 15 * 100, "100 mu (≈ 6,67 ha).", ""],
    ["tsubo", "tsubo", "tsubo", 400 / 121, "Unité japonaise : 2 tatamis (≈ 3,31 m²).", ""],
    ["tatami", "tatami|jō (surface)", "tatami", 200 / 121, "Surface d'un tatami (≈ 1,65 m²).", ""],
    ["arpent", "arpent de Paris|arpent", "arpent", 3418.8, "100 perches carrées de Paris (≈ 34 ares).", ""],
    ["foot_pitch", "terrain de football (FIFA)", "terrain", 105 * 68, "Terrain de 105 m × 68 m = 7 140 m².", ""],
    ["tennis_court", "court de tennis", "court", 23.77 * 10.97, "Court de double : 23,77 m × 10,97 m.", ""],
    ["paris_area", "Paris intra-muros", "Paris", 105.4e6, "≈ 105,4 km².", ""],
    ["france_area", "France métropolitaine", "France", 551695e6, "551 695 km² (Corse comprise).", ""]
  ]
});

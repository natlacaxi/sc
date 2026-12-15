/* Température (échelles absolues, avec décalage) et écarts de température */
(function () {
  var Q = TS.Units.quantity;
  Q("temperature", {
    name: "Température", dim: "Th", domain: "therm", si: "K",
    desc: "Agitation thermique moyenne. Les échelles Celsius, Fahrenheit… ont un zéro différent : la conversion n'est pas proportionnelle.",
    rows: [
      ["K", "kelvin", "K", 1, "Unité SI : fixée par la constante de Boltzmann ; 0 K = zéro absolu.", "cp[m,k]"],
      ["degC", "degré Celsius|celsius|centigrade|degC", "°C", 1, "0 °C = 273,15 K ; eau liquide entre 0 et 100 °C à pression normale.", "c", 273.15],
      ["degF", "degré Fahrenheit|fahrenheit|degF", "°F", 5 / 9, "Échelle américaine : 32 °F = 0 °C ; 212 °F = 100 °C.", "c", 459.67 * 5 / 9],
      ["degR", "degré Rankine|rankine", "°Ra", 5 / 9, "Échelle absolue de pas Fahrenheit : 0 °Ra = 0 K.", ""],
      ["degRe", "degré Réaumur|réaumur|reaumur", "°Ré", 1.25, "80 °Ré = ébullition de l'eau ; échelle française du XVIIIᵉ siècle.", "", 273.15],
      ["degDe", "degré Delisle|delisle", "°De", -2 / 3, "Échelle inversée : 0 °De = ébullition de l'eau, 150 °De = congélation.", "", 373.15],
      ["degN", "degré Newton|newton (température)", "°N", 100 / 33, "33 °N = ébullition de l'eau.", "", 273.15],
      ["degRo", "degré Rømer|romer|roemer", "°Rø", 40 / 21, "7,5 °Rø = congélation de l'eau ; 60 °Rø = ébullition.", "", 273.15 - 7.5 * 40 / 21],
      ["T_planck", "température de Planck", "TP", 1.416784e32, "Température maximale théorique de la physique actuelle.", ""]
    ]
  });
  Q("tempdiff", {
    name: "Écart de température", dim: "Th", domain: "therm", si: "K",
    desc: "Différence entre deux températures : 1 °C d'écart = 1 K d'écart (pas de décalage).",
    rows: [
      ["dC", "écart en degrés Celsius|delta celsius", "Δ°C", 1, "Un écart de 1 °C vaut 1 K.", "c"],
      ["dF", "écart en degrés Fahrenheit|delta fahrenheit", "Δ°F", 5 / 9, "Un écart de 1 °F vaut 5/9 K.", "c"],
      ["dRe", "écart en degrés Réaumur", "Δ°Ré", 1.25, "Un écart de 1 °Ré vaut 1,25 K.", ""],
      ["dRo", "écart en degrés Rømer", "Δ°Rø", 40 / 21, "Un écart de 1 °Rø vaut 40/21 K.", ""]
    ]
  });
})();

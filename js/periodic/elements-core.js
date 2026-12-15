/* Modèle de données du tableau périodique : les fichiers elements-*.js y ajoutent leurs lignes.
   Ligne : [Z, symbole, nom, masse atomique, catégorie, fusion K, ébullition K, masse volumique g/cm³,
            électronégativité (Pauling), 1ʳᵉ énergie d'ionisation eV, année de découverte, fait marquant]
   Catégories : alk alcalin · ae alcalino-terreux · tm métal de transition · ptm métal pauvre · md métalloïde
                nm non-métal · hal halogène · ng gaz noble · lan lanthanide · act actinide                  */
(function () {
  'use strict';
  var TS = globalThis.TS;
  var rows = [];
  TS.Elements = { rows: rows, add: function (r) { r.forEach(function (x) { rows.push(x); }); } };
})();

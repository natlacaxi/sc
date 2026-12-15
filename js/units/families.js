/* Familles d'unités composées : produit cartésien d'ensembles d'atomes.
   Syntaxe : U.family(id, nom, numérateur, dénominateur) avec [[grandeurs…], puissance]. */
(function () {
  'use strict';
  var U = globalThis.TS.Units;
  function A(q, n) { return [Array.isArray(q) ? q : [q], n || 1]; }

  var L = 'length', M = 'mass', T = 'time';
  var VOL = 'volume', TD = ['tempdiff', 'temperature'];

  U.family('len2', 'Longueur au carré', [A(L, 2)]);
  U.family('len3', 'Longueur au cube', [A(L, 3)]);
  U.family('speed', 'Vitesse', [A(L)], [A(T)]);
  U.family('accel', 'Accélération', [A(L)], [A(T, 2)]);
  U.family('density', 'Masse volumique (m/L³)', [A(M)], [A(L, 3)]);
  U.family('densityv', 'Masse volumique (m/volume)', [A(M)], [A(VOL)]);
  U.family('specvol', 'Volume massique', [A(VOL)], [A(M)]);
  U.family('surfdens', 'Masse surfacique', [A(M)], [A(L, 2)]);
  U.family('lindens', 'Masse linéique', [A(M)], [A(L)]);
  U.family('volflow', 'Débit volumique', [A(VOL)], [A(T)]);
  U.family('volflow3', 'Débit volumique (L³/t)', [A(L, 3)], [A(T)]);
  U.family('massflow', 'Débit massique', [A(M)], [A(T)]);
  U.family('pressure', 'Force par surface', [A('force')], [A(L, 2)]);
  U.family('irradiance', 'Puissance par surface', [A('power')], [A(L, 2)]);
  U.family('powervol', 'Puissance par volume', [A('power')], [A(L, 3)]);
  U.family('energyph', 'Énergie = puissance × temps', [A('power'), A(T)]);
  U.family('torque', 'Moment de force', [A('force'), A(L)]);
  U.family('specenergy', 'Énergie massique', [A('energy')], [A(M)]);
  U.family('energyvol', 'Énergie volumique', [A('energy')], [A(VOL)]);
  U.family('datarate', 'Débit binaire', [A('info')], [A(T)]);
  U.family('charge', 'Charge = courant × temps', [A('current'), A(T)]);
  U.family('molarity', 'Concentration molaire', [A('amount')], [A(VOL)]);
  U.family('molarmass', 'Masse molaire', [A(M)], [A('amount')]);
  U.family('angvel', 'Vitesse angulaire', [A('angle')], [A(T)]);
  U.family('heatcap', 'Capacité thermique', [A('energy')], [A(TD)]);
  U.family('specheat', 'Capacité thermique massique', [A('energy')], [A(M), A(TD)]);
  U.family('thermcond', 'Conductivité thermique', [A('power')], [A(L), A(TD)]);
  U.family('surftens', 'Force linéique', [A('force')], [A(L)]);
})();

/* Constantes mathématiques et physiques (CODATA 2018 ; valeurs exactes du SI 2019). */
(function () {
  'use strict';
  var TS = globalThis.TS;
  // [id, nom, valeur, unité, exacte ?, groupe]
  var rows = [
    ['pi', 'Pi (π)', Math.PI, '', 1, 'Maths'],
    ['e', "Nombre d'Euler (e)", Math.E, '', 1, 'Maths'],
    ['tau', 'Tau (τ = 2π)', 2 * Math.PI, '', 1, 'Maths'],
    ['phi', "Nombre d'or (φ)", (1 + Math.sqrt(5)) / 2, '', 1, 'Maths'],
    ['sqrt2', 'Racine de 2', Math.SQRT2, '', 1, 'Maths'],
    ['ln2', 'Logarithme népérien de 2', Math.LN2, '', 1, 'Maths'],
    ['ln10', 'Logarithme népérien de 10', Math.LN10, '', 1, 'Maths'],
    ['gammaE', "Constante d'Euler–Mascheroni (γ)", 0.5772156649015329, '', 0, 'Maths'],
    ['c', 'Vitesse de la lumière dans le vide', 299792458, 'm/s', 1, 'Fondamentales'],
    ['h', 'Constante de Planck', 6.62607015e-34, 'J·s', 1, 'Fondamentales'],
    ['hbar', 'Constante de Planck réduite (ħ)', 1.054571817646156e-34, 'J·s', 1, 'Fondamentales'],
    ['qe', 'Charge élémentaire (e)', 1.602176634e-19, 'C', 1, 'Fondamentales'],
    ['kB', 'Constante de Boltzmann', 1.380649e-23, 'J/K', 1, 'Fondamentales'],
    ['NA', "Constante d'Avogadro", 6.02214076e23, 'mol⁻¹', 1, 'Fondamentales'],
    ['R', 'Constante des gaz parfaits', 8.31446261815324, 'J/(mol·K)', 1, 'Fondamentales'],
    ['F', 'Constante de Faraday', 96485.33212331001, 'C/mol', 1, 'Fondamentales'],
    ['G', 'Constante gravitationnelle', 6.67430e-11, 'm³/(kg·s²)', 0, 'Fondamentales'],
    ['g0', 'Accélération normale de la pesanteur', 9.80665, 'm/s²', 1, 'Fondamentales'],
    ['eps0', 'Permittivité du vide (ε₀)', 8.8541878128e-12, 'F/m', 0, 'Électromagnétisme'],
    ['mu0', 'Perméabilité du vide (μ₀)', 1.25663706212e-6, 'N/A²', 0, 'Électromagnétisme'],
    ['Z0', "Impédance du vide (Z₀)", 376.730313668, 'Ω', 0, 'Électromagnétisme'],
    ['KJ', 'Constante de Josephson', 483597.8484e9, 'Hz/V', 1, 'Électromagnétisme'],
    ['RK', 'Constante de von Klitzing', 25812.80745, 'Ω', 1, 'Électromagnétisme'],
    ['muB', 'Magnéton de Bohr', 9.2740100783e-24, 'J/T', 0, 'Électromagnétisme'],
    ['muN', 'Magnéton nucléaire', 5.0507837461e-27, 'J/T', 0, 'Électromagnétisme'],
    ['alpha', 'Constante de structure fine (α)', 7.2973525693e-3, '', 0, 'Atomique'],
    ['Rinf', 'Constante de Rydberg', 10973731.56816, 'm⁻¹', 0, 'Atomique'],
    ['a0', 'Rayon de Bohr', 5.29177210903e-11, 'm', 0, 'Atomique'],
    ['re', "Rayon classique de l'électron", 2.8179403262e-15, 'm', 0, 'Atomique'],
    ['lamC', "Longueur d'onde de Compton de l'électron", 2.42631023867e-12, 'm', 0, 'Atomique'],
    ['Eh', 'Énergie de Hartree', 4.3597447222071e-18, 'J', 0, 'Atomique'],
    ['me', "Masse de l'électron", 9.1093837015e-31, 'kg', 0, 'Particules'],
    ['mp', 'Masse du proton', 1.67262192369e-27, 'kg', 0, 'Particules'],
    ['mn', 'Masse du neutron', 1.67492749804e-27, 'kg', 0, 'Particules'],
    ['mu', "Unité de masse atomique (u)", 1.66053906660e-27, 'kg', 0, 'Particules'],
    ['eV', 'Électronvolt', 1.602176634e-19, 'J', 1, 'Particules'],
    ['sigma', 'Constante de Stefan–Boltzmann (σ)', 5.670374419e-8, 'W/(m²·K⁴)', 1, 'Thermodynamique'],
    ['bWien', 'Constante de déplacement de Wien', 2.897771955e-3, 'm·K', 1, 'Thermodynamique'],
    ['T0', 'Zéro degré Celsius', 273.15, 'K', 1, 'Thermodynamique'],
    ['atm', 'Atmosphère normale', 101325, 'Pa', 1, 'Thermodynamique'],
    ['Vm', "Volume molaire d'un gaz parfait (273,15 K, 101,325 kPa)", 0.022413969545014, 'm³/mol', 1, 'Thermodynamique'],
    ['AU', 'Unité astronomique', 149597870700, 'm', 1, 'Astronomie'],
    ['ly', 'Année-lumière', 9460730472580800, 'm', 1, 'Astronomie'],
    ['pc', 'Parsec', 3.0856775814913673e16, 'm', 1, 'Astronomie'],
    ['Msun', 'Masse solaire', 1.98847e30, 'kg', 0, 'Astronomie'],
    ['Mearth', 'Masse terrestre', 5.9722e24, 'kg', 0, 'Astronomie'],
    ['Rearth', 'Rayon terrestre moyen', 6371008.8, 'm', 0, 'Astronomie'],
    ['Rsun', 'Rayon solaire', 6.957e8, 'm', 0, 'Astronomie'],
    ['Lsun', 'Luminosité solaire', 3.828e26, 'W', 0, 'Astronomie'],
    ['lP', 'Longueur de Planck', 1.616255e-35, 'm', 0, 'Planck'],
    ['tP', 'Temps de Planck', 5.391247e-44, 's', 0, 'Planck'],
    ['mP', 'Masse de Planck', 2.176434e-8, 'kg', 0, 'Planck'],
    ['TP', 'Température de Planck', 1.416784e32, 'K', 0, 'Planck']
  ];
  var byId = {}, list = rows.map(function (r) {
    var c = { id: r[0], name: r[1], value: r[2], unit: r[3], exact: !!r[4], group: r[5] };
    byId[c.id] = c; return c;
  });
  TS.Const = { list: list, byId: byId, groups: TS.u.uniq(list.map(function (c) { return c.group; })) };
})();

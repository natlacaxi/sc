/* Nouvelles grandeurs : vergence, permittivité, perméabilité, efficacité lumineuse, dilatation, accélération angulaire, moment d'inertie… */
(function () {
  'use strict'; var U = TS.Units;
  U.quantity('vergence', {
    name: 'Vergence / nombre d\'onde', dim: 'L-1', domain: 'lum', si: 'm⁻¹',
    desc: 'Inverse d\'une longueur : puissance optique des lentilles (dioptrie), nombre d\'onde en spectroscopie.',
    rows: [
      ['inv_m', 'mètre à la moins un|inverse mètre|reciprocal metre', 'm⁻¹', 1, 'Unité SI : 1 par mètre.', 'p'],
      ['dioptre', 'dioptrie|diopter', 'δ', 1, 'Puissance d\'une lentille de 1 m de focale.', 'c'],
      ['kayser', 'kayser|wavenumber cm-1', 'cm⁻¹', 100, 'Nombre d\'onde usuel en spectroscopie infrarouge.', 'c'],
      ['inv_angstrom', 'angström à la moins un', 'Å⁻¹', 1e10, 'Cristallographie.', ''],
      ['rydberg_const', 'constante de Rydberg|rydberg constant', 'R∞', 10973731.568160, 'Spectre de l\'hydrogène.', ''],
      ['inv_a0', 'bohr à la moins un', 'a₀⁻¹', 1 / 5.29177210903e-11, 'Unité atomique de nombre d\'onde.', '']
    ]
  });
  U.quantity('permittivity', {
    name: 'Permittivité', dim: 'M-1 L-3 T4 I2', domain: 'elec', si: 'F/m',
    desc: 'Capacité d\'un milieu à se polariser sous un champ électrique (farad par mètre).',
    rows: [
      ['F_m', 'farad par mètre|farad per metre', 'F/m', 1, 'Unité SI de permittivité.', ''],
      ['eps0', 'permittivité du vide|vacuum permittivity', 'ε₀', 8.8541878128e-12, 'Constante électrique : ≈ 8,854 pF/m.', 'c'],
      ['statF_cm', 'statfarad par centimètre', 'statF/cm', 1.11265005605e-10, 'CGS électrostatique.', '']
    ]
  });
  U.quantity('permeability', {
    name: 'Perméabilité magnétique', dim: 'M L T-2 I-2', domain: 'elec', si: 'H/m',
    desc: 'Aptitude d\'un milieu à se magnétiser (henry par mètre).',
    rows: [
      ['H_m', 'henry par mètre|henry per metre', 'H/m', 1, 'Unité SI.', ''],
      ['mu0', 'perméabilité du vide|vacuum permeability', 'µ₀', 1.25663706212e-6, 'Constante magnétique : ≈ 1,2566 µH/m.', 'c'],
      ['N_A2', 'newton par ampère carré', 'N/A²', 1, 'Équivalent au H/m.', ''],
      ['mu0_4pi', 'µ₀/4π (constante CGS-SI)', 'µ₀/4π', 1e-7, 'Valeur ancienne de la définition de l\'ampère.', '']
    ]
  });
  U.quantity('lumeff', {
    name: 'Efficacité lumineuse', dim: 'J A2 M-1 L-2 T3', domain: 'lum', si: 'lm/W',
    desc: 'Flux lumineux produit par watt de puissance : rendement d\'une source d\'éclairage.',
    rows: [
      ['lm_W', 'lumen par watt|lumen per watt', 'lm/W', 1, 'Unité usuelle.', 'c'],
      ['k_max', 'efficacité lumineuse maximale (555 nm)|maximum luminous efficacy', 'Kₘ', 683.002, 'Maximum théorique pour une lumière verte monochromatique.', ''],
      ['led_eff', 'LED blanche (typique)', 'LED', 120, '≈ 100–160 lm/W.', ''],
      ['incand_eff', 'lampe à incandescence (typique)', 'incandescente', 14, '≈ 10–17 lm/W.', ''],
      ['fluo_eff', 'tube fluorescent (typique)', 'fluo', 80, '≈ 60–100 lm/W.', ''],
      ['sodium_eff', 'lampe sodium basse pression', 'sodium BP', 180, '≈ 150–200 lm/W.', '']
    ]
  });
  U.quantity('thermexp', {
    name: 'Dilatation thermique', dim: 'Th-1', domain: 'therm', si: 'K⁻¹',
    desc: 'Variation relative de longueur ou de volume par kelvin.',
    rows: [
      ['inv_K', 'par kelvin|per kelvin', 'K⁻¹', 1, 'Unité SI.', ''],
      ['inv_degF', 'par degré Fahrenheit|per degree fahrenheit', '°F⁻¹', 1.8, '1 °F⁻¹ = 1,8 K⁻¹.', ''],
      ['ppm_K', 'ppm par kelvin|ppm per kelvin', 'ppm/K', 1e-6, 'Coefficient de dilatation usuel des solides.', 'c'],
      ['pct_K', 'pour cent par kelvin|percent per kelvin', '%/K', 0.01, 'Dérive des capteurs.', ''],
      ['alpha_steel', 'acier (typique)', 'acier', 12e-6, '≈ 12 ppm/K.', ''],
      ['alpha_alu', 'aluminium', 'alu', 23e-6, '≈ 23 ppm/K.', ''],
      ['alpha_glass', 'verre ordinaire', 'verre', 9e-6, '≈ 9 ppm/K.', '']
    ]
  });
  U.quantity('angaccel', {
    name: 'Accélération angulaire', dim: 'A T-2', domain: 'mec', si: 'rad/s²',
    desc: 'Variation de vitesse de rotation par unité de temps.',
    rows: [
      ['rad_s2', 'radian par seconde carrée', 'rad/s²', 1, 'Unité SI.', ''],
      ['deg_s2', 'degré par seconde carrée', '°/s²', Math.PI / 180, 'Degrés par s².', ''],
      ['rpm_s', 'tour par minute par seconde|rpm per second', 'rpm/s', 2 * Math.PI / 60, 'Montée en régime moteur.', 'c'],
      ['rps2', 'tour par seconde carrée', 'tr/s²', 2 * Math.PI, 'Tours par s².', '']
    ]
  });
  U.quantity('inertia', {
    name: 'Moment d\'inertie', dim: 'M L2', domain: 'mec', si: 'kg·m²',
    desc: 'Résistance d\'un corps à un changement de rotation : masse × distance².',
    rows: [
      ['kg_m2', 'kilogramme mètre carré', 'kg·m²', 1, 'Unité SI.', ''],
      ['g_cm2', 'gramme centimètre carré', 'g·cm²', 1e-7, 'Unité CGS.', ''],
      ['lb_ft2', 'livre pied carré', 'lb·ft²', 0.45359237 * 0.09290304, 'Unité anglo-saxonne.', 'c'],
      ['lb_in2', 'livre pouce carré', 'lb·in²', 0.45359237 * 0.00064516, 'Unité anglo-saxonne.', ''],
      ['slug_ft2', 'slug pied carré', 'slug·ft²', 14.59390294 * 0.09290304, 'Unité anglo-saxonne cohérente.', ''],
      ['oz_in2', 'once pouce carré', 'oz·in²', 0.028349523125 * 0.00064516, 'Petits moteurs.', ''],
      ['amu_A2', 'u·Å² (moléculaire)', 'u·Å²', 1.66053906660e-27 * 1e-20, 'Moments d\'inertie moléculaires.', '']
    ]
  });
  U.quantity('jerk', {
    name: 'À-coup (jerk)', dim: 'L T-3', domain: 'mec', si: 'm/s³',
    desc: 'Variation de l\'accélération par unité de temps (confort des ascenseurs et trains).',
    rows: [
      ['m_s3', 'mètre par seconde cube', 'm/s³', 1, 'Unité SI.', ''],
      ['g_s', 'g par seconde', 'g/s', 9.80665, 'Accélération standard par seconde.', ''],
      ['ft_s3', 'pied par seconde cube', 'ft/s³', 0.3048, 'Unité anglo-saxonne.', ''],
      ['cm_s3', 'centimètre par seconde cube', 'cm/s³', 0.01, 'Unité CGS.', '']
    ]
  });
})();

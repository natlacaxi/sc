/* Extensions : masse, temps, vitesse, force, pression, énergie, puissance, température, fréquence */
(function () {
  'use strict'; var U = TS.Units, YR = 31557600, DAY = 86400, MSUN = 1.98847e30;
  U.extend('mass', [
    ['m_chandra', 'limite de Chandrasekhar|chandrasekhar limit', 'M_Ch', 1.4 * MSUN, '≈ 1,4 masse solaire : masse maximale d\'une naine blanche.', ''],
    ['slinch', 'slinch|snail', 'slinch', 175.126836, '12 slugs ; unité anglo-saxonne cohérente en pouces.', ''],
    ['hyl', 'hyl|mug|tme', 'hyl', 9.80665, 'Unité technique de masse : kgf·s²/m.', ''],
    ['catty', 'catty|picul-catty|jin malais', 'catty', 0.604789, 'Environ 604,8 g (Asie du Sud-Est).', ''],
    ['picul', 'picul', 'picul', 60.4789, '100 catties.', ''],
    ['tael', 'tael|liang malais', 'tael', 0.604789 / 16, '1/16 de catty ≈ 37,8 g.', ''],
    ['okka', 'oka|okka', 'okka', 1.2828, 'Unité ottomane ≈ 1,283 kg.', ''],
    ['pound_kip', 'kip (masse)|kilopound', 'kip m', 453.59237, '1 000 lb.', ''],
    ['mass_banana', 'banane moyenne|banana', 'banane', 0.12, 'Ordre de grandeur : 120 g avec la peau.', ''],
    ['mass_baguette', 'baguette de pain|baguette', 'baguette', 0.25, 'Baguette traditionnelle ≈ 250 g.', ''],
    ['mass_egg', 'œuf (calibre M)|egg', 'œuf', 0.058, '53–63 g ; ≈ 58 g.', ''],
    ['mass_ai', 'avion de ligne (A320, à vide)|airliner', 'A320', 42600, 'Masse à vide ≈ 42,6 t.', ''],
    ['blue_whale', 'baleine bleue|blue whale', 'baleine bleue', 150000, 'Ordre de grandeur : 150 t.', ''],
    ['m_ceres', 'masse de Cérès|ceres', 'M_Cérès', 9.38e20, '≈ 9,38 × 10²⁰ kg.', ''],
    ['m_mars', 'masse de Mars|mars', 'M_Mars', 6.4171e23, '≈ 6,417 × 10²³ kg.', ''],
    ['m_venus', 'masse de Vénus|venus', 'M_Vénus', 4.8675e24, '≈ 4,868 × 10²⁴ kg.', ''],
    ['m_saturn', 'masse de Saturne|saturn', 'M_Saturne', 5.6834e26, '≈ 5,683 × 10²⁶ kg.', ''],
    ['m_mercury', 'masse de Mercure|mercury', 'M_Mercure', 3.3011e23, '≈ 3,301 × 10²³ kg.', '']
  ]);
  U.extend('time', [
    ['trimestre', 'trimestre|quarter', 'trim.', YR / 4, '3 mois (1/4 d\'année).', ''],
    ['semestre', 'semestre|half-year', 'sem.', YR / 2, '6 mois.', ''],
    ['maya_kin', 'kin maya|mayan kin', 'kin (maya)', DAY, 'Le jour du compte long maya.', ''],
    ['maya_uinal', 'uinal maya', 'uinal', 20 * DAY, '20 jours.', ''],
    ['maya_tun', 'tun maya', 'tun', 360 * DAY, '360 jours.', ''],
    ['maya_katun', 'katun maya', 'katun', 7200 * DAY, '7 200 jours (≈ 19,7 ans).', ''],
    ['maya_baktun', 'baktun maya', 'baktun', 144000 * DAY, '144 000 jours (≈ 394 ans).', ''],
    ['ghati', 'ghati (Inde)', 'ghati', 1440, '24 minutes.', ''],
    ['muhurta', 'muhurta (Inde)', 'muhurta', 2880, '48 minutes.', ''],
    ['prahar', 'prahar (Inde)', 'prahar', 10800, '3 heures.', ''],
    ['jubilee', 'jubilé|jubilee', 'jubilé', 50 * YR, '50 ans.', ''],
    ['score_yr', 'score (20 ans)', 'score', 20 * YR, '20 ans (« four score and seven years »).', ''],
    ['aeon', 'éon|eon|aeon', 'éon', 1e9 * YR, 'Un milliard d\'années.', ''],
    ['galactic_yr', 'année galactique|galactic year', 'an gal.', 2.3e8 * YR, '≈ 230 millions d\'années : tour du Soleil autour de la Galaxie.', ''],
    ['ms_frame', 'trame vidéo 24p', 'trame', 1 / 24, '1/24 s.', ''],
    ['heartbeat', 'battement de cœur (au repos)|heartbeat', 'battement', 60 / 72, '≈ 0,83 s à 72 bpm.', ''],
    ['blink', 'clignement d\'œil|blink', 'clignement', 0.1, '≈ 100–150 ms.', ''],
    ['sidereal_h', 'heure sidérale|sidereal hour', 'h sid.', 3590.17, '1/24 de jour sidéral (≈ 3 590,17 s).', ''],
    ['lunar_day', 'jour lunaire|lunar day', 'jour lun.', 2551442.9, 'Un mois synodique ≈ 29,53 jours (durée d\'un jour-nuit sur la Lune).', '']
  ]);
  U.extend('speed', [
    ['bohr_v', 'vitesse de Bohr|bohr velocity', 'v_Bohr', 2.18769126364e6, 'αc : vitesse de l\'électron de l\'hydrogène (orbite de Bohr).', ''],
    ['walk', 'vitesse de marche moyenne|walking speed', 'marche', 1.4, '≈ 5 km/h.', ''],
    ['cheetah', 'vitesse du guépard|cheetah', 'guépard', 29, '≈ 105 km/h en pointe.', ''],
    ['tgv_rec', 'record du TGV (2007)', 'TGV rec.', 574.8 / 3.6, '574,8 km/h.', ''],
    ['speed_iss', 'vitesse de l\'ISS|iss speed', 'ISS', 7660, '≈ 27 600 km/h.', ''],
    ['ms_pace_km', 'allure : minutes par km|pace min per km', 'min/km', 1000 / 60, '5:00 min/km = 12 km/h. Allure de course à pied.', 'c', 0, [function (v) { return 1000 / (60 * v); }, function (s) { return 1000 / (60 * s); }]],
    ['ms_pace_mi', 'allure : minutes par mile|pace min per mile', 'min/mi', 1609.344 / 60, '8:00 min/mi ≈ 12 km/h.', '', 0, [function (v) { return 1609.344 / (60 * v); }, function (s) { return 1609.344 / (60 * s); }]],
    ['ms_pace_500', 'allure aviron : temps pour 500 m|rowing split', 's/500 m', 500, 'Split de rameur (ergomètre) : 2:00/500 m ≈ 15 km/h.', '', 0, [function (v) { return 500 / v; }, function (s) { return 500 / s; }]],
    ['ms_pace_100', 'allure natation : temps pour 100 m|swim pace', 's/100 m', 100, '1:40/100 m ≈ 3,6 km/h.', '', 0, [function (v) { return 100 / v; }, function (s) { return 100 / s; }]]
  ]);
  U.extend('force', [
    ['sthene', 'sthène|sthene', 'sn', 1000, 'Ancienne unité MTS : 1 000 N.', ''],
    ['f_atomic', 'unité atomique de force|atomic unit of force', 'a.u.(F)', 8.2387234983e-8, 'Eₕ/a₀ ≈ 82,4 nN.', ''],
    ['kp', 'kilopond|kp', 'kp', 9.80665, 'Synonyme de kilogramme-force.', '']
  ]);
  U.extend('pressure', [
    ['psig', 'psi relatif (jauge)|psig|pound per square inch gauge', 'psig', 6894.757293168, 'psi au-dessus de la pression atmosphérique normale (101 325 Pa).', 'c', 101325],
    ['barg', 'bar relatif (jauge)|barg', 'barg', 1e5, 'bar au-dessus de la pression atmosphérique normale.', 'c', 101325],
    ['kpag', 'kilopascal relatif|kPag', 'kPag', 1000, 'kPa au-dessus de la pression atmosphérique normale.', '', 101325],
    ['msw', 'mètre d\'eau de mer|msw', 'msw', 10000, '10 kPa : pression par mètre de profondeur en plongée.', ''],
    ['fsw', 'pied d\'eau de mer|fsw', 'fsw', 101325 / 33, '1/33 atm.', ''],
    ['mtorr', 'millitorr|mTorr', 'mTorr', 101325 / 760 / 1000, '1/1000 torr : vide poussé.', ''],
    ['p_planck', 'pression de Planck|planck pressure', 'P_Pl', 4.63309e113, 'Unité de Planck de pression.', ''],
    ['p_atomic', 'unité atomique de pression|atomic unit of pressure', 'a.u.(P)', 2.9421015697e13, 'Eₕ/a₀³.', ''],
    ['p_everest', 'pression au sommet de l\'Everest|everest summit', 'P Everest', 33700, '≈ 337 hPa.', ''],
    ['p_tire_car', 'pression de pneu de voiture (typique)', 'pneu auto', 220000, '≈ 2,2 bar.', '']
  ]);
  U.extend('energy', [
    ['foe', 'foe (supernova)|bethe', 'foe', 1e44, '10⁴⁴ J : énergie typique d\'une supernova.', ''],
    ['gge', 'équivalent essence (gallon)|gallon of gasoline equivalent', 'GGE', 33.7 * 3.6e6, '33,7 kWh (EPA).', ''],
    ['kt_tnt_e', 'kilotonne de TNT|kiloton', 'kt TNT', 4.184e12, 'Hiroshima ≈ 15 kt.', 'c'],
    ['mt_tnt_e', 'mégatonne de TNT|megaton', 'Mt TNT', 4.184e15, 'Bombes thermonucléaires.', ''],
    ['sugar_cube_e', 'morceau de sucre (énergie)', 'sucre (kcal)', 4.184 * 1000 * 0.019 * 1, 'Un sucre ≈ 19 kcal.', ''],
    ['baguette_e', 'baguette de pain (énergie)', 'baguette (E)', 4184 * 700, '≈ 700 kcal.', ''],
    ['liter_diesel', 'litre de gazole (contenu énergétique)', 'L gazole', 3.6e7, '≈ 36 MJ/L (PCI ≈ 10 kWh).', ''],
    ['liter_gasoline', 'litre d\'essence (contenu énergétique)', 'L essence', 3.2e7, '≈ 32 MJ/L (PCI ≈ 8,9 kWh).', ''],
    ['m3_gas', 'mètre cube de gaz naturel (PCS)', 'm³ gaz', 3.8e7, '≈ 38 MJ ≈ 10,6 kWh.', ''],
    ['kg_wood', 'kilogramme de bois sec (PCI)', 'kg bois', 1.6e7, '≈ 16 MJ.', ''],
    ['kg_u235', 'fission de 1 kg d\'uranium 235|u235 fission', 'kg U-235', 8.2e13, '≈ 82 TJ.', ''],
    ['e_mc2_g', 'énergie de masse de 1 gramme|mass energy of 1 g', 'm·c² (1 g)', 8.987551787368176e13, '1 g × c² ≈ 90 TJ.', ''],
    ['hartree_mol', 'hartree par mole', 'Eₕ/mol', 4.3597447222071e-18 * 6.02214076e23, 'Chimie quantique : ≈ 2 625,5 kJ/mol.', ''],
    ['kcal_mol_e', 'kilocalorie par mole', 'kcal/mol', 4184, 'Énergie de liaison : 1 kcal/mol = 4,184 kJ/mol (par mole).', '']
  ]);
  U.extend('power', [
    ['btu_min', 'BTU par minute', 'BTU/min', 1055.05585262 / 60, 'Puissance de climatiseurs anciens.', ''],
    ['btu_s', 'BTU par seconde', 'BTU/s', 1055.05585262, '1 055 W.', ''],
    ['lusec', 'lusec', 'lusec', 1.333224e-4, 'L·µmHg/s : débit de pompes à vide.', ''],
    ['hp_water', 'cheval-vapeur hydraulique|water horsepower', 'hp (eau)', 746.043, 'Puissance hydraulique.', ''],
    ['kw_house', 'consommation moyenne d\'un foyer français|average home', 'foyer FR', 540, '≈ 4,7 MWh/an ≈ 540 W en moyenne.', ''],
    ['human_rest', 'puissance d\'un humain au repos|resting human', 'humain', 80, '≈ 80 W (métabolisme basal).', ''],
    ['tgv_p', 'puissance d\'une rame TGV', 'rame TGV', 9.28e6, '≈ 9,3 MW.', ''],
    ['reactor', 'réacteur nucléaire (900 MW)', 'réacteur 900', 9e8, 'Puissance électrique d\'un réacteur de 900 MWe.', ''],
    ['global_p', 'consommation énergétique mondiale|world power', 'monde', 1.9e13, '≈ 19 TW (puissance primaire moyenne).', '']
  ]);
  U.extend('temperature', [
    ['eV_T', 'électronvolt (température)|electronvolt temperature', 'eV (T)', 11604.518121550882, '1 eV/k_B ≈ 11 604,5 K : plasmas.', ''],
    ['degSun', 'température de surface du Soleil', 'T☉', 5772, 'Température effective du Soleil : 5 772 K.', ''],
    ['degCMB', 'température du fond diffus cosmologique', 'T_CMB', 2.7255, '2,7255 K.', '']
  ]);
  U.extend('frequency', [
    ['cps', 'cycle par seconde|cycles per second', 'cps', 1, 'Ancien nom du hertz.', ''],
    ['spm', 'coups par minute|strokes per minute', 'spm', 1 / 60, 'Cadence de rameur, de moteur à 2 temps…', ''],
    ['per_h', 'par heure|per hour', 'h⁻¹', 1 / 3600, 'Taux par heure.', ''],
    ['per_d', 'par jour|per day', 'j⁻¹', 1 / 86400, 'Taux par jour.', ''],
    ['per_yr', 'par an|per year', 'an⁻¹', 1 / 31557600, 'Taux annuel.', ''],
    ['clk_3ghz', 'processeur typique (3 GHz)', 'CPU 3 GHz', 3e9, 'Horloge d\'un ordinateur moderne.', ''],
    ['mains_eu', 'fréquence du secteur (Europe)', 'secteur EU', 50, '50 Hz.', ''],
    ['mains_us', 'fréquence du secteur (USA)', 'secteur US', 60, '60 Hz.', ''],
    ['la440', 'La 440 (diapason)|concert A', 'La3', 440, 'Fréquence du La de référence.', ''],
    ['do_mid', 'Do central|middle C', 'Do3', 261.6256, 'Do₃ (C4) ≈ 261,63 Hz.', '']
  ]);
})();

/* Extensions : informatique, électricité, lumière, radiation, chimie, thermique */
(function () {
  'use strict'; var U = TS.Units;
  U.extend('info', [
    ['floppy_360', 'disquette 5¼″ (360 Kio)', 'disq. 360K', 368640 * 8, '360 Kio.', ''],
    ['floppy_720', 'disquette 3½″ (720 Kio)', 'disq. 720K', 737280 * 8, '720 Kio.', ''],
    ['floppy_12', 'disquette 5¼″ (1,2 Mo)', 'disq. 1,2M', 1228800 * 8, '1 200 Kio.', ''],
    ['dvd_dl', 'DVD double couche|dvd dl', 'DVD DL', 8.54e9 * 8, '≈ 8,54 Go.', ''],
    ['bd_dl', 'Blu-ray double couche', 'BD DL', 50e9 * 8, '50 Go.', ''],
    ['bd_xl', 'Blu-ray XL (100 Go)', 'BD XL', 100e9 * 8, '100 Go.', ''],
    ['lto9', 'cartouche LTO-9', 'LTO-9', 18e12 * 8, '18 To natifs.', ''],
    ['cd_audio', 'CD audio (80 min)', 'CD audio', 700 * 1048576 * 8, '≈ 700 Mio.', ''],
    ['zip100', 'disquette Zip 100', 'Zip 100', 100663296 * 8, '≈ 96 Mio (100 « Mo »).', ''],
    ['base_pair', 'paire de bases (ADN)|dna base pair', 'pb', 2, '2 bits d\'information génétique.', ''],
    ['crumb', 'crumb (2 bits)', 'crumb', 2, 'Deux bits.', ''],
    ['word32', 'mot de 32 bits', 'mot32', 32, '32 bits.', ''],
    ['word128', 'mot de 128 bits', 'mot128', 128, '128 bits (SIMD, UUID).', ''],
    ['uuid', 'identifiant UUID', 'UUID', 128, '128 bits.', ''],
    ['sha256', 'empreinte SHA-256', 'SHA-256', 256, '256 bits (32 octets).', ''],
    ['punch_card', 'carte perforée (80 colonnes)', 'carte perf.', 640, '80 caractères × 8 bits.', ''],
    ['ascii_page', 'page de texte (≈ 2 000 caractères)', 'page', 2000 * 8, 'Ordre de grandeur : 2 Ko.', ''],
    ['song_mp3', 'chanson MP3 (3 min, 128 kbit/s)', 'chanson MP3', 128000 * 180, '≈ 2,9 Mio.', ''],
    ['photo_12mp', 'photo JPEG de 12 Mpx (≈ 4 Mo)', 'photo', 4e6 * 8, 'Ordre de grandeur : 4 Mo.', ''],
    ['movie_hd', 'film HD (≈ 4 Go)', 'film HD', 4e9 * 8, 'Ordre de grandeur : 4 Go.', ''],
    ['wikipedia_fr_txt', 'Wikipédia en français (texte, ≈ 25 Go)', 'Wikipédia FR', 25e9 * 8, 'Ordre de grandeur du texte brut compressé/non compressé.', '']
  ]);
  U.extend('datarate', [
    ['dial56', 'modem 56k', 'modem 56k', 56000, '56 kbit/s.', ''],
    ['isdn_b', 'canal RNIS (B)', 'RNIS B', 64000, '64 kbit/s.', ''],
    ['isdn_2b', 'RNIS (2B)', 'RNIS 2B', 128000, '128 kbit/s.', ''],
    ['adsl2', 'ADSL2+ (descendant)', 'ADSL2+', 24e6, '24 Mbit/s.', ''],
    ['ds3', 'DS3 / T3', 'DS3', 44.736e6, '44,736 Mbit/s.', ''],
    ['wifi4', 'Wi-Fi 4 (802.11n, théorique)', 'Wi-Fi 4', 600e6, '600 Mbit/s.', ''],
    ['wifi5', 'Wi-Fi 5 (802.11ac, théorique)', 'Wi-Fi 5', 3.467e9, '≈ 3,47 Gbit/s.', ''],
    ['wifi6', 'Wi-Fi 6 (802.11ax, théorique)', 'Wi-Fi 6', 9.6e9, '9,6 Gbit/s.', ''],
    ['lte_cat4', 'LTE (4G, cat. 4)', '4G cat.4', 150e6, '150 Mbit/s descendant.', ''],
    ['nvme4', 'SSD NVMe PCIe 4.0 ×4 (théorique)', 'NVMe 4.0', 8e9 * 8 * 0.985, '≈ 7,9 Go/s.', ''],
    ['hdmi21', 'HDMI 2.1', 'HDMI 2.1', 48e9, '48 Gbit/s.', ''],
    ['usb3_20', 'USB 3.2 Gen 2×2', 'USB 3.2×2', 20e9, '20 Gbit/s.', ''],
    ['eth25g', 'Ethernet 25 Gbit/s', 'Eth 25G', 25e9, '25 Gbit/s.', ''],
    ['eth100g', 'Ethernet 100 Gbit/s', 'Eth 100G', 100e9, '100 Gbit/s.', ''],
    ['cd_1x', 'lecteur CD 1×', 'CD 1×', 150 * 1024 * 8, '150 Kio/s.', ''],
    ['dvd_1x', 'lecteur DVD 1×', 'DVD 1×', 1385000 * 8, '1,385 Mo/s.', ''],
    ['bd_1x', 'lecteur Blu-ray 1×', 'BD 1×', 4.5e6 * 8, '4,5 Mo/s.', '']
  ]);
  U.extend('current', [
    ['gilbert_c', 'courant de 1 mA (seuil de perception)', 'seuil perception', 0.001, 'Seuil de perception du courant par le corps ≈ 1 mA.', ''],
    ['fuse_10', 'disjoncteur 10 A', 'disj. 10 A', 10, 'Éclairage domestique.', ''],
    ['fuse_16', 'disjoncteur 16 A', 'disj. 16 A', 16, 'Prises domestiques.', ''],
    ['fuse_32', 'disjoncteur 32 A', 'disj. 32 A', 32, 'Plaque de cuisson.', '']
  ]);
  U.extend('voltage', [
    ['v_mains_eu', 'tension du secteur (Europe)', 'secteur 230', 230, '230 V.', ''],
    ['v_mains_us', 'tension du secteur (USA)', 'secteur 120', 120, '120 V.', ''],
    ['v_aa', 'pile AA/AAA (alcaline)', 'pile AA', 1.5, '1,5 V nominal.', ''],
    ['v_car', 'batterie auto', 'batt. auto', 12, '12 V.', ''],
    ['v_usb', 'USB (5 V)', 'USB 5 V', 5, '5 V.', ''],
    ['v_liion', 'cellule Li-ion', 'Li-ion', 3.7, '3,7 V nominal.', ''],
    ['v_lightning', 'foudre (ordre de grandeur)', 'foudre', 1e8, '≈ 100 MV.', ''],
    ['v_hvdc', 'ligne THT 400 kV', 'THT 400', 4e5, '400 kV.', '']
  ]);
  U.extend('resistance', [
    ['r_body', 'résistance du corps humain (sèche)', 'corps sec', 100000, '≈ 100 kΩ.', ''],
    ['r_copper_km', 'fil cuivre 1,5 mm² sur 1 km', 'Cu 1,5/km', 11.6, '≈ 11,6 Ω.', '']
  ]);
  U.extend('capacitance', [['planck_c', 'capacité de Planck|planck capacitance', 'C_Pl', 1.8e-45, 'Unité de Planck.', '']]);
  U.extend('luminous', [
    ['candle_uk', 'candela du Royaume-Uni|candle uk', 'cd (UK)', 0.981, 'Ancienne candle britannique.', ''],
    ['violle', 'violle', 'violle', 20.17, 'Ancienne unité : lumière d\'1 cm² de platine fondu.', ''],
    ['bougie_decimale', 'bougie décimale|decimal candle', 'bougie déc.', 1, 'Ancienne bougie = 1 cd.', ''],
    ['led_5mm', 'LED 5 mm (typique)', 'LED', 0.02, '≈ 20 mcd–1 cd selon modèle ; valeur de 20 mcd.', '']
  ]);
  U.extend('illum', [
    ['lx_moon', 'pleine lune', 'pleine lune', 0.25, '≈ 0,1–0,3 lx.', ''],
    ['lx_office', 'bureau éclairé (norme 500 lx)', 'bureau', 500, '500 lx.', ''],
    ['lx_sun', 'plein soleil', 'soleil', 100000, '≈ 100 000 lx.', ''],
    ['lx_overcast', 'ciel couvert', 'ciel couvert', 10000, '≈ 10 000 lx.', ''],
    ['lx_street', 'rue éclairée', 'rue', 10, '≈ 10 lx.', '']
  ]);
  U.extend('doseeq', [
    ['xray_chest', 'radiographie du thorax', 'radio thorax', 1e-4, '≈ 0,1 mSv.', ''],
    ['ct_scan', 'scanner abdominal', 'scanner', 0.01, '≈ 10 mSv.', ''],
    ['mammo', 'mammographie', 'mammo', 4e-4, '≈ 0,4 mSv.', ''],
    ['limit_public', 'limite annuelle pour le public (France)', 'limite public', 1e-3, '1 mSv/an.', ''],
    ['limit_worker', 'limite annuelle pour les travailleurs', 'limite travailleur', 0.02, '20 mSv/an.', ''],
    ['lethal_dose', 'dose létale aiguë (≈ 50 % à 30 j)', 'DL50', 4.5, '≈ 4–5 Sv.', '']
  ]);
  U.extend('activity', [
    ['banana_act', 'activité d\'une banane (K-40)', 'banane', 15, '≈ 15 Bq.', ''],
    ['human_act', 'activité naturelle du corps humain (70 kg)', 'corps humain', 8000, '≈ 8 kBq (K-40 + C-14).', ''],
    ['smoke_det', 'détecteur de fumée ionique (Am-241)', 'détect. fumée', 37000, '≈ 1 µCi.', '']
  ]);
  U.extend('amount', [
    ['kmol_a', 'kilomole|kmol', 'kmol_', 1000, '1 000 mol (alias pratique).', ''],
    ['avogadro_amt', 'nombre d\'Avogadro d\'entités (1 mole)', 'N_A entités', 1, 'Une mole = 6,022 × 10²³ entités.', '']
  ]);
  U.extend('thermcond', [['wood_k', 'conductivité du bois (typique)', 'bois', 0.15, '≈ 0,15 W/(m·K).', ''], ['air_k', 'conductivité de l\'air', 'air', 0.026, '≈ 0,026 W/(m·K).', ''], ['cu_k', 'conductivité du cuivre', 'cuivre', 401, '≈ 401 W/(m·K).', '']]);
})();

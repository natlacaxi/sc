/* Fréquence */
TS.Units.quantity("frequency", {
  name: "Fréquence", dim: "T-1", domain: "mec", si: "Hz",
  desc: "Nombre de répétitions d'un phénomène par seconde.",
  extra: ["1/s", "1/min", "1/h", "1/d"],
  rows: [
    ["Hz", "hertz|cps|cycles par seconde", "Hz", 1, "1 cycle par seconde. Radio FM : ≈ 100 MHz ; Wi-Fi : 2,4 ou 5 GHz.", "cp[k,M,G,T,m]"],
    ["rpm", "tour par minute|rpm|tr/min", "rpm", 1 / 60, "Fréquence de rotation : 60 tr/min = 1 Hz.", "c"],
    ["rps", "tour par seconde|rps|tr/s", "rps", 1, "1 tour/s = 1 Hz.", ""],
    ["bpm", "battement par minute|bpm", "bpm", 1 / 60, "Fréquence cardiaque ; tempo musical.", "c"],
    ["cpm", "cycle par minute|cpm", "cpm", 1 / 60, "1/60 Hz.", ""],
    ["cph", "cycle par heure", "cph", 1 / 3600, "1/3 600 Hz.", ""],
    ["ppm_f", "respiration par minute", "resp/min", 1 / 60, "Fréquence respiratoire.", ""],
    ["hz_planck", "fréquence de Planck", "fP", 1 / 5.391247e-44, "Inverse du temps de Planck.", ""],
    ["rydberg_f", "fréquence de Rydberg", "cR∞", 3.2898419602508e15, "Fréquence associée à la constante de Rydberg.", ""],
    ["fps", "image par seconde", "i/s", 1, "Cadence vidéo : 24, 25, 30, 60 i/s.", ""],
    ["cm_inv", "nombre d'onde (cm⁻¹)", "cm⁻¹ (c)", 29979245800, "Nombre d'onde spectroscopique converti en fréquence : ν = c·σ.", ""]
  ]
});

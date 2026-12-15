/* Force, moment de force, quantité de mouvement, tension superficielle/raideur */
(function () {
  var Q = TS.Units.quantity;
  Q("force", {
    name: "Force", dim: "M L T-2", domain: "mec", si: "N",
    desc: "Ce qui change le mouvement d'un corps (masse × accélération).",
    extra: ["k:g*m/s^2"],
    rows: [
      ["N", "newton", "N", 1, "1 kg·m/s² ; unité SI de force.", "cp[k,M,G,m]"],
      ["dyn", "dyne|dyn", "dyn", 1e-5, "Unité CGS : 1 g·cm/s².", "p[m]"],
      ["kgf", "kilogramme-force|kilopond|kgf|kp", "kgf", 9.80665, "Poids d'une masse de 1 kg : 9,806 65 N.", "c"],
      ["gf", "gramme-force|pond|gf", "gf", 0.00980665, "Poids d'un gramme.", ""],
      ["tf", "tonne-force|tf", "tf", 9806.65, "Poids d'une tonne : 9 806,65 N.", ""],
      ["lbf", "livre-force|pound-force|lbf", "lbf", 4.4482216152605, "Poids d'une livre au niveau de la mer.", "c"],
      ["ozf", "once-force|ounce-force|ozf", "ozf", 0.2780138509537812, "1/16 de livre-force.", ""],
      ["pdl", "poundal|pdl", "pdl", 0.138254954376, "1 lb·ft/s².", ""],
      ["kip", "kip|kilolivre-force", "kip", 4448.2216152605, "1 000 lbf ; génie civil.", ""],
      ["tonf_us", "tonne-force courte|short ton-force", "tonf", 8896.443230521, "2 000 lbf.", ""],
      ["tonf_uk", "tonne-force longue|long ton-force", "tonf UK", 9964.016418183, "2 240 lbf.", ""],
      ["sn", "sthène|sthene", "sn", 1000, "Unité MTS : 1 t·m/s².", ""]
    ]
  });
  Q("torque", {
    name: "Moment de force (couple)", dim: "M L2 T-2", domain: "mec", si: "N·m",
    desc: "Effet de rotation d'une force : force × bras de levier. Même dimension que l'énergie, mais ne se confond pas avec elle.",
    rows: [
      ["Nm", "newton-mètre|newton mètre", "N·m", 1, "Force de 1 N à 1 m de l'axe.", "cp[k,m]"],
      ["kgf_m", "kilogramme-force mètre|kgf·m|mkg", "kgf·m", 9.80665, "Couple moteur en unités techniques.", "c"],
      ["kgf_cm", "kilogramme-force centimètre|kgf·cm", "kgf·cm", 0.0980665, "Visserie, petits moteurs.", ""],
      ["gf_cm", "gramme-force centimètre|gf·cm", "gf·cm", 9.80665e-5, "Micromoteurs, servos.", ""],
      ["lbf_ft", "livre-force pied|lbf·ft|foot-pound (torque)", "lbf·ft", 1.3558179483314004, "Couple moteur anglo-saxon.", "c"],
      ["lbf_in", "livre-force pouce|lbf·in", "lbf·in", 0.1129848290276167, "Serrage.", ""],
      ["ozf_in", "once-force pouce|ozf·in", "ozf·in", 0.007061551814, "Servos, modélisme.", ""],
      ["dyn_cm", "dyne-centimètre|dyn·cm", "dyn·cm", 1e-7, "Unité CGS.", ""]
    ]
  });
  Q("momentum", {
    name: "Quantité de mouvement (impulsion)", dim: "M L T-1", domain: "mec", si: "kg·m/s",
    desc: "Masse × vitesse ; égale à l'impulsion d'une force (N·s).",
    extra: ["k:g*m/s", "N*s", "lb*ft/s", "g*c:m/s"],
    rows: [
      ["Ns", "newton-seconde|newton seconde", "N·s", 1, "Impulsion d'1 N pendant 1 s.", "c"],
      ["lbf_s", "livre-force seconde", "lbf·s", 4.4482216152605, "Propulsion : impulsion totale d'un moteur-fusée.", ""],
      ["eV_c", "électronvolt par c", "eV/c", 5.344285992678e-28, "Impulsion des particules : 1 eV/c.", "p[k,M,G]"]
    ]
  });
  Q("tension", {
    name: "Tension superficielle & raideur", dim: "M T-2", domain: "mec", si: "N/m",
    desc: "Force par unité de longueur : tension superficielle, raideur d'un ressort (N/m) ; le jansky (densité spectrale de flux) partage cette dimension.",
    rows: [
      ["N_m", "newton par mètre|N/m", "N/m", 1, "1 N/m ; raideur d'un ressort.", "cp[m,k]"],
      ["dyn_cm_t", "dyne par centimètre|dyn/cm", "dyn/cm", 0.001, "= 1 mN/m ; tension superficielle (eau ≈ 72 dyn/cm).", "c"],
      ["lbf_in_t", "livre-force par pouce|lbf/in", "lbf/in", 175.12683521, "Ressorts américains.", ""],
      ["lbf_ft_t", "livre-force par pied|lbf/ft", "lbf/ft", 14.593902937, "14,59 N/m.", ""],
      ["kgf_mm", "kilogramme-force par millimètre|kgf/mm", "kgf/mm", 9806.65, "Ressorts mécaniques.", ""],
      ["jansky", "jansky|Jy", "Jy", 1e-26, "Densité spectrale de flux en radioastronomie : 10⁻²⁶ W·m⁻²·Hz⁻¹.", "p[m,µ,k,M]"]
    ]
  });
})();

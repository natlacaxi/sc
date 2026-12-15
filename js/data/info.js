/* Information et débit numérique — facteurs en bits */
(function () {
  var Q = TS.Units.quantity, B = 8, MiB = 1048576 * 8;
  Q("info", {
    name: "Information (données)", dim: "B", domain: "info", si: "bit",
    desc: "Quantité d'information. Préfixes décimaux (kilo = 1 000) ET binaires CEI (kibi = 1 024) : 1 Kio = 1 024 octets.",
    rows: [
      ["bit", "bit|binary digit|shannon", "bit", 1, "Un choix entre deux valeurs : 0 ou 1.", "cbp"],
      ["octet", "octet", "o", B, "8 bits ; Mo, Go, To en français.", "cbp[k,M,G,T]"],
      ["byte", "byte|octet (anglais)", "B", B, "8 bits ; KB, MB, GB en anglais.", "cbp[k,M,G,T]"],
      ["nibble", "quartet|nibble", "nibble", 4, "4 bits : un chiffre hexadécimal.", ""],
      ["word16", "mot de 16 bits|word", "word", 16, "2 octets.", ""],
      ["dword", "double mot de 32 bits|dword", "dword", 32, "4 octets.", ""],
      ["qword", "mot de 64 bits|qword", "qword", 64, "8 octets.", ""],
      ["nat", "nat|unité naturelle", "nat", 1 / Math.LN2, "Information en base e : 1 nat ≈ 1,4427 bit.", ""],
      ["trit", "trit", "trit", Math.log2(3), "Un chiffre ternaire ≈ 1,585 bit.", ""],
      ["hartley", "hartley|ban|dit", "Hart", Math.log2(10), "Un chiffre décimal ≈ 3,3219 bit.", ""],
      ["sector512", "secteur de disque (512 o)", "sect512", 512 * B, "Secteur historique des disques durs.", ""],
      ["sector4k", "secteur avancé (4 Kio)", "sect4K", 4096 * B, "Format avancé des disques.", ""],
      ["floppy", "disquette 3,5″ HD (1,44 Mo)", "disquette", 1474560 * B, "1 440 Kio = 1 474 560 octets.", ""],
      ["cdrom", "CD-ROM (700 Mio)", "CD", 700 * MiB, "Capacité nominale d'un CD de données.", ""],
      ["dvd", "DVD simple couche (4,7 Go)", "DVD", 4.7e9 * B, "4,7 × 10⁹ octets.", ""],
      ["bluray", "Blu-ray simple couche (25 Go)", "Blu-ray", 25e9 * B, "25 × 10⁹ octets.", ""],
      ["tweet", "tweet (280 caractères, UTF-8 ≈ 1 o/car.)", "tweet", 280 * B, "Ordre de grandeur : 280 octets.", ""]
    ]
  });
  Q("datarate", {
    name: "Débit numérique", dim: "B T-1", domain: "info", si: "bit/s",
    desc: "Quantité d'information transmise par unité de temps (valeurs nominales).",
    extra: ["bit/s", "k:bit/s", "M:bit/s", "G:bit/s", "octet/s", "M:octet/s", "k:octet/s", "G:octet/s", "byte/s", "M:byte/s", "Mi:byte/s"],
    rows: [
      ["bps", "bit par seconde|bps|bit/s", "bit/s", 1, "Débit élémentaire ; préfixes : kbit/s, Mbit/s, Gbit/s.", "cp[k,M,G,T]"],
      ["Bps", "octet par seconde|Bps|o/s", "o/s", 8, "8 bit/s ; Mo/s, Go/s.", "cp[k,M,G,T]"],
      ["baud", "baud|Bd", "Bd", 1, "Symboles par seconde (= bit/s pour une modulation binaire).", "p[k,M]"],
      ["eth10", "Ethernet 10BASE-T", "10BASE-T", 1e7, "10 Mbit/s.", ""],
      ["eth100", "Fast Ethernet", "100BASE-TX", 1e8, "100 Mbit/s.", ""],
      ["eth1g", "Gigabit Ethernet", "1000BASE-T", 1e9, "1 Gbit/s.", ""],
      ["eth10g", "10 Gigabit Ethernet", "10GbE", 1e10, "10 Gbit/s.", ""],
      ["usb2", "USB 2.0 High-Speed", "USB 2.0", 480e6, "480 Mbit/s nominal.", ""],
      ["usb3", "USB 3.2 Gen 1", "USB 3.0", 5e9, "5 Gbit/s nominal.", ""],
      ["usb32g2", "USB 3.2 Gen 2", "USB 3.1", 1e10, "10 Gbit/s nominal.", ""],
      ["usb4", "USB4 / Thunderbolt 3", "USB4", 4e10, "40 Gbit/s nominal.", ""],
      ["sata3", "SATA III", "SATA III", 6e9, "6 Gbit/s (≈ 600 Mo/s utiles).", ""],
      ["t1", "ligne T1", "T1", 1.544e6, "1,544 Mbit/s (Amérique du Nord).", ""],
      ["e1", "ligne E1", "E1", 2.048e6, "2,048 Mbit/s (Europe).", ""],
      ["oc3", "SONET OC-3", "OC-3", 155.52e6, "155,52 Mbit/s.", ""],
      ["oc12", "SONET OC-12", "OC-12", 622.08e6, "622,08 Mbit/s.", ""],
      ["oc48", "SONET OC-48", "OC-48", 2.48832e9, "2,488 Gbit/s.", ""],
      ["oc192", "SONET OC-192", "OC-192", 9.95328e9, "9,953 Gbit/s.", ""]
    ]
  });
})();

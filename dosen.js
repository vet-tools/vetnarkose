// Dosistabellen für den Narkoserechner.
// Quelle: Narkoserechner der Tierarztpraxis Gebel. Jede Praxis muss die Werte selbst prüfen.
//
// Hier stehen nur Wirkstoffe und Dosierungen – keine Präparate und keine Handelsnamen.
// Die Konzentrationen legt jede Praxis in den Einstellungen fest („Wirkstoffe und
// Konzentrationen“); daraus rechnet die App die ml.
//
// Felder je Zeile:
//   w    Wirkstoff-Kennung (siehe WIRKSTOFFE)    ind  Indikation (optional, z. B. 'CPR')
//   r    Applikation
//   c    nur bei Dauertropfen: Arbeitskonzentration der Mischung in mg/ml (Vorgabe für den
//        Verdünnungsrechner). Fehlt c, läuft der Tropf unverdünnt mit der Konzentration
//        aus den Einstellungen.
//   lo   von, hi  bis (hi leer = nur ein Wert)
//   u    Einheit der Dosis: 'kg' = mg/kg, 'm2' = mg/m² Körperoberfläche,
//        'min' = mg/kg/min (Dauertropf), 'h' = mg/kg/h (Dauertropf), 'max' = Höchstdosis mg/kg
//   g    Gruppe: pra, ein, ana, not, auf (postoperativ)
//   n    Hinweis (optional)
//   nw   1 = nach Wirkung dosiert: keine Warnung, wenn die Dosis unter der Spanne liegt (nur darüber)

// Wirkstoff-Kennung → Anzeigename
window.WIRKSTOFFE = {
  acepromazin: 'Acepromazin', adrenalin: 'Adrenalin', alfaxalon: 'Alfaxalon', atipamezol: 'Atipamezol',
  atropin: 'Atropin', buprenorphin: 'Buprenorphin', butorphanol: 'Butorphanol',
  calciumgluconat: 'Calciumgluconat', dobutamin: 'Dobutamin', dopamin: 'Dopamin',
  etamsylat: 'Etamsylat', fentanyl: 'Fentanyl', flumazenil: 'Flumazenil', ketamin: 'Ketamin',
  lidocain: 'Lidocain', maropitant: 'Maropitant', medetomidin: 'Medetomidin', meloxicam: 'Meloxicam',
  metamizol: 'Metamizol', methadon: 'Methadon', midazolam: 'Midazolam', naloxon: 'Naloxon',
  propofol: 'Propofol', robenacoxib: 'Robenacoxib'
};

window.DOSEN = {
  hund: {
    name: 'Hund',
    oberflaeche: true,
    revertor: 1,
    hinweise: [
      'Prämedikation mit Gabapentin: Dosis von Medetomidin, Midazolam und Ketamin um ¼ reduzieren.',
      'Atipamezol i.m.: Volumen wie Medetomidin. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'meloxicam',                 r:'s.c.',           lo:0.2 },
      { g:'pra', w:'butorphanol',               r:'i.m.',           lo:0.2 },
      { g:'pra', w:'methadon',                  r:'i.m.',           lo:0.2,    hi:0.4 },
      { g:'pra', w:'medetomidin',               r:'i.m.',           lo:0.125,  hi:0.375,  u:'m2' },
      { g:'pra', w:'acepromazin',               r:'i.m.',           lo:0.01 },
      { g:'pra', w:'midazolam',                 r:'i.m.',           lo:0.2,    hi:0.5 },
      { g:'pra', w:'ketamin',                   r:'i.m.',           lo:1,      hi:2 },

      { g:'ein', w:'propofol',                  r:'i.v.',           lo:2,      hi:4, nw:1 },
      { g:'ein', w:'alfaxalon',                 r:'i.v.',           lo:1,      hi:2, nw:1 },
      { g:'ein', w:'propofol',                  r:'DTI',            lo:0.1,    hi:0.5,    u:'min' },

      { g:'ana', w:'methadon',                  r:'i.v.',           lo:0.1,    hi:0.5 },
      { g:'ana', w:'fentanyl',                  r:'i.v.',           lo:0.001,  hi:0.01 },
      { g:'ana', w:'fentanyl',                  r:'DTI',   c:0.01,  lo:0.012,  hi:0.036,  u:'h' },   // 12–36 µg/kg/h, Tropf 10 µg/ml
      { g:'ana', w:'ketamin',                   r:'i.v.',           lo:1,      hi:8 },
      { g:'ana', w:'ketamin',                   r:'DTI',   c:1,     lo:0.01,   hi:0.03,   u:'min', n:'intraoperativ' },
      { g:'ana', w:'lidocain',                  r:'i.v.',           lo:1,      hi:2 },
      { g:'ana', w:'lidocain',                  r:'DTI',   c:1,     lo:0.01,   hi:0.08,   u:'min' },
      { g:'ana', w:'lidocain',                  r:'alle',           lo:8,                 u:'max', n:'Kumulative Höchstdosis alle Appl.-Arten' },

      { g:'not', w:'atropin',                   r:'i.v.',           lo:0.01,   hi:0.04,   n:'30 s bis Wirkungseintritt, wirkt ca. 30 min' },
      { g:'not', w:'adrenalin',                 r:'i.v.',           lo:0.01,              n:'bei Asystolie alle 3–5 Minuten wiederholen' },
      { g:'not', w:'dobutamin',                 r:'DTI',            lo:0.001,  hi:0.02,   u:'min' },
      { g:'not', w:'dopamin',                   r:'DTI',   c:1,     lo:0.001,  hi:0.02,   u:'min' },
      { g:'not', w:'naloxon',                   r:'i.v.',           lo:0.002,  hi:0.02 },
      { g:'not', w:'flumazenil',                r:'i.v.',           lo:0.01,   hi:0.08 },

      { g:'auf', w:'ketamin',                   r:'DTI',   c:1,     lo:0.002,  hi:0.005,  u:'min' }
    ]
  },

  katze: {
    name: 'Katze',
    revertor: 0.5,
    hinweise: [
      'Prämedikation mit Gabapentin: Dosis von Medetomidin, Midazolam und Ketamin um ¼ reduzieren.',
      'Atipamezol i.m.: halbes Volumen von Medetomidin. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'meloxicam',                 r:'s.c.',           lo:0.3 },
      { g:'pra', w:'butorphanol',               r:'i.m.',           lo:0.2 },
      { g:'pra', w:'methadon',                  r:'i.m.',           lo:0.2,    hi:0.4 },
      { g:'pra', w:'medetomidin',               r:'i.m.',           lo:0.01,   hi:0.04 },
      { g:'pra', w:'midazolam',                 r:'i.m.',           lo:0.1,    hi:0.2 },
      { g:'pra', w:'ketamin',                   r:'i.m.',           lo:2,      hi:4 },
      { g:'pra', w:'alfaxalon',                 r:'i.m.',           lo:1 },

      { g:'ein', w:'propofol',                  r:'i.v.',           lo:2,      hi:4, nw:1 },
      { g:'ein', w:'alfaxalon',                 r:'i.v.',           lo:1,      hi:2, nw:1 },
      { g:'ein', w:'propofol',                  r:'DTI',            lo:0.1,    hi:0.5,    u:'min' },
      { g:'ein', w:'alfaxalon',                 r:'DTI',            lo:6,      hi:8,      u:'h' },

      { g:'ana', w:'methadon',                  r:'i.v.',           lo:0.1,    hi:0.4 },
      { g:'ana', w:'fentanyl',                  r:'i.v.',           lo:0.001,  hi:0.005 },
      { g:'ana', w:'fentanyl',                  r:'DTI',   c:0.01,  lo:0.0001, hi:0.0004, u:'min' },
      { g:'ana', w:'ketamin',                   r:'i.v.',           lo:1,      hi:8 },
      { g:'ana', w:'ketamin',                   r:'DTI',   c:1,     lo:0.01,   hi:0.03,   u:'min', n:'intraoperativ' },
      { g:'ana', w:'lidocain',                  r:'i.v.',           lo:0.5,    hi:1 },
      { g:'ana', w:'lidocain',                  r:'DTI',   c:1,     lo:0.01,   hi:0.06,   u:'min' },
      { g:'ana', w:'lidocain',                  r:'alle',           lo:6,                 u:'max', n:'Kumulative Höchstdosis alle Appl.-Arten' },

      { g:'not', w:'atropin',                   r:'i.v.',           lo:0.01,   hi:0.04,   n:'bei Sinusbradykardie' },
      { g:'not', w:'adrenalin',                 r:'i.v.',           lo:0.01,              n:'bei Asystolie alle 3–5 Minuten wiederholen' },
      { g:'not', w:'atropin',      ind:'CPR',   r:'i.v.',           lo:0.04,   hi:0.054,  n:'nicht wiederholen!' },
      { g:'not', w:'calciumgluconat',              r:'i.v.',           lo:50,                n:'i.v. über 2–5 Minuten' },
      { g:'not', w:'lidocain',     ind:'VTach', r:'i.v.',           lo:2,      hi:4,      n:'Boli über 1–2 Minuten, alle 5–10 Minuten wiederholen' },
      { g:'not', w:'dopamin',                   r:'DTI',   c:0.2,   lo:0.001,  hi:0.02,   u:'min' },
      { g:'not', w:'dobutamin',                 r:'DTI',            lo:0.001,  hi:0.02,   u:'min' },

      { g:'auf', w:'ketamin',                   r:'DTI',   c:1,     lo:0.002,  hi:0.005,  u:'min' }
    ]
  },

  kaninchen: {
    name: 'Kaninchen',
    revertor: 1,
    hinweise: [
      'Atipamezol i.m.: gleiches Volumen wie Medetomidin. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'meloxicam',                 r:'s.c.',           lo:0.4,    hi:1.5 },
      { g:'pra', w:'butorphanol',               r:'i.m.',           lo:0.2,    hi:0.5 },
      { g:'pra', w:'medetomidin',               r:'i.m.',           lo:0.1,    hi:0.15 },
      { g:'pra', w:'ketamin',                   r:'i.m.',           lo:10,     hi:30 },

      { g:'ein', w:'propofol',                  r:'i.v.',           lo:2,      hi:15, nw:1 },
      { g:'ein', w:'alfaxalon',                 r:'i.v.',           lo:1,      hi:5, nw:1 }
      // Fentanyl-DTI Kaninchen: Werte im Rechner prüfen, dann eintragen
    ]
  },

  meerschweinchen: {
    name: 'Meerschweinchen',
    revertor: 1,
    hinweise: [
      'Atipamezol i.m.: gleiches Volumen wie Medetomidin. Nach Ketamin 45 Minuten warten (außer im Notfall).',
      'Geschwächte oder kranke Tiere (nur Sedierung), i.m. oder s.c.: Midazolam 0,5 mg/kg und Butorphanol 0,5 mg/kg.'
    ],
    zeilen: [
      { g:'pra', w:'meloxicam',                 r:'s.c.',           lo:0.5,    hi:1 },
      { g:'pra', w:'butorphanol',               r:'i.m.',           lo:0.2,    hi:0.5 },
      { g:'pra', w:'medetomidin',               r:'i.m.',           lo:0.08,   hi:0.12 },
      { g:'pra', w:'ketamin',                   r:'i.m.',           lo:15,     hi:40 },
      { g:'pra', w:'midazolam',                 r:'i.m.',           lo:0.5,               n:'geschwächte oder kranke Tiere (nur Sedierung)' },

      { g:'ein', w:'propofol',                  r:'i.v.',           lo:2,      hi:15, nw:1 },
      { g:'ein', w:'alfaxalon',                 r:'i.v.',           lo:1,      hi:5, nw:1 }
    ]
  }
};

// Allgemeine Werte je kg (für alle Tierarten mit Dosistabelle)
window.ALLGEMEIN = {
  infusion: [5, 10],          // ml/kg/h
  o2: kg => 0.5 + 0.01 * kg,  // l/min
  amv: [0.2, 0.25],           // l/min je kg
  beutel: [0.05, 0.075]       // l je kg
};

// Allgemeine Werte je kg (für alle Tierarten mit Dosistabelle)
window.ALLGEMEIN = {
  infusion: [5, 10],          // ml/kg/h
  o2: kg => 0.5 + 0.01 * kg,  // l/min
  amv: [0.2, 0.25],           // l/min je kg
  beutel: [0.05, 0.075]       // l je kg
};

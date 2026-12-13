// Dosistabellen für den Narkoserechner.
// Quelle: Narkoserechner der Tierarztpraxis Gebel. Jede Praxis muss die Werte selbst prüfen.
//
// Felder je Zeile:
//   w   Wirkstoff        p   Präparat (optional)    r   Applikation
//   c   Konzentration in mg/ml
//   lo  von, hi  bis (hi leer = nur ein Wert)
//   u   Einheit der Dosis: 'kg' = mg/kg, 'm2' = mg/m² Körperoberfläche,
//       'min' = mg/kg/min (Dauertropf), 'h' = mg/kg/h (Dauertropf), 'max' = Höchstdosis mg/kg
//   g   Gruppe: pra, ein, ana, not, auf (Aufwachphase)
//   n   Hinweis (optional)

window.DOSEN = {
  hund: {
    name: 'Hund',
    oberflaeche: true,
    revertor: 1,
    hinweise: [
      'Prämedikation mit Gabapentin: Dosis von Cepetor, Midazolam und Ketamin um ¼ reduzieren.',
      'Revertor i.m.: Volumen wie Cepetor. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'Meloxicam',   p:'Metacam',      r:'s.c.',  c:5,     lo:0.2 },
      { g:'pra', w:'Butorphanol', p:'Butorgesic',   r:'i.m.',  c:10,    lo:0.2 },
      { g:'pra', w:'Methadon',    p:'Comfortan',    r:'i.m.',  c:10,    lo:0.2,   hi:0.4 },
      { g:'pra', w:'Medetomidin', p:'Cepetor',      r:'i.m.',  c:1,     lo:0.125, hi:0.375, u:'m2' },
      { g:'pra', w:'Acepromazin', p:'Tranquisol KH',r:'i.m.',  c:0.5,   lo:0.01 },
      { g:'pra', w:'Midazolam',   p:'Dormicum',     r:'i.m.',  c:5,     lo:0.2,   hi:0.5 },
      { g:'pra', w:'Ketamin',                       r:'i.m.',  c:100,   lo:1,     hi:2 },

      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'i.v.',  c:10,    lo:2,     hi:4,    n:'nach Wirkung (30 Sekunden)' },
      { g:'ein', w:'Alfaxalon',   p:'Alfaxan',      r:'i.v.',  c:10,    lo:1,     hi:2 },
      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'DTI',   c:10,    lo:0.1,   hi:0.5,  u:'min' },

      { g:'ana', w:'Methadon',    p:'Comfortan',    r:'i.v.',  c:10,    lo:0.1,   hi:0.5,  n:'wenn es doch schmerzhaft wird und Butorgesic gegeben wurde; nach Wirkung (1 min)' },
      { g:'ana', w:'Fentanyl',    p:'Fentadon',     r:'i.v.',  c:0.05,  lo:0.001, hi:0.01 },
      { g:'ana', w:'Fentanyl',                      r:'DTI',   c:0.01,  lo:0.012, hi:0.036, u:'h' },   // 12–36 µg/kg/h, Tropf 10 µg/ml
      { g:'ana', w:'Ketamin',                       r:'i.v.',  c:100,   lo:1,     hi:8 },
      { g:'ana', w:'Ketamin',                       r:'DTI',   c:1,     lo:0.01,  hi:0.03, u:'min', n:'intraoperativ' },
      { g:'ana', w:'Lidocain',                      r:'i.v.',  c:10,    lo:1,     hi:2 },
      { g:'ana', w:'Lidocain',                      r:'DTI',   c:1,     lo:0.01,  hi:0.08, u:'min' },
      { g:'ana', w:'Lidocain',                      r:'s.c.',  c:10,    lo:8,     u:'max', n:'Höchstdosis' },

      { g:'not', w:'Atropin',                       r:'i.v.',  c:0.5,   lo:0.01,  hi:0.04, n:'30 s bis Wirkungseintritt, wirkt ca. 30 min' },
      { g:'not', w:'Adrenalin',                     r:'i.v.',  c:1,     lo:0.01,           n:'bei Asystolie alle 3–5 Minuten wiederholen' },
      { g:'not', w:'Dobutamin',                     r:'DTI',   c:5,     lo:0.001, hi:0.02, u:'min' },
      { g:'not', w:'Dopamin',                       r:'DTI',   c:1,     lo:0.001, hi:0.02, u:'min' },
      { g:'not', w:'Naloxon',                       r:'i.v.',  c:0.4,   lo:0.002, hi:0.02 },
      { g:'not', w:'Flumazenil',                    r:'i.v.',  c:0.1,   lo:0.01,  hi:0.08 },

      { g:'auf', w:'Ketamin',                       r:'DTI',   c:1,     lo:0.002, hi:0.005, u:'min', n:'postoperativ' }
    ]
  },

  katze: {
    name: 'Katze',
    revertor: 0.5,
    hinweise: [
      'Prämedikation mit Gabapentin: Dosis von Cepetor, Midazolam und Ketamin um ¼ reduzieren.',
      'Revertor i.m.: halbes Volumen von Cepetor. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'Meloxicam',   p:'Metacam',      r:'s.c.',  c:5,     lo:0.3 },
      { g:'pra', w:'Butorphanol', p:'Butorgesic',   r:'i.m.',  c:10,    lo:0.2 },
      { g:'pra', w:'Methadon',    p:'Comfortan',    r:'i.m.',  c:10,    lo:0.2,   hi:0.4 },
      { g:'pra', w:'Medetomidin', p:'Cepetor',      r:'i.m.',  c:1,     lo:0.01,  hi:0.04 },
      { g:'pra', w:'Midazolam',   p:'Dormicum',     r:'i.m.',  c:5,     lo:0.1,   hi:0.2 },
      { g:'pra', w:'Ketamin',                       r:'i.m.',  c:100,   lo:2,     hi:4 },
      { g:'pra', w:'Alfaxalon',   p:'Alfaxan',      r:'i.m.',  c:10,    lo:1 },

      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'i.v.',  c:10,    lo:2,     hi:4,    n:'nach Wirkung (30 Sekunden)' },
      { g:'ein', w:'Alfaxalon',   p:'Alfaxan',      r:'i.v.',  c:10,    lo:1,     hi:2 },
      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'DTI',   c:10,    lo:0.1,   hi:0.5,  u:'min' },
      { g:'ein', w:'Alfaxalon',   p:'Alfaxan',      r:'DTI',   c:10,    lo:6,     hi:8,    u:'h' },

      { g:'ana', w:'Methadon',    p:'Comfortan',    r:'i.v.',  c:10,    lo:0.1,   hi:0.4,  n:'wenn es doch schmerzhaft wird und Butorgesic gegeben wurde; nach Wirkung (1 min)' },
      { g:'ana', w:'Fentanyl',    p:'Fentadon',     r:'i.v.',  c:0.05,  lo:0.001, hi:0.005 },
      { g:'ana', w:'Fentanyl',                      r:'DTI',   c:0.01,  lo:0.0001,hi:0.0004, u:'min' },
      { g:'ana', w:'Ketamin',                       r:'i.v.',  c:100,   lo:1,     hi:8 },
      { g:'ana', w:'Ketamin',                       r:'DTI',   c:1,     lo:0.01,  hi:0.03, u:'min', n:'intraoperativ' },
      { g:'ana', w:'Lidocain',                      r:'i.v.',  c:10,    lo:0.5,   hi:1 },
      { g:'ana', w:'Lidocain',                      r:'DTI',   c:1,     lo:0.01,  hi:0.06, u:'min' },
      { g:'ana', w:'Lidocain',                      r:'i.v.',  c:10,    lo:6,     u:'max', n:'Höchstdosis' },

      { g:'not', w:'Atropin',                       r:'i.v.',  c:0.5,   lo:0.01,  hi:0.04, n:'bei Sinusbradykardie' },
      { g:'not', w:'Adrenalin',                     r:'i.v.',  c:1,     lo:0.01,           n:'bei Asystolie alle 3–5 Minuten wiederholen' },
      { g:'not', w:'Atropin (CPR)',                 r:'i.v.',  c:0.5,   lo:0.04,  hi:0.054, n:'nicht wiederholen!' },
      { g:'not', w:'Calciumgluconat',               r:'i.v.',  c:100,   lo:50,             n:'i.v. über 2–5 Minuten' },
      { g:'not', w:'Lidocain (VTach)',              r:'i.v.',  c:10,    lo:2,     hi:4,    n:'Boli über 1–2 Minuten, alle 5–10 Minuten wiederholen' },
      { g:'not', w:'Dopamin',                       r:'DTI',   c:0.2,   lo:0.001, hi:0.02, u:'min' },
      { g:'not', w:'Dobutamin',                     r:'DTI',   c:5,     lo:0.001, hi:0.02, u:'min' },

      { g:'auf', w:'Ketamin',                       r:'DTI',   c:1,     lo:0.002, hi:0.005, u:'min', n:'postoperativ' }
    ]
  },

  kaninchen: {
    name: 'Kaninchen',
    revertor: 1,
    hinweise: [
      'Revertor i.m.: gleiches Volumen wie Cepetor. Nach Ketamin 45 Minuten warten (außer im Notfall).'
    ],
    zeilen: [
      { g:'pra', w:'Meloxicam',   p:'Metacam',      r:'s.c.',  c:5,     lo:0.4,   hi:1.5 },
      { g:'pra', w:'Butorphanol', p:'Butorgesic',   r:'i.m.',  c:10,    lo:0.2,   hi:0.5 },
      { g:'pra', w:'Medetomidin', p:'Cepetor',      r:'i.m.',  c:1,     lo:0.1,   hi:0.15 },
      { g:'pra', w:'Ketamin',                       r:'i.m.',  c:100,   lo:10,    hi:30 },

      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'i.v.',  c:10,    lo:2,     hi:15,   n:'nach Wirkung (30 Sekunden)' },
      { g:'ein', w:'Alfaxalon',   p:'Alfaxan',      r:'i.v.',  c:10,    lo:1,     hi:5 }
      // Fentanyl-DTI Kaninchen: Werte im Rechner prüfen, dann eintragen
    ]
  },

  meerschweinchen: {
    name: 'Meerschweinchen',
    revertor: 1,
    hinweise: [
      'Revertor i.m.: gleiches Volumen wie Cepetor. Nach Ketamin 45 Minuten warten (außer im Notfall).',
      'Geschwächte oder kranke Tiere (nur Sedierung), i.m. oder s.c.: Midazolam 0,5 mg/kg und Butorgesic 0,5 mg/kg.'
    ],
    zeilen: [
      { g:'pra', w:'Meloxicam',   p:'Metacam',      r:'s.c.',  c:5,     lo:0.5,   hi:1 },
      { g:'pra', w:'Butorphanol', p:'Butorgesic',   r:'i.m.',  c:10,    lo:0.2,   hi:0.5 },
      { g:'pra', w:'Medetomidin', p:'Cepetor',      r:'i.m.',  c:1,     lo:0.08,  hi:0.12 },
      { g:'pra', w:'Ketamin',                       r:'i.m.',  c:100,   lo:15,    hi:40 },
      { g:'pra', w:'Midazolam',   p:'Dormicum',     r:'i.m.',  c:5,     lo:0.5,            n:'geschwächte oder kranke Tiere (nur Sedierung)' },

      { g:'ein', w:'Propofol',    p:'Narcofol',     r:'i.v.',  c:10,    lo:2,     hi:15 },
      { g:'ein', w:'Alfaxalon',   p:'Alfaxan',      r:'i.v.',  c:10,    lo:1,     hi:5 }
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

// Ausgangspräparate für die Mischung der Dauertropfe (Verdünnungsrechner).
// S = Konzentration des Präparats in mg/ml, p = Bezeichnung; fertig = wird nicht gemischt.
// Gemischt wird so: erst Lösungsmittel (NaCl 0,9 %) in die Spritze, dann Wirkstoff dazu.
window.MISCH = {
  Fentanyl:  { S: 0.05, p: 'Fentadon 50 µg/ml' },
  Ketamin:   { S: 100,  p: 'Ketamin 10 %' },
  Lidocain:  { S: 10,   p: 'Lidocain 10 mg/ml' },
  Dopamin:   { S: 10,   p: 'Dopamin 10 mg/ml' },
  Propofol:  { fertig: 'unverdünnt aus der Flasche' },
  Dobutamin: { fertig: 'Fertiglösung 50 ml, unverdünnt aufziehen', V: 50 }
};


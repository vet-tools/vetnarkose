# Hinweise für Claude

Projekt: **VetNarkose**, elektronisches Narkoseprotokoll für Tierarztpraxen (Tablet-PWA).
Auftraggeber ist Tierarzt und Praxisinhaber. Sprache im Projekt: Deutsch (Oberfläche, Commits, Doku).

Lies zuerst [docs/ENTWICKLUNG.md](docs/ENTWICKLUNG.md) – dort stehen Aufbau, Datenmodell und Testablauf.

## Regeln

- **Dosiswerte niemals erfinden, schätzen oder „ergänzen“.** Nur Werte aus dem Narkoserechner der Praxis
  oder ausdrücklich vom Nutzer genannte Werte in `dosen.js` eintragen. Bei Widersprüchen nachfragen.
  Fallen beim Prüfen Rechenfehler oder unplausible Werte auf, darauf hinweisen statt still korrigieren.
- `dosen.js` enthält nur Wirkstoffe und Dosierungen, keine Handelsnamen; Konzentrationen nur in den Einstellungen (`C.prep`).
- Die App dokumentiert, sie entscheidet nicht: Hinweise und Warnungen ja, Sperren nein.
- Vor größeren Änderungen den Plan kurz erklären; kleine, klar beschriebene Wünsche direkt umsetzen.
- Kanäle: `main` erscheint automatisch in der **Alpha** (/alpha/), die **Beta** (Hauptadresse) zeigt nur Releases.
  Ablauf: Änderung → CHANGELOG unter „Unveröffentlicht“ → push → Alpha testen → Release (nur auf Wunsch des Nutzers).
- `VERSION` in `sw.js` gibt es nicht mehr (Cache-Name kommt aus `version.js`); neue Dateien in `FILES` eintragen.
- Versionen MAJOR.MINOR.PATCH, Beta `0.x.y`, 1.0.0 vergibt der Nutzer. MINOR: Funktionen, Speicherformat und
  **jede Änderung an `dosen.js`**; PATCH: Fehler, Texte, Optik. Dosisänderungen im CHANGELOG unter „Dosisänderungen:“.
- Release vorbereiten („mach Version X.Y.Z“): CHANGELOG „Unveröffentlicht“ → `## X.Y.Z – JJJJ-MM-TT`, neuen leeren
  „Unveröffentlicht“ darüber, commit, push. Tags und GitHub-Releases kann Claude aus der Sitzung nicht anlegen
  (vom Proxy gesperrt): Der Nutzer veröffentlicht das Release auf GitHub (Releases → Draft a new release,
  Tag `vX.Y.Z` auf `main`). Den Text für die Release-Beschreibung aus dem CHANGELOG mitliefern.
- Speicherschlüssel immer über `load()`/`PFX` (Alpha hat das Präfix `alpha.`), nie direkt `localStorage`.
- Gespeicherte Daten älterer Versionen müssen weiter laden: neue Felder mit Vorgabewert nachrüsten,
  bei Formatwechsel Speicherschlüssel hochzählen und alte Daten übernehmen.
- Alle Werte aus Zustand/Einstellungen vor dem Einsetzen in HTML mit `esc()` behandeln.
- Kein Build-Schritt, keine externen Abhängigkeiten zur Laufzeit (offline!). Bibliotheken liegen in `lib/`.
- Vor dem Commit testen (lokaler Server + `tests/smoke_test.py`), Oberfläche im Quer- und Hochformat ansehen.
- Commits auf Deutsch, Betreff kurz, Text beschreibt das Was und Warum.

## Nützlich zu wissen

- Zielgerät: Android-Tablet (Lenovo Idea Tab) in Chrome, installiert als App; Bildschirm eher knapp,
  daher Eingaben möglichst einklappbar halten und der Verlaufstabelle Platz lassen.
- Die Praxis nutzt Vetera als Praxissoftware; das PDF ist das maßgebliche Dokument für die Akte.
- Offene Punkte: Revertor in mg statt Volumen (Faktoren Hund 5, Katze 2,5, Kaninchen/Meerschweinchen 5; für andere Alpha-2-Agonisten nachfragen), Hinweis bei ungewöhnlicher Konzentration, Praxis-Abweichungen bei Dosierungen, Kombi-Tröpfe (MLK, FK), Verdünnungsvorschlag passend zum Gewicht, Fentanyl-DTI Kaninchen (Werte vom Nutzer, im Rechner noch „Kontrollieren!“), Protokollliste, Export/Import der
  Einstellungen, zentrale Speicherung (Microsoft 365), Aufteilen von `index.html`.

# Änderungen

Versionen nach dem Schema MAJOR.MINOR.PATCH (siehe docs/ENTWICKLUNG.md, „Versionen und Releases“).
Jede Version hat einen Abschnitt `## X.Y.Z – JJJJ-MM-TT`; die App zeigt ihn beim ersten Start als „Was ist neu“.
Änderungen an den Dosistabellen stehen immer unter **Dosisänderungen:**.
Neue Einträge zuerst unter „Unveröffentlicht“ sammeln; beim Release wird daraus der Versionsabschnitt.

## Unveröffentlicht

- Messungen: Im Feld „Eingriff / Bemerkung“ steht ganz oben zusätzlich der Eintrag der letzten Messung.
- Verlauf, Ereignisse: Die Knöpfe ZSE, Zahn-Ex, Naht und OP-Ende entfallen (ZSE/Zahn-Ex weiter über „Eingriff / Bemerkung“ in den Messungen). Lokalanästhesie bleibt: bei Zahn-OPs mit Quadrantenwahl Q1–Q4, sonst als einzelner Knopf mit ml-Eingabe.
- Neuer Knopf „To-dos“ in der Kopfzeile (rechts neben „Letzte Messung“) für Zusatzleistungen, die der Tierhalter in der Einverständniserklärung angekreuzt hat. Beim ersten Öffnen Auswahl als Liste zum Ankreuzen (feste Punkte, FeLV/FIV-Test nur bei Katzen, beliebig viel Freitext) mit „Speichern“, danach Abhakliste mit Uhrzeit; „Auswahl ändern“ führt zurück. Der Knopf ist rot mit Anzahl, solange To-dos offen sind, grün mit ✓, wenn alle erledigt sind. Nicht im PDF. Neue Felder `todo`/`todoGesp` im Protokoll; ältere Protokolle laden unverändert.
- Kopfzeile: Der Knopf „+ Messung“ entfällt; Messungen werden über den Knopf in der Karte „Messungen“ eingegeben.
- Vorbereitung: Gewicht und ASA stehen jetzt im Bereich „Voruntersuchung“ statt bei „Patient und Team“ (Gewicht vor BCS, ASA zwischen Auskultation und Hinweisen).

## 0.3.0 – 2026-12-21

- Eingriff: Auswahl der Eingriffsarten Zahn-OP, Kastration ♀, Kastration ♂, Weichteil-OP, Bildgebung (CT/CBCT), Zahnkorrektur (Kaninchen/Nager). Das Feld „Eingriff / Bemerkung“ in den Messungen bietet je nach Eingriffsart passende Schritte an, dazu immer Vorbereitung, Umlagern, Beginn Eingriff, Naht, Ende Eingriff, Aufwachphase (bei unbekanntem Eingriff nur diese); Freitext bleibt möglich. Die Zahn-Knöpfe (Quadrant/Maßnahme) erscheinen nicht bei der Zahnkorrektur (Kaninchen/Nager).
- Medikamente während der Narkose: neues Feld „Bemerkung“. Die Bemerkung erscheint nur in der Verlaufstabelle (am Bildschirm und im PDF). Neues optionales Feld `b` im Protokoll; ältere Protokolle laden unverändert.
- Prämedikation, Medikamente während der Narkose und Dauertropfe (nicht bei der Einleitung): Erscheint der Dosis-Regler und die Felder sind noch leer, werden die Werte seiner Startposition sofort eingetragen (bisher erst nach dem ersten Verschieben). Bereits eingetragene Werte bleiben unverändert.
- Medikamente (Prämedikation, Einleitung, während der Narkose): Die ml sind in der Liste und im Eingabefeld fett hervorgehoben.
- PDF: Die Abschluss-Tabelle zeigt die Narkosedauer mit Uhrzeiten (wie die Uhr oben: erstes Einleitungsmedikament bzw. „Narkosebeginn“ bis sichere Brust-Bauchlage). Fehlt das Ende, steht dort „Ende nicht dokumentiert“.
- Tastatur: Kürzel von Operateur, Assistenz und Narkose in Großbuchstaben; Temperament, Puls, Schleimhäute, KFZ, Hautturgor, Auskultation und „Eingriff / Bemerkung“ beginnen klein.
- Medikamente während der Narkose: Ist der Bildschirm breit genug, dass Liste und Eingabe nebeneinander passen (z. B. großes Tablet quer), ist die Eingabe immer sichtbar und der Knopf „+ Medikament“ entfällt. Auf schmalen Bildschirmen bleibt es beim Knopf.

## 0.2.0 – 2026-12-13

- Propofol und Alfaxalon zur Einleitung (i.v.) werden nach Wirkung dosiert: Die App warnt nicht mehr, wenn die Dosis unter der Spanne liegt, nur noch darüber.
- Kurzanleitung als PDF: Knopf „Kurzanleitung (PDF)“ unter Einstellungen → „Über VetNarkose“, auch offline verfügbar.
- Fehler und Unstimmigkeiten lassen sich über ein Meldeformular auf GitHub melden (siehe README, „Fehler melden“).
- Fehler behoben: Wurde die App zum ersten Mal geöffnet und danach ein Update angeboten, lud „Aktualisieren“ die neue Version nicht sofort, sondern erst beim nächsten Start.
- Lizenz: VetNarkose steht jetzt unter der EUPL-1.2 (© 2026 Andreas Gebel). Copyright- und Lizenzhinweis unter Einstellungen → „Über VetNarkose“, Datei LICENSE im Projekt.

**Dosisänderungen:** keine Dosiswerte geändert. In den Dosistabellen sind Propofol und Alfaxalon i.v. (Einleitung) bei Hund, Katze, Kaninchen und Meerschweinchen als „nach Wirkung“ markiert (nur Warnverhalten).

## 0.1.0 – 2026-12-13

Erstes Release. Ab jetzt gibt es Versionsnummern und zwei Kanäle.

- **Beta** (Hauptadresse) zeigt nur freigegebene Versionen und weist sichtbar darauf hin, dass es eine Testversion ist: bitte mit erhöhter Vorsicht verwenden und Werte gegenprüfen.
- **Alpha** (/alpha/) zeigt den aktuellen Entwicklungsstand, nur zum Testen, mit eigenen, getrennten Daten.
- Updates kommen nicht mehr von selbst: Bei einer neuen Version erscheint „Neue Version verfügbar“, übernommen wird sie erst mit „Aktualisieren“ – und nicht während einer laufenden Narkose.
- Versionsnummer im Kopf, unter Einstellungen → „Über VetNarkose“ und im PDF-Fuß (mit Hinweis „Dosistabellen: Standard“).
- „Was ist neu“ beim ersten Start einer neuen Version.
- Funktionsumfang wie bisher: Protokoll, Rechner, Dauertropfe mit Verdünnungsrechner, Lokalanästhesie mit Lidocain-Zähler, Konzentrationen aus den Einstellungen, PDF.

**Dosisänderungen:** keine.

## Entwicklungsstand vor 0.1.0

Interne Stände v1–v38 (Service-Worker-Version), vor Einführung der Versionsnummern.

### v38
- DTI ändern: Keine falsche Warnung „Konzentration weicht ab“ mehr, wenn die Mischung leicht vom Rechnerwert abweicht (z. B. Ketamin 0,9901 statt 1 mg/ml). Die Rechnerzeile im DTI-Feld rechnet die ml/h mit der tatsächlichen Konzentration.

### v37
- Fehler behoben: Lief beim Update auf v36 kurz die neue App mit der alten Dosistabelle aus dem Zwischenspeicher, wurden die Einstellungen ohne Wirkstoff-Zuordnung übernommen; danach fehlten die Dosis-Regler bei den Medikamenten. Die App ordnet solche Einträge beim Start jetzt selbst neu zu.
- Service Worker lädt alle Dateien zuerst aus dem Netz (offline weiter aus dem Cache), damit App und Dosistabelle immer zusammenpassen.

### v36
- Konzentrationen kommen nur noch aus einer Liste in den Einstellungen („Wirkstoffe und Konzentrationen“). Rechner, Medikamenteneingabe, Verdünnungsrechner, Lidocain-Zähler und PDF rechnen damit einheitlich (vorher konnten Eingabe und Rechner bei geänderter Konzentration verschiedene ml zeigen).
- Mehrere Konzentrationen je Wirkstoff möglich, eine davon als Standard; Spalte „Flasche ml“ für Fertiglösungen (Dobutamin 50 ml).
- `dosen.js` ohne Präparate und Handelsnamen, Wirkstoffe mit fester Kennung; Hinweistexte nennen Wirkstoffe (Medetomidin, Atipamezol, Butorphanol). Dosierungen unverändert.
- Lokalanästhesie: Lidocain-Konzentration wählbar (Einträge mit Häkchen „LA“), wird bei jeder Gabe gespeichert und in Verlauf und PDF angezeigt.
- Einstellungen werden aus `narko.cfg.v3` übernommen (neuer Schlüssel `narko.cfg.v4`); ältere Protokolle laden und rechnen unverändert.

### v35
- Lokalanästhesie bei allen Eingriffen (Zahn-OP mit Quadranten): Menge Lidocain 1 % optional erfassen, wird als Gabe mit Appl. „LA“ gespeichert.
- Zähler für die kumulative Lidocain-Höchstdosis (LA, i.v., DTI zusammen): Anzeige im Verlauf, beim Eintragen, im DTI-Feld (Zeit bis zur Höchstdosis), im Rechner und im PDF; Hinweis ab 80 % und bei Erreichen.

### v34
- Rechner Hund und Katze: Lidocain-Höchstdosis als „Kumulative Höchstdosis alle Appl.-Arten“, Applikation „alle“.

### v33
- Rechner: Hinweise bei Propofol („nach Wirkung“) und Methadon i.v. entfernt; Abschnitt „Aufwachphase“ heißt jetzt „Postoperativ“.

### v31–v32
- DTI: Beim Auswählen eines Wirkstoffs wird die Dosis auf den Startwert des Reglers (unteres Ende der Spanne) gesetzt, sodass Rate und Laufzeit sofort berechnet sind.

### v30
- DTI: Regler „Verdünnung“ (stärker verdünnt bis unverdünnt) in aufziehbaren Stufen der gewählten Spritze; Dosis bleibt, Rate und Laufzeit werden neu berechnet; Hinweis bei eigener Verdünnung statt Standard.

### v29
- DTI: Laufzeit der Spritze direkt am Schieberegler, aktualisiert sich beim Verschieben.

### v28
- Verdünnungsrechner für Einzeltröpfe: Mischanleitung (erst NaCl, dann Wirkstoff dazu) für 50-, 20- und 10-ml-Spritzen auf Basis der Konzentrationen im Rechner; tatsächliche Konzentration wird verwendet; Laufzeit der Spritze bei höchster bzw. eingestellter Rate; Mischung im DTI gespeichert und im PDF.
- Einstellungen: Skalenteilung der Perfusor-Spritzen.

### v27
- Rechner Hund: Fentanyl-DTI korrigiert auf 0,012–0,036 mg/kg/h (12–36 µg/kg/h) bei 0,01 mg/ml (Fentanyl-Tropf 10 µg/ml).

### v26
- Rechner Hund: Fentanyl-DTI ergänzt (0,0002–0,0006 mg/kg/h, 0,001 mg/ml) nach Korrektur im Narkoserechner der Praxis.

### v25
- Hinweis-Freitextfelder bei Patient/Team und Voruntersuchung (auch im PDF); Felder Operateur, Assistenz, Narkose schmal für Kürzel.

### v24
- Bei „Sichere Brust-Bauchlage“ bleiben Narkosedauer und „Letzte Messung“ stehen (abgeblendet mit ■), keine Rot-Erinnerung mehr.

### v23
- Ereignisse nicht mehr in den Einstellungen konfigurierbar.
- Eingriff „Zahn-OP“ auswählbar: Ereignisse dann mit Quadranten Q1–Q4 (Mehrfachauswahl) kombiniert mit ZSE, Zahn-Ex, Naht oder Lokalanästhesie; ohne OP-Beginn.

### v22
- Verlauf: „+ Messung“ zusätzlich neben „+ Ereignis“; Liste „Medikamente während der Narkose“ ein- und ausklappbar (Pfeil), eingeklappt mit Anzahl.

### v21
- Knöpfe vereinheitlicht: „+ DTI“ und „+ Ereignis“ (geöffnet jeweils „Schließen“).

### v20 – 12.12.2026
- Medikamente während der Narkose: Eingabe nur noch auf Knopfdruck („+ Medikament“), Liste in voller Breite.

### v19
- Voruntersuchung: Auswahlfeld BCS (1/9–9/9), auch im PDF.

### v18
- Infusion: 10 ml/kg/h vorausgewählt.

### v16–v17
- IV-Katheter: Position als Auswahlfeld (VGM re/li, HGM re/li) mit Freitext, Größe als Auswahl (Violett, Gelb, Blau, Rosa).

### v15
- Einleitung: Medikament zunächst ohne Dosis eintragen (Liste zeigt Spanne aus dem Rechner); „jetzt“ fragt die tatsächlich gespritzte Menge ab.

### v14
- Jeder Dauertropf erhält eine eigene Spalte in der Verlaufstabelle und im PDF (Rate zum Messzeitpunkt).
- Infusionslösungen in den Einstellungen bearbeitbar; erste Lösung wird vorausgewählt.

### v13
- Atipamezol-Vorschlag aus gegebenem Medetomidin (Katze halbes, andere gleiches Volumen), bereits gegebene Menge wird abgezogen.
- Hinweis, wenn die letzte Ketamin-Gabe weniger als 45 Minuten zurückliegt.

### v12
- Intubation als Knopf „Intubiert – jetzt“ in der Vorbereitung statt als Ereignis.

### v10–v11
- Ereignisse in den Einstellungen konfigurierbar; neue Standardliste mit ZSE, Zahn-Ex, Lokalanästhesie Q1–Q4.
- Tabelle vergrößern/verkleinern über Pfeil neben „Messungen“.

### v9
- Narkosedauer zählt ab dem ersten gegebenen Einleitungsmedikament.
- Route wird passend zur Phase vorausgewählt.
- DTI-Auswahl nur noch mit Medikamenten, die eine DTI-Dosierung haben.

### v7–v8
- Messeingabe einklappbar („+ Messung“ in der Kopfleiste), Ansicht „Tabelle groß“.

### v6
- Dosis aus dem Rechner übernehmen: Knopf bei festem Wert, Schieberegler bei Spanne (Medikamente, DTI, Infusion).

### v5
- Eigener Bereich „Infusionen“ im Verlauf mit Grundinfusion und Dauertropfen.

### v4
- Narkoserechner (Hund, Katze, Kaninchen, Meerschweinchen) mit Mengen in ml bzw. ml/h, Hinweise bei Dosis außerhalb der Spanne.
- Dauertropfe: hinzufügen, Rate ändern, stoppen; im Verlauf und im PDF.

### v1–v3 – 12.12.2026
- Erste Version als installierbare, offline-fähige Web-App: Vorbereitung, Verlauf mit Messungen, Ereignisse, Medikamente, Abschluss, PDF.
- App-Symbol mit QRS-Komplex.

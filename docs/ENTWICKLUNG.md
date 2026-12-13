# VetNarkose – Entwicklerdokumentation

Diese Datei beschreibt den Aufbau des Codes, damit jemand ohne Vorwissen daran weiterarbeiten kann.
Für Anwender siehe [README.md](../README.md), für die Versionsgeschichte [CHANGELOG.md](../CHANGELOG.md).

## Überblick

VetNarkose ist eine reine Web-App (PWA) ohne Build-Schritt und ohne Server-Logik.
Sie wird über GitHub Pages in zwei Kanälen ausgeliefert (Beta und Alpha, siehe unten), auf dem Tablet
installiert und läuft danach offline. Alle Daten liegen im Browser des jeweiligen Geräts.
Das maßgebliche Dokument ist das PDF, das in die Patientenakte (Vetera) gelegt wird.

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette App: Oberfläche (HTML), Gestaltung (CSS) und Logik (JavaScript) |
| `dosen.js` | Dosistabellen des Narkoserechners je Tierart und allgemeine Werte (Infusion, O2 …) |
| `sw.js` | Service Worker: speichert alle Dateien einer Version für den Offline-Betrieb, Updates |
| `version.js` | Kanal und Version; im Repo `dev`, beim Ausliefern von der Action geschrieben |
| `CHANGELOG.md` | Änderungen je Version; wird mit ausgeliefert für „Was ist neu“ |
| `.github/` | Action und Skript für die Auslieferung (Beta/Alpha) |
| `manifest.webmanifest` | App-Name, Symbole, Farben – nötig für „App installieren“ |
| `lib/` | Lokale Kopien von jsPDF 2.5.1 und jspdf-autotable 3.8.2 (PDF-Erzeugung) |
| `icons/` | App-Symbole (blaues Quadrat mit QRS-Komplex), normal und „maskable“ für Android |

## Kanäle: Beta und Alpha

| Kanal | Adresse | Inhalt | Für wen |
|---|---|---|---|
| **Beta** | https://vet-tools.github.io/vetnarkose/ | letztes freigegebenes Release (Git-Tag `vX.Y.Z` mit GitHub-Release) | Testpraxen, eigene OP-Tablets |
| **Alpha** | https://vet-tools.github.io/vetnarkose/alpha/ | immer der aktuelle Stand von `main` | nur Entwickeln und Testen |

- Ausgeliefert wird per GitHub Action (`.github/workflows/pages.yml`, Pages-Quelle „GitHub Actions“).
  Sie läuft bei jedem Push auf `main`, bei jedem veröffentlichten Release und auf Knopfdruck.
  `.github/scripts/build-site.sh` kopiert das letzte Release nach `_site/` und `main` nach
  `_site/alpha/` und schreibt je Kanal `version.js`. Die App selbst wird nicht gebaut.
- `version.js` im Repo steht auf `kanal:'dev'` (lokal: Anzeige „Entwicklung“, kein Service Worker).
- **Speicher-Trennung:** Beide Kanäle liegen auf demselben Origin. Unter `/alpha/` stellt die App allen
  `localStorage`-Schlüsseln `alpha.` voran (`alpha.narko.v1` …), erkannt am Pfad (`KANAL`, `PFX` in
  `index.html`). Die Beta behält die alten Schlüssel ohne Präfix, damit vorhandene Daten bleiben.
  Caches heißen `vetnarkose-beta-…` bzw. `vetnarkose-alpha-…`; jeder Kanal räumt nur seine auf.
- Die Alpha zeigt einen roten Balken, die Beta einen gelben Hinweis „Beta-Testversion – erhöhte Vorsicht“.
  Kanal und Version stehen im Kopf, unter Einstellungen → „Über VetNarkose“ und im PDF-Fuß.

## Service Worker und Updates

- Jede Version legt beim Installieren **alle** Dateien (`FILES` in `sw.js`) in einen eigenen Cache und
  liefert danach nur daraus („Version zuerst“). App, `dosen.js` und `CHANGELOG.md` gehören so immer
  zur selben Version, und offline läuft alles.
- Der Cache-Name wird aus `version.js` gebildet (Kanal, Version, Commit, Datum). **`VERSION` von Hand
  hochzählen entfällt.** Der Browser erkennt eine neue Version, weil sich `version.js` bei jeder
  Auslieferung ändert (`register(…, {updateViaCache:'none'})`).
- **Beta:** Eine neue Version installiert sich im Hintergrund und wartet. Die App zeigt „Neue Version
  verfügbar“; „Aktualisieren“ ist gesperrt, solange eine Narkose läuft (`narkoseLaeuft()`: Protokoll
  enthält etwas, aber noch kein Narkoseende und keine sichere Brust-Bauchlage). Danach schickt die App
  `SKIP_WAITING` und lädt neu. Nach Updates wird beim Öffnen und alle 30 Minuten gesucht.
- **Alpha:** übernimmt neue Versionen sofort (`skipWaiting`) und lädt neu, auch während einer
  (simulierten) Narkose. Suche alle 5 Minuten.
- Der Beta-Service-Worker (Bereich `/vetnarkose/`) fängt Anfragen unter `/vetnarkose/alpha/` nicht ab.
- **Was ist neu:** Beim ersten Start einer neuen Beta-Version zeigt die App die CHANGELOG-Abschnitte
  seit der zuletzt gesehenen Version (Schlüssel `narko.seen`). Der Knopf „Was ist neu?“ unter
  Einstellungen zeigt sie jederzeit.
- Neue Dateien, die offline verfügbar sein müssen, in `FILES` in `sw.js` eintragen.

## Ablauf: Änderung → Alpha → Release (Beta)

1. Änderung machen, lokal testen (`tests/smoke_test.py`), CHANGELOG unter **„Unveröffentlicht“**
   ergänzen, auf `main` pushen. Nach ca. 1–2 Minuten ist sie in der **Alpha**.
2. In der Alpha auf dem Tablet ausprobieren.
3. Freigeben – entweder:
   - Claude sagen „mach Version X.Y.Z als Release“: Claude bereitet CHANGELOG und Commit vor; das Release
     selbst (Tag) wird auf GitHub veröffentlicht, weil Claude keine Tags/Releases anlegen darf, oder
   - selbst: CHANGELOG-Abschnitt „Unveröffentlicht“ in `## X.Y.Z – JJJJ-MM-TT` umbenennen (neuen leeren
     „Unveröffentlicht“ darüber), committen, pushen; dann auf GitHub „Releases → Draft a new release“,
     „Choose a tag“: `vX.Y.Z` eingeben („Create new tag on publish“), Ziel `main`, Titel „VetNarkose X.Y.Z“,
     Beschreibung = CHANGELOG-Abschnitt, „Publish release“.
4. Die Action liefert das Release als **Beta** aus. Die Tablets zeigen „Neue Version verfügbar“.

Die Action bricht ab (Beta bleibt auf dem alten Stand), wenn im CHANGELOG des Releases der Abschnitt
`## X.Y.Z` fehlt oder wenn sich `dosen.js` seit dem letzten Release geändert hat, die Version aber nur
ein PATCH ist.

## Versionen

Schema **MAJOR.MINOR.PATCH**. Während der Beta `0.x.y`; die `1.0.0` vergibt der Praxisinhaber selbst.

- **MINOR:** neue Funktionen, Änderungen am Speicherformat und **jede Änderung an `dosen.js`**
  (nie als Patch). Dosisänderungen ausdrücklich im CHANGELOG unter **„Dosisänderungen:“** nennen –
  sie erscheinen damit auch in „Was ist neu“.
- **PATCH:** nur Fehlerbehebungen, Texte, Optik.
- Die Alpha hat keine eigene Nummer; sie zeigt „Alpha · nach <letztes Release> · <Datum Uhrzeit> · <Commit>“.
- Im PDF-Fuß steht die Version und „Dosistabellen: Standard“ (später „Praxiswerte“, sobald es
  Praxis-Abweichungen gibt).

## Aufbau von index.html

Die Datei ist von oben nach unten so gegliedert:

1. **Kopf** (`<head>`): Manifest, Symbole, gemeinsame CSS-Variablen (Farben, auch Dunkelmodus).
2. **Kopfleiste** (`<header>`): Patientenzeile, Narkosedauer, „Letzte Messung“ (rot, wenn fällig),
   Knopf „+ Messung“ (nur im Verlauf), Reiter.
3. **Reiter** (`<section class="tab">`), jeweils mit eigenem kleinen `<style>`-Block davor:
   - `t-vor` Vorbereitung: Patient/Team, Voruntersuchung, Prämedikation, Einleitung, IV-Katheter, Intubation
   - `t-ver` Verlauf: Messeingabe (ausklappbar), Infusionen/DTI, Medikamente während der Narkose, Tabelle
   - `t-rec` Rechner
   - `t-abs` Abschluss & PDF
   - `t-set` Einstellungen
4. **Skripte** am Ende: jsPDF, autotable, `dosen.js`, dann das App-Skript in einem Block `{ … }`.

Das App-Skript ist mit Kommentaren in Abschnitte geteilt:

| Abschnitt | Inhalt |
|---|---|
| (Anfang) | Hilfsfunktionen `$`, `$$`, `esc` (HTML-Escaping), Laden/Speichern, `hm` (Uhrzeit), `fromHM`, `num`, `fmt`, `fmtS` |
| `Konzentrationen` | Konzentrationsliste `C.prep` als einzige Quelle für mg/ml: `stdPrep(w)` (Standard je Wirkstoff), `pLabel()` (Anzeigename, mit mg/ml wenn ein Wirkstoff mehrere Einträge hat), `resolve(text)` (eingegebener Name → Eintrag bzw. Wirkstoff-Kennung, Indikation in Klammern), `wOf(eintrag)` (gespeicherte Kennung oder über den Namen) |
| `Lidocain` | Kumulative Höchstdosis: `lidoGiven()` summiert alle Lidocain-Gaben (inkl. LA mit der bei der Gabe gespeicherten Konzentration; alte LA-Einträge ohne Konzentration = 10 mg/ml) und die bis jetzt gelaufene DTI-Menge (Rate × Konzentration × Zeit); `lidoMax()` aus der `max`-Zeile in `dosen.js`; Anzeige `renderLido()` (jede Sekunde über `tick()`) |
| `Dosis übernehmen` | `setupPick()`: Knopf (fester Wert) bzw. Schieberegler (Spanne) unter Eingabefeldern |
| `Dosistabellen` | Zugriff auf `dosen.js`: `tab()`, `kg()`, `bsa()`, `zName()`, `rowC()` (Konzentration einer Zeile: DTI-Arbeitskonzentration oder Standard aus `C.prep`), `amount()`, `rowsFor()`, `medHint()` |
| `Tabs` | Reiterwechsel, `goTab()`, „+ Messung“, Tabelle groß/klein |
| `Bound fields` | Alle Felder mit `data-b="bereich.feld"` werden automatisch in den Zustand geschrieben |
| `Header` | `start()` (Narkosebeginn = erstes gegebenes Einleitungsmedikament), `endT()` (Ende = Sichere Brust-Bauchlage, Uhren bleiben stehen), `tick()` jede Sekunde; Rot-Erinnerung nur ohne Narkoseende/Brust-Bauchlage |
| `Medications` | Medikamentenformulare der drei Phasen, `medForm()`, `renderMeds()`, Route vorauswählen, Atipamezol-Vorschlag, Einleitung „jetzt“ mit Mengenabfrage |
| `Entry panel` | Messeingabe: Felder `F`, Eintragen/Ändern/Löschen |
| `Events` | Ereignisknöpfe: allgemeine Ereignisse (`GEN`); bei Eingriff „Zahn-OP“ zusätzlich Quadranten Q1–Q4 (Mehrfachauswahl) und Maßnahmen (`ZAKT`), ohne OP-Beginn. Intubation-Knopf, Einstellungen für Infusionslösungen |
| `Table` | `timeline()` (alle Einträge zeitlich sortiert), dynamische DTI-Spalten (`tcols()`, `dtiRateAt()`), `renderTable()` |
| `Chart` | Verlaufskurve (SVG), nur auf Knopfdruck sichtbar |
| `Verdünnungsrechner` | `mix(name, Zielkonzentration, Spritze)`: sucht eine auf der Spritzenskala ablesbare NaCl-Menge und die Wirkstoffmenge (kleine Spritze: 0,01/0,1/0,2 ml), Abweichung höchstens 1 %, bevorzugt runde Mengen und größeres Volumen; Ausgangslösung = Standard-Konzentration des Wirkstoffs aus `C.prep`; DTI-Zeilen ohne `c` laufen unverdünnt (mit `V` als Fertiglösung); `dauer()` für die Laufzeit. `mixOptions()` liefert die aufziehbaren Stufen für den Regler „Verdünnung“ im DTI-Feld (Wirkstoff in Skalenschritten, sehr kleine Mengen in 0,1-ml-Schritten zu voller Spritze; ab ¼ der Standardkonzentration bis unverdünnt) |
| `Rechner` | `renderRec()` inkl. Mischzeile je Dauertropf, „Übernehmen“ in Medikamentenformular bzw. DTI |
| `Dauertropfe` | DTI hinzufügen/ändern/stoppen, `openDti()`, `renderDti()` |
| `Infusion` | Grundinfusion: Start, Ratenänderung, Stopp, `renderInf()` |
| `Settings` | Liste „Wirkstoffe und Konzentrationen“ (Standard, Phasen, LA, Flasche ml), Messintervall |
| `Reset` | „Neues Protokoll“ (zweimal tippen) |
| `PDF` | `buildPdf()` mit jsPDF/autotable, Speichern als Download |
| `Init` | Erstes Zeichnen, Service Worker registrieren, dauerhaften Speicher anfordern |

Gerendert wird bewusst einfach: Funktionen bauen HTML-Strings und setzen `innerHTML`.
**Alle Werte aus dem Zustand gehen durch `esc()`**, bevor sie in HTML landen.

## Datenmodell

### Protokoll (`localStorage`-Schlüssel `narko.v1`)

Ein einziges laufendes Protokoll pro Gerät, als JSON-Objekt `S`:

```js
{
  p:   { name, besitzer, tierart, rasse, alter, geschl, gewicht, asa, eingriff, op, ass, nar, hinweis },
  v:   { temperament, hf, af, puls, sh, kfz, turgor, temp, bcs, ausk, hinweis },        // Voruntersuchung
  i:   { pos, size, tubus, tubzeit },                                            // IV-Katheter, Tubus, Intubation (HH:MM)
  a:   { ende, extub, bbl, notiz },                                              // Abschluss (Zeiten als HH:MM)
  meds:[ { ph: 'pra'|'ein'|'int', n, mgkg, mg, ml, r, t, la } ],                 // t = Zeitstempel ms oder null (noch nicht gegeben); r 'LA' = Lokalanästhesie, la = Quadranten
  rows:[ { t, hf, spo2, etco2, fico2, af, temp, map, iso, kiefer, palp, atm, warm, inf, lage, ein } ],  // Messungen
  ev:  [ { t, text } ],                                                          // Ereignisse
  infs:[ { id, n, ch:[ { t, r } ], stop } ],                                     // Grundinfusion(en), r = ml/h
  dti: [ { id, n, c, u: 'min'|'h', ch:[ { t, d, r } ], stop, mix, V } ]        // Dauertropfe: c mg/ml, d Dosis, r ml/h, mix Mischanleitung, V Volumen ml
}
```

- Werte aus Eingabefeldern bleiben Text (z. B. `"27,4"`); gerechnet wird mit `num()`, das Komma versteht.
- `rows[].inf` wird beim Eintragen einer Messung aus der laufenden Infusion gefüllt.
  Die DTI-Spalten der Tabelle werden dagegen aus `dti[].ch` zum Zeitpunkt der Messung berechnet.
- Neue Felder immer mit Vorgabewert nachrüsten (siehe `S.dti=S.dti||[]`), damit ältere gespeicherte Protokolle weiter laden.

### Einstellungen (`localStorage`-Schlüssel `narko.cfg.v4`)

```js
{
  prep:   [ { w, n, c, std, ph: { pra, ein, int, la }, V } ],
          // Wirkstoffe und Konzentrationen – einzige Quelle für mg/ml.
          // w = Wirkstoff-Kennung aus dosen.js (null bei freiem Namen), n = eingegebener Name,
          // c = mg/ml, std = Standard für Rechner/DTI, wenn ein Wirkstoff mehrere Einträge hat,
          // ph = in welcher Liste vorgeschlagen (la = Lokalanästhesie), V = Flasche ml (Fertiglösung)
  intv:   5,                                      // Messintervall in Minuten
  sols:   [ 'Sterofundin ISO', … ],               // Infusionslösungen, die erste ist vorausgewählt
  skala:  { 50: 1, 20: 1, 10: 0.5 },              // Skalenteilung der Perfusor-Spritzen in ml
  spr:    50                                      // gewählte Spritzengröße für die Mischanleitung
}
```

Beim Wechsel auf ein neues Format den Schlüssel hochzählen (`narko.cfg.v5`) und im Code die
Übernahme aus dem alten Schlüssel ergänzen, wie es für v3 → v4 gemacht ist (`drugs` → `prep`,
Wirkstoff über den Namen zugeordnet, Dopamin und Dobutamin ergänzt; v3 bleibt im Speicher stehen).

Gespeicherte Gaben (`meds[]`) enthalten ab v36 zusätzlich `w` (Wirkstoff-Kennung) und `c`
(Konzentration bei der Gabe), DTIs zusätzlich `w`. Ältere Einträge ohne diese Felder werden über
den Namen zugeordnet (auch die alten Namen „Cepetor“ und „Revertor“).

### Einstellungen und Protokolle gelten pro Gerät

Es gibt noch keine zentrale Speicherung und keinen Export/Import der Einstellungen.
Geplant ist eine Speicher-Schnittstelle mit wählbarem Ziel (lokal, Microsoft 365/SharePoint,
eigener Server), siehe „Ausblick“.

## Dosistabellen (dosen.js)

`window.DOSEN` enthält je Tierart (`hund`, `katze`, `kaninchen`, `meerschweinchen`) Hinweise und Zeilen.
Die Felder sind am Anfang der Datei erklärt. Wichtig:

- `u` bestimmt die Rechnung: `kg` (Standard) = mg/kg → ml; `m2` = mg/m² Körperoberfläche
  (Hund: `10,1 · Gewicht_g^(2/3) / 10000`); `min`/`h` = Dauertropf → ml/h; `max` = Höchstdosis.
- `g` bestimmt die Gruppe im Rechner und welche Route in welcher Phase vorausgewählt wird
  (`pra` → Prämedikation, `ein` → Einleitung, `ana`/`not`/`auf` (postoperativ) → während der Narkose).
- `dosen.js` enthält nur Wirkstoffe (`w` = Kennung aus `window.WIRKSTOFFE`) und Dosierungen,
  keine Präparate, Handelsnamen oder Präparat-Konzentrationen. Die ml rechnet die App mit der
  Konzentration aus den Einstellungen (`C.prep`). Nur Dauertropfe haben `c` = Arbeitskonzentration
  der Mischung; fehlt `c`, läuft der Tropf unverdünnt.
- `ind` unterscheidet Zeilen desselben Wirkstoffs nach Indikation (z. B. „Atropin (CPR)“).
- `nw:1` = nach Wirkung dosiert (Propofol, Alfaxalon i.v. zur Einleitung): Die Medikamenten-Eingabe warnt
  nur, wenn die Dosis über der Spanne liegt, nicht darunter.
- Die Kurzanleitung `docs/VetNarkose-Kurzanleitung.pdf` wird mit ausgeliefert (in `FILES` von `sw.js`, Knopf unter
  „Über VetNarkose“); beim Ersetzen den Dateinamen beibehalten.
- Tierarten ohne Tabelle (z. B. Chinchilla) bekommen keinen Rechner, die App funktioniert sonst normal.
- Atipamezol hat eine Sonderregel im Code (`atipCalc`): Volumen = gegebenes Medetomidin-Volumen,
  bei Katzen die Hälfte, abzüglich bereits gegebenem Atipamezol.

**Dosiswerte nie schätzen oder ergänzen.** Werte kommen ausschließlich aus dem Narkoserechner der Praxis
bzw. von der verantwortlichen Tierärztin oder dem verantwortlichen Tierarzt. Offen ist derzeit:
Fentanyl-DTI beim Kaninchen (im Rechner der Praxis noch als „Kontrollieren!“ markiert).

## PDF

`buildPdf()` baut das PDF mit jsPDF und autotable (A4 hoch): Kopf, Voruntersuchung, Medikamente der
drei Phasen, Infusionen/Dauertropfe, IV-Katheter/Tubus, Verlaufstabelle mit farbigen Spalten
(HF, EtCO2, Temp, MAP wie auf dem Papierbogen) und dynamischen DTI-Spalten, Abschluss, Fußzeile mit Seitenzahl.
Die Standardschrift Helvetica kann deutsche Umlaute, aber keine Tiefstellung, daher „SpO2“, „EtCO2“.

Gespeichert wird per Download. In einem claude.ai-Artifact (früherer Prototyp) läuft das Speichern über
die `downloads`-Schnittstelle von Claude; dieser Zweig ist im Code noch vorhanden und schadet nicht.

## Testen

Vor jedem Commit:

1. Lokal starten: `python3 -m http.server 8765` im Projektordner, dann http://localhost:8765/ öffnen.
2. Automatischer Rauchtest (Playwright, siehe `tests/smoke_test.py`):
   `pip install playwright && playwright install chromium`, Server starten, dann `python3 tests/smoke_test.py`.
   Der Test spielt einen Narkoseablauf durch, prüft einige Rechenwerte gegen den Narkoserechner und erzeugt ein PDF.
3. Bei Änderungen an der Oberfläche auch im Hochformat (ca. 800 px breit) ansehen.
4. Bei Änderungen am Rechner die Mengen mit dem Narkoserechner der Praxis vergleichen.

Der Service Worker ist nur unter HTTPS aktiv (nicht auf localhost über http). Offline-Verhalten
deshalb auf der veröffentlichten Seite prüfen.

## Bekannte Grenzen und Ausblick

- Ein Protokoll pro Gerät; „Neues Protokoll“ löscht das alte. Geplant: Protokollliste, Abschluss sperrt.
- Speicherung nur lokal. Geplant: Speicher-Schnittstelle mit wählbarem Ziel; zentrale Speicherung
  (Microsoft 365/SharePoint), damit bei Tablet-Ausfall ein anderes Tablet übernehmen kann.
- Dosistabellen nur im Code änderbar (`dosen.js`), noch nicht in der App.
- Kein Export/Import der Einstellungen für ein zweites Tablet.
- `index.html` ist groß; vor größeren Erweiterungen in mehrere Dateien aufteilen
  (Oberfläche, Rechner, Infusionen, PDF, Speicherung). Neue JS-Dateien dann in `sw.js` → `FILES` eintragen.
- Monitor-Anbindung (Mindray uMEC12) wäre nur mit nativer App möglich und ist nicht geplant.

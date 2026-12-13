# VetNarkose

Elektronisches Narkoseprotokoll für Tierarztpraxen – gedacht für ein Tablet im OP.

**App öffnen:** https://vet-tools.github.io/vetnarkose/

## Was die App kann

- Patient, Team und Voruntersuchung erfassen
- Prämedikation und Einleitung: Dosis in mg/kg eintragen, mg und ml werden berechnet; erst eintragen, dann beim Geben auf „jetzt“ tippen
- Verlauf: HF, SpO2, EtCO2, FiCO2, AF, Temperatur, MAP, Iso, Reflexe, Atmung, Warmluft, Infusion, Lage – mit Uhrzeit
- Ereignisse (OP-Beginn, OP-Ende, Iso aus, Extubation …); bei Zahn-OPs Quadranten Q1–Q4 kombiniert mit ZSE, Zahn-Ex, Naht, Lokalanästhesie
- Medikamente während der Narkose
- Dauertropfe (DTI) mit Start, Ratenänderung und Stopp; Rate in ml/h wird aus der Dosis berechnet und umgekehrt
- Narkoserechner je Tierart (Hund, Katze, Kaninchen, Meerschweinchen) mit Mengen in ml bzw. ml/h, Infusionsrate, O2-Flow, Atemminutenvolumen und Beutelgröße; Hinweis, wenn eine eingetragene Dosis außerhalb der Spanne liegt
- Erinnerung, wenn die nächste Messung fällig ist
- PDF für die Patientenakte

## Installation auf dem Tablet

1. Die Adresse oben in Chrome öffnen.
2. Chrome-Menü (⋮) → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
3. Danach läuft die App auch ohne Internet.

## Wichtig

- Die App ist ein Dokumentationswerkzeug und ersetzt keine Überwachung durch Monitor und Personal.
- Die Konzentrationen in den Einstellungen („Wirkstoffe und Konzentrationen“) sind Vorschläge und müssen von jeder Praxis mit den eigenen Präparaten abgeglichen werden. Die App rechnet überall mit diesen Werten.
- Daten und Einstellungen werden derzeit nur auf dem jeweiligen Gerät gespeichert. Das PDF ist das maßgebliche Dokument und gehört in die Patientenakte.

## Entwicklung

Ausführliche Entwicklerdokumentation: [docs/ENTWICKLUNG.md](docs/ENTWICKLUNG.md) · Änderungen: [CHANGELOG.md](CHANGELOG.md) · Rauchtest: `tests/smoke_test.py`


Reine Web-App ohne Build-Schritt: `index.html`, Dosistabellen in `dosen.js`, Service Worker (`sw.js`) für den Offline-Betrieb, PDF-Erzeugung mit jsPDF (in `lib/`).
Nach Änderungen an Dateien in `sw.js` die `VERSION` erhöhen, damit installierte Apps die neue Version laden.

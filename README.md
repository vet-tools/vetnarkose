# VetNarkose

Elektronisches Narkoseprotokoll für Tierarztpraxen – gedacht für ein Tablet im OP.

**Kurzanleitung (PDF):** https://github.com/vet-tools/vetnarkose/blob/main/docs/VetNarkose-Kurzanleitung.pdf

**App öffnen (Beta):** https://vet-tools.github.io/vetnarkose/

Die Beta enthält nur freigegebene Versionen, ist aber noch eine **Testversion**: bitte mit erhöhter Vorsicht verwenden und Werte gegenprüfen.
Unter https://vet-tools.github.io/vetnarkose/alpha/ läuft der aktuelle Entwicklungsstand – **nur zum Testen, nicht für echte Narkosen**.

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
4. Neue Versionen kommen nicht von selbst: Die App zeigt „Neue Version verfügbar“, übernommen wird mit „Aktualisieren“ (nicht während einer laufenden Narkose). Die Versionsnummer steht im Kopf und im PDF.

## Wichtig

- Die App ist ein Dokumentationswerkzeug und ersetzt keine Überwachung durch Monitor und Personal.
- Die Konzentrationen in den Einstellungen („Wirkstoffe und Konzentrationen“) sind Vorschläge und müssen von jeder Praxis mit den eigenen Präparaten abgeglichen werden. Die App rechnet überall mit diesen Werten.
- Daten und Einstellungen werden derzeit nur auf dem jeweiligen Gerät gespeichert. Das PDF ist das maßgebliche Dokument und gehört in die Patientenakte.

## Fehler melden

Fehler, unplausible Werte oder Unklarheiten bitte über das Meldeformular melden:
https://github.com/vet-tools/vetnarkose/issues/new/choose (kostenloses GitHub-Konto nötig).
Ohne GitHub-Konto: E-Mail an vetnarkose@xcapenet.de.
Bitte keine Patienten- oder Besitzernamen in Meldungen und Screenshots.

## Lizenz

© 2026 Andreas Gebel

VetNarkose steht unter der **European Union Public Licence (EUPL) v. 1.2**, siehe [LICENSE](LICENSE).
Die EUPL gilt in allen EU-Amtssprachen gleichermaßen, auch in der
[deutschen Fassung](https://interoperable-europe.ec.europa.eu/collection/eupl/eupl-text-eupl-12).
Das gilt auch für die Dosistabellen in `dosen.js`. Die Software wird ohne Gewähr und ohne Haftung
bereitgestellt, soweit gesetzlich zulässig (Art. 7 und 8 der Lizenz).

Mitgelieferte Bibliotheken in `lib/`: jsPDF und jsPDF-AutoTable, jeweils MIT-Lizenz (Hinweise in den Dateien).

## Entwicklung

Ausführliche Entwicklerdokumentation: [docs/ENTWICKLUNG.md](docs/ENTWICKLUNG.md) · Änderungen: [CHANGELOG.md](CHANGELOG.md) · Rauchtest: `tests/smoke_test.py`


Reine Web-App ohne Build-Schritt: `index.html`, Dosistabellen in `dosen.js`, Service Worker (`sw.js`) für den Offline-Betrieb, PDF-Erzeugung mit jsPDF (in `lib/`).
Ablauf: Änderung auf `main` → in der Alpha testen → Release `vX.Y.Z` → Beta. Versionsregeln und Details in der Entwicklerdokumentation.

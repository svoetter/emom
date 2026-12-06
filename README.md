# EMOM Training

Timer mit Sprachansage für das EMOM-Training: Aufwärmen, 6 Übungen, jede Minute eine Übung.
Mit Testwerten (Vorgabe = ein Drittel des Test-Maximums), Muskelgrafiken (EMOM, Rad, gesamt)
und Offline-Betrieb als App.

- Live: https://emom.voetter.work

## Aufbau

| Datei | Zweck |
|---|---|
| `public/index.html` | die App: Timer, Übungen, Muskeln, Mehr (Einstellungen, Hilfe, Weitergeben, Impressum) |
| `public/sw.js` | Offline-Speicher; `CACHE` bei jeder Änderung erhöhen |
| `public/manifest.webmanifest`, `public/icon*`, `public/apple-touch-icon.png` | App-Symbol und Startbildschirm |
| `public/og.png` | Vorschaubild beim Teilen |
| `public/qr.svg` | QR-Code zur Adresse |
| `public/datenschutz.html`, `public/404.html` | Datenschutzerklärung, Fehlerseite |
| `public/_headers` | Schutz-Kopfzeilen |
| `public/fonts/` | Schrift Space Grotesk (SIL Open Font License, siehe `OFL.txt`) |
| `wrangler.jsonc` | Cloudflare-Worker „emom“, liefert nur `public/` aus, Domain emom.voetter.work |

## Ändern und bereitstellen

1. Dateien in `public/` ändern.
2. `CACHE` in `public/sw.js` und die Version in `public/index.html` (`verInfo`, `offlineInfo`) erhöhen,
   damit installierte Apps sich aktualisieren.
3. Commit und Push auf `main` – Cloudflare stellt automatisch bereit.

## Werte und Datenschutz

Die eingetragenen Testwerte und die Zahlen im Bereich „Muskeln“ sind Beispiele ohne persönlichen Bezug
(keine Namen, Orte oder Strecken). Eigene Testwerte, Durchgänge, Aufwärmen und Ansagen stellt jede Person direkt
in der App ein; sie bleiben nur im Browser des eigenen Geräts gespeichert. Die Beispielwerte stehen in
`public/index.html` (`DEF`, `fallback`).

## Ablauf des Timers

10 Sekunden Vorlauf · 6 × 30 Sekunden Aufwärmen · 10 Sekunden Pause · 3 Durchgänge zu je 6 Minuten
(jede Minute eine Übung). Ansage der nächsten Übung 5 Sekunden vorher, Zeitansage bei 10, 20 und 30 Sekunden,
Signaltöne in den letzten 3 Sekunden. Gesamt 21:20.

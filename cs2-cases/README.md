# CS2 Case Opening Simulator

Schulprojekt Modul 294 (Frontend mit React).
Eine Web-App, in der man CS2-Cases öffnen kann. Der gezogene Skin landet im Inventar, wo man ihn ansehen, mit einer Notiz versehen und verkaufen kann. Die Oberfläche ist auf Englisch.

Die Skin- und Case-Daten stammen aus der öffentlichen ByMykel CSGO-API (https://github.com/ByMykel/CSGO-API) und sind für das Projekt gekürzt in `cs2-cases/src/data/cases.js` gespeichert.

## Voraussetzungen

- Node.js (inklusive npm)
- Internetverbindung (die Bilder der Skins und Cases laden von Steam)

## Starten

1. Repository klonen und in den Projektordner wechseln:

   ```
   git clone <Link zum Repository>
   cd <Repository-Ordner>/cs2-cases
   ```

2. Abhängigkeiten installieren:

   ```
   npm install
   ```

3. Den Server (json-server) in einem **ersten** Terminal starten:

   ```
   npm run api
   ```

   Er läuft auf http://localhost:3000.

4. Die App in einem **zweiten** Terminal starten:

   ```
   npm run dev
   ```

5. Im Browser http://localhost:5173 öffnen.

Beide Terminals müssen laufen, sonst kann die App keine Daten laden.

## Login

Das Inventar ist nur nach dem Login erreichbar.

- Benutzername: `player`
- Passwort: `cs2`

## Seiten

| Adresse          | Seite                       | Login nötig |
| ---------------- | --------------------------- | ----------- |
| `/`              | Startseite                  | nein        |
| `/login`         | Login                       | nein        |
| `/cases`         | Alle Cases                  | nein        |
| `/cases/:id`     | Case-Details und Öffnen     | nein        |
| `/inventory`     | Inventar (Liste, Verkaufen) | ja          |
| `/inventory/:id` | Skin-Details und Notiz      | ja          |

## Funktionen

- Cases ansehen und öffnen (Zufall mit den Chancen aus dem Spiel)
- Gezogenen Skin im Inventar speichern
- Inventar anzeigen, mit Anzeige beim Laden und bei einem Fehler
- Notiz zu einem Skin bearbeiten
- Skin verkaufen (mit Rückfrage)

## Dokumentation

Die Dokumentation liegt als PDF in `docs/documentation.pdf`.

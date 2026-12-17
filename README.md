# Ebb of Kings

Ein Strategiespiel im Browser. Das Meer ist weg, und auf dem trockenen Grund ziehen Könige gegeneinander. Du stellst bis zu acht Trupps auf, führst sie in 3D-Schlachten und löst die Fähigkeiten deiner Helden selbst aus.

**Spielen:** https://deroixdev.github.io/Ebb-of-Kings/

![Kampf](bilder/kampf.jpg)

## Was drin ist

- 96 Orte in sechs Regionen, jede mit eigenem Boss
- 36 Helden mit eigenem Trupp und eigener Fähigkeit
- Turm der Gezeiten, tägliche Abenteuer, Springflut, Wochenboss und Endlosmodus
- 36 Ausrüstungsteile mit Sets, Heldenstufen bis 1000, Neues Spiel+

Der Spielstand liegt nur im Browser auf deinem Gerät. Es gibt kein Konto, keine Werbung und kein Tracking.

## Selbst bauen

```
npm install
npm run build
npm start
```

`docs/` ist die fertige Seite. Geändert wird in `src/` und `seite/`, danach neu bauen.

| Datei | Inhalt |
| --- | --- |
| `src/sim.js` | Kampf, läuft bei gleichem Startwert immer gleich ab |
| `src/world.js`, `src/kit.js` | 3D-Bild und Figuren |
| `src/ui.js` | Oberfläche und Ablauf |
| `src/modi.js` | Turm, Abenteuer, Wochenevents |
| `src/helden.js`, `src/data.js`, `src/stufen.js` | Helden, Werte, Stufen |
| `src/save.js` | Spielstand |
| `src/audio.js` | Ton |

Mit `?test` an der Adresse erscheint unter Quests ein Testmodus, der den eigenen Spielstand nicht anrührt.

## Fremdes Material

- [three.js](https://threejs.org), MIT
- Schriften Grenze und Grenze Gotisch, SIL Open Font License 1.1, Texte in `docs/fonts/`
- Soundaufnahmen aus `@fastmotion/sfx`, CC0

Figuren, Bilder und Musik sind für das Spiel selbst gebaut.

# Weitblick

Präsentationen auf einer großen, zoombaren Leinwand, offline, für Windows und Linux.

Statt Folie für Folie liegt alles auf einer Leinwand. **Rahmen** markieren Ausschnitte,
ein **Pfad** legt die Reihenfolge fest, und die Kamera fliegt weich von Rahmen zu Rahmen.
Weit entfernte Ziele fliegt sie im Bogen an (erst heraus-, dann hineinzoomen), nahe Ziele direkt.

> Frühes Entwicklungsstadium.

## Installieren

Fertige Pakete gibt es unter [Releases](https://github.com/kindelcodes/weitblick/releases):

- **Windows:** `Weitblick_…_x64-setup.exe` (ohne Administratorrechte) oder `Weitblick_…_x64_de-DE.msi`
- **Linux:** `Weitblick_…_amd64.AppImage` (ausführbar machen und starten), `.deb` für Debian/Ubuntu, `.rpm` für Fedora/openSUSE

Nach der Installation öffnen sich `.weitblick`-Dateien per Doppelklick in Weitblick.
Die Pakete baut GitHub Actions ([.github/workflows/build.yml](.github/workflows/build.yml)) bei jedem Push;
ein Tag `v…` legt zusätzlich einen Release-Entwurf an.

## Bedienung

| Aktion | Eingabe |
|---|---|
| Zoomen | Mausrad (zur Mausposition hin) |
| Verschieben | auf leerer Fläche ziehen |
| Weiter / zurück im Pfad | Pfeiltasten (wenn nichts ausgewählt ist), Leertaste, Bild ↑/↓ |
| Objekt mit der Tastatur verschieben | Pfeiltasten: 1 px, mit Umschalt 10 px (Bildschirm-Pixel) |
| Fixieren | Rechtsklick → „Fixieren“: lässt sich nicht mehr anklicken oder verschieben (z. B. Hintergrundbilder); Rechtsklick auf die Stelle → „Fixierung hier lösen“ oder „Alle Fixierungen lösen“ |
| Format übertragen | Pinsel 🖌 in der Formatleiste, dann das Ziel anklicken (Esc bricht ab); oder Strg+Umschalt+C / Strg+Umschalt+V; gleicher Objekttyp: alle Formate, sonst die Farbe |
| Suchen | Strg+F: Texte und Rahmentitel finden, Enter springt zum nächsten Treffer (Umschalt+Enter zurück) |
| Überblick | Pos1 |
| Befehlssuche | Strg+K (oder „⌕ Befehle“ unten): tippen, was du tun willst – z. B. „Kreis“, „PDF“, „Rahmen“ – und Enter |
| Alle Tastenkürzel | ? oder F1 |
| Fotos | Seitenleiste „Fotos“: frei lizenzierte Bilder über Openverse suchen (Internet nötig, ohne Konto). Das Bild wird eingebettet und bekommt einen kleinen Urhebervermerk darunter (mit dem Bild gruppiert); die Lizenz steht im Vermerk |
| Aus der Seitenleiste ziehen | Formen, Symbole, Diagramme und Fotos lassen sich direkt an die gewünschte Stelle auf der Leinwand ziehen; ein Klick fügt sie wie bisher in der Mitte ein |
| Pfadnummern | Jeder Rahmen zeigt oben links seine Schrittnummer; ein Klick darauf nimmt ihn aus dem Pfad, bei „+“ hängt ein Klick ihn an |
| Rahmen aufziehen | Taste R, dann auf der Leinwand ein Rechteck ziehen: ein Rahmen im Seitenverhältnis, mit dem, was ganz darin liegt, und gleich im Pfad (Esc bricht ab) |
| Rahmen um Auswahl | Objekte auswählen → „▭ Rahmen drum“ (oder Rechtsklick): ein passender Rahmen darum, als neuer Pfadschritt |
| Minikarte | unten rechts: die ganze Leinwand mit dem aktuellen Ausschnitt; Klicken oder Ziehen springt dorthin; Knopf ▧ blendet sie aus |
| Einführung | beim ersten Start fünf kurze Tipps; später über Strg+K → „Einführung zeigen“ |
| Zu einem Rahmen fliegen | Doppelklick in den Rahmen |
| Objekt auswählen / bewegen | anklicken und ziehen (Rahmen an ihrer Kante) |
| Mehrere auswählen | Strg+Klick oder Umschalt+Klick, Strg- oder Umschalt+Ziehen auf leerer Fläche (Auswahlrechteck), Strg+A; danach Strg+G gruppiert |
| Kopieren / Ausschneiden / Einfügen / Duplizieren | Strg+C / Strg+X / Strg+V / Strg+D; Rahmen nehmen ihren Inhalt mit |
| Bild aus der Zwischenablage | Strg+V (z. B. nach einem Bildschirmfoto) |
| Drehen | runder Anfasser über dem Objekt, Umschalt rastet in 15°-Schritten ein |
| Breite der Seitenleisten | an der Kante ziehen (orange Linie), Doppelklick setzt zurück; wird gemerkt |
| Hilfslinien | beim Verschieben rasten Kanten und Mitten an anderen Objekten ein (orange Linie), in einer Reihe auch auf gleiche Abstände (grüne Abstandsmarken mit dem Abstand in Pixeln); beim Größe-Ändern rasten Kanten und gleiche Breite/Höhe ein; Alt beim Ziehen: frei |
| Maße genau eingeben | Formatleiste „⇲ Maße“: Breite, Höhe, X, Y, Drehung, 🔗 hält das Seitenverhältnis; bei mehreren Objekten gelten Breite, Höhe und Drehung für jedes |
| Ausrichten, verteilen, angleichen | mehrere Objekte auswählen → „⊞ Ausrichten“ oder Rechtsklick: links/mittig/rechts, oben/mittig/unten, gleichmäßig verteilen, gleiche Breite/Höhe/Größe wie das zuerst gewählte Objekt |
| Vorlagen | Startseite: 14 Vorlagen (Vortrag, Training & Sport, Wissenschaft, Zeitstrahl, Mindmap, Workshop, Projektbericht, Idee & Pitch, Über mich, Unterrichtsstunde, Forschungs-Poster, Vergleich A gegen B, Jahresrückblick, Quiz mit Antworten zum Einblenden) mit Stil, Rahmen, Pfad und Platzhaltertexten; „Export ▾“ → „Als Vorlage speichern“ macht die aktuelle Präsentation zur eigenen Vorlage |
| Raster | Knopf # unten oder Strg+#: Objekte rasten am Raster ein, das Raster wird als Linien angezeigt |
| Rechtsklick | auf ein Objekt: Kopieren, Anordnen, Rahmen, Pfad, Animation, Löschen; auf die freie Leinwand: Einfügen, Text/Rahmen/Form hier, Alles auswählen, Stil |
| Gruppieren / auflösen | Strg+G / Strg+Umschalt+G oder Rechtsklick; ein Klick wählt dann die ganze Gruppe, der orange Anfasser am gestrichelten Kasten skaliert sie gemeinsam; ein zweiter Klick wählt nur das angeklickte Objekt darin (z. B. um einen Text in der Größe zu ändern) |
| Planet mit Monden | Einfügen → Diagramme: Kugel, Umlaufbahn und vier Monde als *ein* gruppierter Block |
| Ebenen | Formatleiste ⤒ ↑ ↓ ⤓ oder Strg+↑/↓ (eine Ebene), Strg+Umschalt+↑/↓ (ganz nach vorn/hinten) |
| Zum Rahmen hinzufügen / lösen | Rahmen und Objekte gemeinsam auswählen → „▣+ Rahmen“ (der Rahmen wächst mit); Objekt auswählen → „▣− Rahmen“. Beim gewählten Rahmen ist sein Inhalt gestrichelt markiert |
| Ecken abrunden | Regler ◜ in der Formatleiste (Rechtecke, Vielecke, Pfeile, Rahmen, Bilder) |
| Größe ändern | Anfasser unten rechts, Umschalt hält das Seitenverhältnis |
| Text bearbeiten | Doppelklick auf den Text, Esc beendet; dabei markierte Wörter einzeln fett (Strg+B oder B), kursiv (Strg+I oder I) oder farbig (Farbwähler) |
| Löschen | Entf |
| Farbe, Schrift, Fett, Kursiv, Ausrichtung | Formatleiste über der Leinwand, sobald etwas ausgewählt ist; Strg+B / Strg+I |
| Pfadschritt umbenennen | Doppelklick auf den Eintrag in der Pfadliste, Enter übernimmt |
| Pfad umsortieren | Eintrag in der Pfadliste nach oben/unten ziehen |
| Objekt als Pfadschritt (auch mehrmals) | Objekt auswählen, „+ Pfad“ |
| Animationsschritt | Objekt(e) auswählen, „✦ Einblenden“ oder „✧ Ausblenden“ in der Formatleiste; der Schritt landet direkt hinter dem aktuellen Pfadschritt, die Kamera bleibt dabei stehen |
| Rückgängig / Wiederholen | Strg+Z / Strg+Y (oder Strg+Umschalt+Z) |
| Bild einfügen | Knopf „Bild“ oder Bilddatei auf die Leinwand ziehen; Bilder behalten beim Vergrößern ihr Seitenverhältnis (Umschalt hebt das auf) |
| Als HTML-Datei weitergeben | „Export ▾“ → „HTML-Datei …“: eine einzige Datei mit allen Bildern, Videos und Schriften, die in jedem Browser läuft – ohne Weitblick, ohne Internet, mit Kamerafahrten, Übergängen und Einblendungen. Weiter mit Pfeiltasten, Leertaste, Klick oder Wischen, F für Vollbild, B für schwarzen Bildschirm |
| PowerPoint exportieren | „Export ▾“ → mit Morph-Übergängen (jeder Pfadschritt eine Folie, die Kamerafahrt wird zu PowerPoints Morph; ab PowerPoint 2019/365) oder klassisch |
| PowerPoint importieren | „Öffnen“ und eine .pptx wählen (oder „Export ▾“ → importieren): jede Folie wird ein Rahmen samt Pfadschritt; eine Folie lässt sich an ihrer freien Fläche greifen und samt Inhalt verschieben; fette, kursive und farbige Wörter bleiben erhalten |
| Prezi importieren | In Prezi „Offline-Präsentation herunterladen“ (Portable Prezi, .zip), dann in Weitblick „Öffnen“ und die .zip wählen: Leinwand, Rahmen, Kapitel, Texte, Bilder (mit Zuschnitt), Formen, Linien, Grafiken (als SVG), Hintergrund, Schriften, Pfad und Einblendungen kommen an derselben Stelle an – aus Prezi Next wie aus Prezi Classic. Das Prezi-Programm im Archiv wird nicht gestartet; Videos bleiben vorerst Platzhalter |
| Startseite | Beim Start und über „Start“: die zuletzt geöffneten Präsentationen mit Vorschaubild, dazu Neu, Öffnen und Beispiel |
| Autospeichern | Ungespeicherte Änderungen landen jede Minute in einer Wiederherstellungsdatei (nicht in deiner Datei); nach einem Absturz bietet der nächste Start die Wiederherstellung an |
| PDF | „Export ▾“ → „PDF …“: eine Seite pro Pfadschritt, randlos im Seitenformat der Präsentation (unter Linux über den Druckdialog) |
| Aufzählung | Knopf •≡ in der Formatleiste; beim Bearbeiten beginnt Enter einen neuen Punkt, Tab rückt eine Ebene ein |
| Bild zuschneiden | Rechtsklick auf ein Bild → „Zuschneiden …“: Ausschnitt verschieben oder an den Ecken ziehen |
| Bild ersetzen | Rechtsklick auf ein Bild → „Bild ersetzen …“: Lage, Breite und Zuschnitt bleiben |
| PowerPoint mit eingebetteten Objekten | Origin-Graphen und andere OLE-Objekte kommen mit ihrem Vorschaubild an (EMF wird unter Windows in PNG umgewandelt) |
| Graph aus Origin (verknüpfte Grafik) | Rechtsklick auf die freie Leinwand → „Verknüpfte Grafik einfügen …“: SVG/PNG wählen, optional die Originaldatei (.opju) dazu. Speichert Origin die Grafik neu, aktualisiert sie sich in Weitblick sofort; Rechtsklick → „Original bearbeiten“ öffnet das Projekt in Origin (oder die eingebettete Kopie, falls die Datei fehlt) |
| Pfeile zwischen Objekten (Verbinder) | zwei Objekte auswählen (Strg+Klick auf das zweite) → „↗ Verbinden“ oder Rechtsklick: ein Pfeil vom ersten zum zweiten, der beim Verschieben mitwandert. Auswählen durch Klick auf die Linie; „⇢ Pfeil“ in der Formatleiste oder Rechtsklick: Pfeilspitzen, Linienstärke, gestrichelt, Richtung umkehren; die Farbe über den Farbwähler. Wird ein Ende gelöscht, verschwindet der Pfeil; wird es beim Präsentieren eingeblendet, erscheint der Pfeil mit |
| Formeln | „∑ Formel“ oben, Rechtsklick → „Formel hier …“ oder Strg+K: LaTeX eintippen (z. B. `rac{a}{b}`, `sqrt{x}`, `sum`, Matrizen, `ce{H2O}` für Chemie), mit Bausteinen und Live-Vorschau. Doppelklick bearbeitet, die Farbe kommt aus dem Farbwähler. Formeln bleiben beim Zoomen scharf und erscheinen auch in PDF, PowerPoint (als Bild) und HTML-Datei |
| Tabellen und Diagramme | „▦ Daten ▾“ oben oder Rechtsklick: Tabelle, Balken-, Linien- oder Tortendiagramm. Werte in ein Raster tippen (Tab springt weiter, am Ende kommt eine Zeile dazu) oder aus Excel bzw. CSV einfügen. Diagramme nehmen die Farben des Stils; Doppelklick bearbeitet die Daten |
| QR-Code | „▦ Daten ▾“ → QR-Code: Adresse oder Text eingeben, etwa für einen Link auf der letzten Folie. Schwarz auf weiß mit Rand, damit jede Handykamera ihn liest |
| Neue Präsentation | „Neu“ oder Strg+N |
| Stil, Formen, Symbole, Diagramme, Schriften | „◫ Einfügen“ öffnet die Seitenleiste rechts: 8 Stile und eigene Stilkits, Hintergrund (Farbe, Bild, Parallaxe, Seitenverhältnis), 38 Formen in 6 Gruppen (inkl. Weltkarte), über 2.000 Symbole, 15 Inhaltsblöcke, Google-Schriften |
| Eigenes Stilkit | Stil-Reiter: Farben, Schriften und fett/kursiv je Rolle einstellen, Namen eingeben, „Speichern“; steht danach in jeder Präsentation bereit |
| Bewegter Hintergrund | Stil-Reiter → „Hintergrund & Format“: Farbverlauf, Lichtpunkte, Sternenhimmel oder Schnee in den Farben des Stils, mit Regler für die Stärke. Läuft nur, solange die Kamera stillsteht. PDF und PowerPoint zeigen ihn nicht |
| Bild als Hintergrund | Bild auswählen, „▤ Als Hintergrund“ in der Formatleiste |
| Vorschau eines Pfadschritts | Maus über den Eintrag in der Pfadliste halten |
| Schriftart | Formatleiste: Standard-, eingebettete und alle Systemschriften |
| Speichern / Speichern unter / Öffnen | Strg+S / Strg+Umschalt+S / Strg+O |
| Präsentieren von vorn / ab aktuellem Schritt | F5 / Umschalt+F5 |
| Zweiter Bildschirm / Beamer | Mit mehreren Bildschirmen läuft die Präsentation auf dem anderen; im Menü ▾ neben „Präsentieren“ lässt sich der Bildschirm wählen |
| Beim Präsentieren: Objekt heranzoomen | Klick darauf, „zurück“ kehrt in den Pfad zurück |
| Übergang pro Schritt | Auswahl „Übergang zu diesem Schritt“ unter der Pfadliste: Fliegen (Standard), Überblenden oder Direkt; gilt beim Präsentieren und im PowerPoint-Export |
| Notizen | Feld „Notizen“ unter der Pfadliste: gilt für den aktuellen Pfadschritt und wandert beim Umsortieren mit; kommen beim PowerPoint-Export als Sprechernotizen mit und beim Import zurück |
| Referentenansicht | Läuft die Präsentation auf dem anderen Bildschirm, öffnet sich auf deinem ein Fenster mit Notizen, Vorschau des aktuellen und nächsten Schritts, nächstem Schritt, Uhr und Laufzeit (Klick setzt zurück); Pfeiltasten, Weiter/Zurück und Esc steuern von dort; Feld „Soll … min“: die Laufzeit wird zwei Minuten vor Ende gelb, danach rot |
| Schwarzer / weißer Bildschirm | beim Präsentieren B (oder .) bzw. W; jede Taste kehrt zurück |
| Laserpointer | beim Präsentieren L: der Mauszeiger wird zum roten Punkt, nochmal L oder Esc beendet |
| Stift und Textmarker | beim Präsentieren P (Stift, rot) oder M (Textmarker, gelb), dann auf den Bildschirm zeichnen; E wischt alles weg, Esc beendet das Zeichnen. Beim nächsten Schritt verschwinden die Striche. Auch über ✎ und 🖍 in der Steuerleiste |
| Links zwischen Rahmen | Rechtsklick auf ein Objekt → „Link zu Rahmen“: beim Präsentieren springt ein Klick darauf zu diesem Rahmen. Für Menüs, Quiz oder „Wähle dein Thema“; funktioniert auch in der HTML-Datei |
| Selbstlauf (Kiosk) | ▾ neben „Präsentieren“ → „Automatisch weiter“ alle 5 bis 60 Sekunden, auf Wunsch als Endlosschleife. Wird mit der Präsentation gespeichert und gilt auch in der HTML-Datei |
| Probedurchlauf | ▾ neben „Präsentieren“ → „Probedurchlauf mit Zeitmessung“: nach dem Beenden zeigt Weitblick die Zeit pro Schritt und markiert den längsten |
| English interface | Startseite → „🌐 English / Deutsch“ oder Strg+K → „Language: English“. Übersetzt wird die Oberfläche, nicht der Inhalt der Präsentation. Ohne Einstellung richtet sich die Sprache nach dem System |
| Präsentation beenden | Esc |

## Dateiformat `.weitblick`

Eine ZIP-Datei mit:

- `presentation.json`: Leinwand, Objekte, Rahmen, Pfad und Thema. Hat ein Feld `version` für spätere Formatänderungen.
  Ab Version 2 kann ein Pfadeintrag statt einer Objekt-id auch ein Animationsschritt sein:
  `{ "type": "fade-in" | "fade-out", "targets": ["id", …] }`.
- `media/`: eingefügte Bilder in Originalform (unkomprimiert abgelegt, weil sie schon komprimiert sind)
  und unter `media/fonts/` eingebettete Google-Schriften (woff2, lateinische Zeichen). Welche Schrift
  welche Datei nutzt, steht in `presentation.json` unter `fonts`.

Symbole stammen aus [Lucide](https://lucide.dev) (ISC-Lizenz, `src/vendor/`) und sind in der App enthalten.
Formeln setzt [MathJax](https://www.mathjax.org) 3.2.2 (Apache-Lizenz 2.0, `src/vendor/mathjax-tex-svg.js` und `MATHJAX-LICENSE`);
eine Formel wird als SVG mit ihrem LaTeX-Text gespeichert (`{ "type": "formula", "tex", "svg" }`), ein Pfeil als
`{ "type": "connector", "from", "to", "head", "width" }`. Tabellen und Diagramme speichern ihre Daten als Raster
(`{ "type": "table", "rows" }`, `{ "type": "chart", "kind", "rows" }`), ein QR-Code Text und Bild (`{ "type": "qr", "text", "svg" }`);
QR-Codes erzeugt [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) von Kazuhiko Arase (MIT, `src/vendor/qrcode.js`).
Links stehen als `"link"` am Objekt, der Selbstlauf als `"autoplay": { "sec", "loop" }` an der Präsentation.
Die Weltkarte beruht auf [Natural Earth](https://www.naturalearthdata.com) (gemeinfrei) über das Paket
`world-atlas`; die Wortmarke nutzt Comfortaa (SIL Open Font License, `src/assets/`).

## Bauen

Voraussetzungen: [Rust](https://rustup.rs) und die [Tauri-Voraussetzungen](https://tauri.app/start/prerequisites/)
(unter Windows die Visual Studio C++ Build Tools, unter Linux `webkit2gtk` und Co.).

```sh
cargo install tauri-cli --version "^2" --locked
cargo tauri dev                 # zum Entwickeln
cargo tauri build               # Installationspakete (.msi, .deb, .AppImage …)
```

Ohne Node.js: Die Oberfläche ist reines HTML/CSS/JavaScript in `src/`, die Dateifunktionen liegen in Rust (`src-tauri/src/lib.rs`).

## Aufbau

- `src/camera.js`: Kamera und Kamerafahrten („smooth zoom and pan“ nach van Wijk & Nuij, 2003)
- `src/main.js`: Darstellung, Bearbeiten, Pfad, Speichern und Öffnen
- `src/demo.js`: Beispielpräsentation
- `src/pptx.js`, `src/prezi.js`: PowerPoint-Export/-Import und Import von Offline-Prezis
- `docs/verhalten.md`: beobachtetes Verhalten zoombarer Präsentationen, aus dem die Funktionsliste abgeleitet ist

## Lizenz

MIT, siehe [LICENSE](LICENSE).

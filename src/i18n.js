// Englische Oberfläche. Die Texte im Code bleiben deutsch; diese Datei übersetzt beim Anzeigen alles, was auf dem Bildschirm
// erscheint (Textknoten, title, placeholder, aria-label, alt) und die Meldungsfenster. Inhalte auf der Leinwand (.world) und
// Notizen bleiben unberührt. Sprache: localStorage "weitblick-lang" ("de" | "en"), sonst nach der Systemsprache.
(() => {
  const D = {
    // Kopfleiste und Knöpfe
    "Startseite mit den zuletzt geöffneten Präsentationen": "Start page with recently opened presentations",
    Start: "Start",
    "Neue Präsentation (Strg+N)": "New presentation (Ctrl+N)",
    Neu: "New",
    "Öffnen (Strg+O)": "Open (Ctrl+O)",
    Öffnen: "Open",
    "Speichern (Strg+S, unter neuem Namen: Strg+Umschalt+S)": "Save (Ctrl+S, under a new name: Ctrl+Shift+S)",
    Speichern: "Save",
    "PowerPoint: exportieren oder importieren": "Export, or import PowerPoint",
    "Export ▾": "Export ▾",
    "Bild einfügen (oder Datei auf die Leinwand ziehen)": "Insert image (or drag a file onto the canvas)",
    "▣ Bild": "▣ Image",
    "Text hinzufügen": "Add text",
    "Rahmen hinzufügen (kommt in den Pfad)": "Add frame (joins the path)",
    "▭ Rahmen": "▭ Frame",
    "Formel einfügen (LaTeX)": "Insert formula (LaTeX)",
    "∑ Formel": "∑ Formula",
    "Tabelle, Diagramm aus Zahlen oder QR-Code einfügen": "Insert a table, a chart from numbers or a QR code",
    "▦ Daten ▾": "▦ Data ▾",
    "Formen, Symbole, Diagramme und Schriften (Seitenleiste rechts)": "Shapes, icons, diagrams and fonts (right sidebar)",
    "◫ Einfügen": "◫ Insert",
    "Präsentieren (F5, ab aktuellem Schritt: Umschalt+F5)": "Present (F5, from the current step: Shift+F5)",
    "▶ Präsentieren": "▶ Present",
    "Bildschirm für die Präsentation wählen": "Choose the screen for presenting",
    Pfad: "Path",
    "Übergang zu diesem Schritt": "Transition to this step",
    "Wie die Kamera beim Präsentieren hierher kommt": "How the camera gets here while presenting",
    "Fliegen (Standard)": "Fly (default)",
    Überblenden: "Fade",
    "Direkt (ohne Übergang)": "Cut (no transition)",
    Notizen: "Notes",
    "Notizen zu diesem Schritt – erscheinen in der Referentenansicht": "Notes for this step – shown in the presenter view",
    // Formatleiste
    Bearbeiten: "Edit",
    "Rolle: bestimmt die Stilschrift": "Role: sets the style font",
    Titel: "Title",
    Untertitel: "Subtitle",
    Text: "Text",
    "T Text": "T Text",
    Schriftart: "Font",
    "Schrift kleiner": "Smaller text",
    "Schrift größer": "Larger text",
    "Fett (Strg+B)": "Bold (Ctrl+B)",
    "Kursiv (Strg+I)": "Italic (Ctrl+I)",
    "Aufzählung an/aus – beim Bearbeiten beginnt Enter einen neuen Punkt, Tab rückt ein": "Bullets on/off – while editing, Enter starts a new bullet, Tab indents",
    "Ausrichtung wechseln": "Change alignment",
    Farbe: "Color",
    "Ecken abrunden": "Round corners",
    "Pfeilspitzen, Linienstärke, gestrichelt, Richtung": "Arrowheads, line width, dashes, direction",
    "⇢ Pfeil": "⇢ Arrow",
    "Format übertragen: klicken, dann das Ziel anklicken (Strg+Umschalt+C / Strg+Umschalt+V)": "Copy formatting: click, then click the target (Ctrl+Shift+C / Ctrl+Shift+V)",
    "Ausgewählte Objekte fest zum ausgewählten Rahmen hinzufügen": "Attach the selected objects to the selected frame",
    "▣+ In Rahmen": "▣+ Into frame",
    "Aus dem Rahmen lösen: bewegt sich nicht mehr mit ihm": "Detach from the frame: no longer moves with it",
    "▣− Aus Rahmen": "▣− Out of frame",
    "Dieses Bild als Hintergrund der ganzen Präsentation verwenden": "Use this image as the background of the whole presentation",
    "▤ Als Hintergrund": "▤ As background",
    "Größe, Position und Drehung genau eingeben": "Enter exact size, position and rotation",
    "⇲ Maße": "⇲ Size",
    Maße: "Size",
    "Ausrichten, verteilen, Größe angleichen": "Align, distribute, match size",
    "⊞ Ausrichten": "⊞ Align",
    "Die beiden ausgewählten Objekte mit einem Pfeil verbinden (vom zuerst gewählten zum zweiten)": "Connect the two selected objects with an arrow (from the first selected to the second)",
    "↗ Verbinden": "↗ Connect",
    "Als Schritt an den Pfad anhängen": "Append to the path as a step",
    "+ Pfad": "+ Path",
    "Rahmen um die Auswahl legen und an den Pfad anhängen": "Put a frame around the selection and append it to the path",
    "▭ Rahmen drum": "▭ Frame it",
    "Animationsschritt: beim Präsentieren einblenden (nach dem aktuellen Schritt)": "Animation step: show while presenting (after the current step)",
    "✦ Ein": "✦ In",
    "Animationsschritt: beim Präsentieren ausblenden (nach dem aktuellen Schritt)": "Animation step: hide while presenting (after the current step)",
    "✧ Aus": "✧ Out",
    "Seitenverhältnis beibehalten": "Keep aspect ratio",
    "Drehung in Grad": "Rotation in degrees",
    // Präsentieren
    "Stift (P) – E wischt alles weg": "Pen (P) – E wipes everything",
    "Textmarker (M) – E wischt alles weg": "Highlighter (M) – E wipes everything",
    "Beenden (Esc)": "End (Esc)",
    "Von vorn präsentieren": "Present from the beginning",
    "Ab aktuellem Schritt": "From the current step",
    "Auf diesem Bildschirm": "On this screen",
    "Auf dem anderen Bildschirm": "On the other screen",
    "Kein zweiter Bildschirm erkannt": "No second screen detected",
    "Probedurchlauf mit Zeitmessung": "Rehearsal with timing",
    "Automatisch weiter": "Advance automatically",
    "aus (von Hand)": "off (manual)",
    "Am Ende von vorn (Endlosschleife)": "Start over at the end (loop)",
    Probedurchlauf: "Rehearsal",
    "Der längste Schritt ist markiert.": "The longest step is highlighted.",
    // Seitenleiste
    Stil: "Style",
    Formen: "Shapes",
    Symbole: "Icons",
    Fotos: "Photos",
    Diagramme: "Diagrams",
    Schriften: "Fonts",
    Stile: "Styles",
    "Ein Stil setzt Hintergrund, Farben und Schriften für Titel, Untertitel und Text. Rückgängig mit Strg+Z.": "A style sets the background, colors and fonts for title, subtitle and text. Undo with Ctrl+Z.",
    "Hintergrund & Format": "Background & format",
    "Bild wählen …": "Choose image …",
    "Bild entfernen": "Remove image",
    Bildanpassung: "Image fit",
    Füllen: "Fill",
    Einpassen: "Fit",
    Kacheln: "Tile",
    Parallaxe: "Parallax",
    "Bewegter Hintergrund": "Animated background",
    "Läuft nur, solange die Kamera stillsteht": "Runs only while the camera is still",
    Aus: "Off",
    Stärke: "Strength",
    "dezent ↔ deutlich": "subtle ↔ strong",
    Seitenverhältnis: "Aspect ratio",
    "Eigene Farben & Schriften": "Custom colors & fonts",
    Hintergrund: "Background",
    Akzent: "Accent",
    "Akzent 2": "Accent 2",
    "Titel fett": "Title bold",
    "Titel kursiv": "Title italic",
    "Untertitel fett": "Subtitle bold",
    "Untertitel kursiv": "Subtitle italic",
    "Text fett": "Text bold",
    "Text kursiv": "Text italic",
    "Meine Stilkits": "My style kits",
    "Noch keine. Stelle oben Farben und Schriften ein und speichere sie als eigenes Kit, es steht dann in jeder Präsentation bereit.": "None yet. Set colors and fonts above and save them as your own kit; it is then available in every presentation.",
    "Name des Stilkits": "Style kit name",
    "Stilkit löschen": "Delete style kit",
    "Suchen (englisch, z. B. house, star)": "Search (e.g. house, star)",
    "Symbole: Lucide (ISC-Lizenz)": "Icons: Lucide (ISC license)",
    "Fotos suchen + Enter (englisch findet mehr)": "Search photos + Enter",
    "Mehr laden": "Load more",
    "Frei lizenzierte Bilder über Openverse (Internet nötig). Das Bild wird eingebettet, ein Urhebervermerk kommt automatisch darunter. Bitte die Lizenz beachten (z. B. NC = nicht kommerziell).": "Openly licensed images from Openverse (needs internet). The image is embedded and a credit line is added below it. Please respect the license (e.g. NC = non-commercial).",
    "Fügt eine fertige Anordnung aus Formen und Texten ein. Danach ist alles einzeln bearbeitbar.": "Inserts a ready-made arrangement of shapes and texts. Everything can be edited individually afterwards.",
    "Systemschriften stehen direkt in der Schriftauswahl. Google-Schriften werden einmal geladen (Internet nötig) und dann in die Präsentation eingebettet, sodass sie überall offline funktionieren.": "System fonts are right in the font menu. Google fonts are downloaded once (needs internet) and then embedded in the presentation, so they work offline everywhere.",
    "Anderer Google-Font-Name + Enter": "Other Google font name + Enter",
    "Breite ziehen, Doppelklick setzt zurück": "Drag to resize, double-click resets",
    Standard: "Default",
    Serifenlos: "Sans serif",
    Serif: "Serif",
    Schreibmaschine: "Monospace",
    "In dieser Präsentation": "In this presentation",
    "Google (wird beim Wählen geladen)": "Google (downloaded when chosen)",
    Systemschriften: "System fonts",
    "Suche …": "Searching …",
    "Nichts gefunden – vielleicht auf Englisch suchen?": "Nothing found – try other words?",
    "Lade Bild …": "Loading image …",
    "Eingefügt – der Urhebervermerk gehört dazu (Lizenz beachten).": "Inserted – keep the credit line (respect the license).",
    // Leiste unten, Minikarte
    Herauszoomen: "Zoom out",
    Hineinzoomen: "Zoom in",
    "Raster: Objekte rasten beim Verschieben am Raster ein (Strg+#). Alt beim Ziehen: frei verschieben": "Grid: objects snap to the grid when moved (Ctrl+#). Alt while dragging: move freely",
    "Minikarte an/aus": "Minimap on/off",
    "Jede Funktion finden (Strg+K) – alle Tastenkürzel: ?": "Find any command (Ctrl+K) – all shortcuts: ?",
    "⌕ Befehle": "⌕ Commands",
    "Minikarte – klicken oder ziehen springt dorthin": "Minimap – click or drag to jump there",
    // Startseite
    Startseite: "Start page",
    "Willkommen bei": "Welcome to",
    "Schließen (Esc)": "Close (Esc)",
    Schließen: "Close",
    "＋ Neue Präsentation": "＋ New presentation",
    "Öffnen …": "Open …",
    "Beispiel ansehen": "View example",
    "Öffnen nimmt auch PowerPoint (.pptx) und Offline-Prezis (.zip).": "Open also accepts PowerPoint (.pptx) and offline Prezis (.zip).",
    Vorlagen: "Templates",
    "Zuletzt geöffnet": "Recently opened",
    "Noch nichts geöffnet. Gespeicherte und geöffnete Präsentationen erscheinen hier.": "Nothing opened yet. Saved and opened presentations appear here.",
    "Aus der Liste entfernen": "Remove from the list",
    "Datei nicht gefunden": "File not found",
    "Vorlage löschen": "Delete template",
    "Eigene Vorlage": "Your template",
    Vorlage: "Template",
    heute: "today",
    gestern: "yesterday",
    // Referentenansicht
    "Weitblick – Referentenansicht": "Weitblick – Presenter view",
    "Sollzeit: die Laufzeit wird 2 Minuten vor Ende gelb, danach rot (leer = aus)": "Target time: the timer turns yellow 2 minutes before the end, then red (empty = off)",
    Soll: "Target",
    "Seit Beginn (Klick setzt zurück)": "Since start (click resets)",
    Jetzt: "Now",
    "Aktueller Schritt": "Current step",
    "Als Nächstes": "Up next",
    "Nächster Schritt": "Next step",
    "◀ Zurück": "◀ Back",
    "Weiter ▶": "Next ▶",
    Beenden: "End",
    // Suche, Befehle, Dialoge
    "Aus dem Pfad entfernen": "Remove from the path",
    "Text suchen …": "Search text …",
    "Text suchen": "Search text",
    "Suche schließen": "Close search",
    "kein Treffer": "no match",
    "Ganzes Bild": "Whole image",
    Abbrechen: "Cancel",
    Übernehmen: "Apply",
    Befehlssuche: "Command search",
    "Was möchtest du tun? (z. B. Kreis, PDF, Rahmen)": "What do you want to do? (e.g. circle, PDF, frame)",
    Tastenkürzel: "Keyboard shortcuts",
    "Strg+K findet jede Funktion. Esc schließt.": "Ctrl+K finds every command. Esc closes.",
    Überspringen: "Skip",
    Fertig: "Done",
    Weiter: "Next",
    Formel: "Formula",
    "Formel (LaTeX)": "Formula (LaTeX)",
    "Formel in LaTeX": "Formula in LaTeX",
    "Formelsatz wird geladen …": "Loading the formula typesetter …",
    "Strg+Enter übernimmt, Esc bricht ab": "Ctrl+Enter applies, Esc cancels",
    "Der Formelsatz (MathJax) konnte nicht geladen werden.": "The formula typesetter (MathJax) could not be loaded.",
    "Die Formel ist nicht lesbar.": "The formula cannot be read.",
    Bruch: "Fraction",
    Wurzel: "Root",
    "Hoch, tief": "Super-, subscript",
    Summe: "Sum",
    Integral: "Integral",
    Grenzwert: "Limit",
    Matrix: "Matrix",
    Griechisch: "Greek",
    Chemie: "Chemistry",
    "QR-Code": "QR code",
    "Adresse oder Text": "Address or text",
    "Adresse oder beliebiger Text · Strg+Enter übernimmt": "Address or any text · Ctrl+Enter applies",
    "Der Text ist zu lang für einen QR-Code.": "The text is too long for a QR code.",
    "+ Zeile": "+ Row",
    "+ Spalte": "+ Column",
    "− Zeile": "− Row",
    "− Spalte": "− Column",
    "Aus Excel einfügen geht auch · Strg+Enter übernimmt": "You can paste from Excel too · Ctrl+Enter applies",
    Tabelle: "Table",
    Diagramm: "Chart",
    Balken: "Bar",
    Linie: "Line",
    Torte: "Pie",
    "Tabelle …": "Table …",
    "Balkendiagramm …": "Bar chart …",
    "Liniendiagramm …": "Line chart …",
    "Tortendiagramm …": "Pie chart …",
    "QR-Code …": "QR code …",
    "Formel (LaTeX) …": "Formula (LaTeX) …",
    // Menüs
    "Als Vorlage speichern": "Save as template",
    "PowerPoint mit Morph-Übergängen …": "PowerPoint with Morph transitions …",
    "PowerPoint klassisch …": "PowerPoint classic …",
    "HTML-Datei (läuft in jedem Browser) …": "HTML file (runs in any browser) …",
    "PowerPoint oder Offline-Prezi importieren …": "Import PowerPoint or offline Prezi …",
    "PDF …": "PDF …",
    Ausschneiden: "Cut",
    Kopieren: "Copy",
    "Hier einfügen": "Paste here",
    Duplizieren: "Duplicate",
    Anordnen: "Arrange",
    "Ganz nach vorn": "Bring to front",
    "Eine Ebene nach vorn": "Bring forward",
    "Eine Ebene nach hinten": "Send backward",
    "Ganz nach hinten": "Send to back",
    "Ausrichten und angleichen": "Align and match",
    "Fixieren (nicht mehr verschiebbar)": "Lock (can no longer be moved)",
    "Format kopieren": "Copy formatting",
    "Format einfügen": "Paste formatting",
    "Bild ersetzen …": "Replace image …",
    "Bild ersetzen": "Replace image",
    Gruppieren: "Group",
    "Gruppierung aufheben": "Ungroup",
    "In den Rahmen aufnehmen": "Add to the frame",
    "Aus dem Rahmen lösen": "Detach from the frame",
    "Zuschneiden …": "Crop …",
    "Als Hintergrund verwenden": "Use as background",
    "Original bearbeiten": "Edit original",
    "Andere Originaldatei verknüpfen …": "Link another original file …",
    "Originaldatei verknüpfen …": "Link original file …",
    "Text bearbeiten": "Edit text",
    "Formel bearbeiten …": "Edit formula …",
    "QR-Code bearbeiten …": "Edit QR code …",
    "Daten bearbeiten …": "Edit data …",
    "Mit Pfeil verbinden": "Connect with an arrow",
    "Link zu Rahmen (Klick beim Präsentieren)": "Link to frame (click while presenting)",
    "Link entfernen": "Remove link",
    "Als Pfadschritt anhängen": "Append as path step",
    "Rahmen um Auswahl (in den Pfad)": "Frame around selection (into the path)",
    "Beim Präsentieren einblenden": "Show while presenting",
    "Beim Präsentieren ausblenden": "Hide while presenting",
    "Hierher zoomen": "Zoom here",
    Löschen: "Delete",
    "Löschen (Entf)": "Delete (Del)",
    "Fixierung hier lösen": "Unlock here",
    "Text hier": "Text here",
    "Rahmen hier": "Frame here",
    "Tabelle, Diagramm, QR-Code, Formel": "Table, chart, QR code, formula",
    "Rahmen aufziehen": "Draw a frame",
    "Bild einfügen …": "Insert image …",
    "Verknüpfte Grafik einfügen … (z. B. Origin)": "Insert linked graphic … (e.g. Origin)",
    Form: "Shape",
    "Alles auswählen": "Select all",
    "Zum Überblick": "To the overview",
    "Stil und Hintergrund …": "Style and background …",
    Rückgängig: "Undo",
    Wiederholen: "Redo",
    "Links ausrichten": "Align left",
    "Horizontal zentrieren": "Center horizontally",
    "Rechts ausrichten": "Align right",
    "Oben ausrichten": "Align top",
    "Vertikal zentrieren": "Center vertically",
    "Unten ausrichten": "Align bottom",
    "Horizontal verteilen": "Distribute horizontally",
    "Vertikal verteilen": "Distribute vertically",
    "Gleiche Breite (wie zuerst gewählt)": "Same width (as the first selected)",
    "Gleiche Höhe (wie zuerst gewählt)": "Same height (as the first selected)",
    "Gleiche Größe (wie zuerst gewählt)": "Same size (as the first selected)",
    Pfeilspitzen: "Arrowheads",
    "Am Ende": "At the end",
    "Am Anfang": "At the start",
    "An beiden Enden": "At both ends",
    "Keine (nur Linie)": "None (line only)",
    Linienstärke: "Line width",
    Dünner: "Thinner",
    Dicker: "Thicker",
    Durchgezogen: "Solid",
    Gestrichelt: "Dashed",
    "Richtung umkehren": "Reverse direction",
    "Rahmen aufziehen: auf der Leinwand ziehen (Esc bricht ab)": "Draw a frame: drag on the canvas (Esc cancels)",
    "Pfadschritt – klicken nimmt den Rahmen aus dem Pfad": "Path step – click to remove the frame from the path",
    "Nicht im Pfad – klicken hängt den Rahmen an": "Not in the path – click to append the frame",
    // Befehlsliste
    "Neue Präsentation": "New presentation",
    "Speichern unter …": "Save as …",
    "Startseite und Vorlagen": "Start page and templates",
    "PDF exportieren …": "Export PDF …",
    "PowerPoint exportieren (Morph) …": "Export PowerPoint (Morph) …",
    "PowerPoint exportieren (klassisch) …": "Export PowerPoint (classic) …",
    "Als HTML-Datei exportieren (läuft in jedem Browser) …": "Export as HTML file (runs in any browser) …",
    "Formel einfügen (LaTeX) …": "Insert formula (LaTeX) …",
    "Tabelle einfügen …": "Insert table …",
    "Diagramm einfügen (Balken, Linie, Torte) …": "Insert chart (bar, line, pie) …",
    "QR-Code einfügen …": "Insert QR code …",
    "Verbinden: Pfeil zwischen zwei Objekten": "Connect: arrow between two objects",
    Präsentieren: "Present",
    "Ab aktuellem Schritt präsentieren": "Present from the current step",
    "Text einfügen": "Insert text",
    "Rahmen einfügen": "Insert frame",
    "Rahmen um Auswahl": "Frame around selection",
    "Bild von der Festplatte einfügen …": "Insert image from disk …",
    "Fotos suchen (Openverse)": "Search photos (Openverse)",
    "Stil und Hintergrund": "Style and background",
    Suchen: "Search",
    "Raster an/aus": "Grid on/off",
    "Seitenleiste an/aus": "Sidebar on/off",
    "Tastenkürzel anzeigen": "Show keyboard shortcuts",
    "Einführung zeigen": "Show introduction",
    Pfeiltasten: "Arrow keys",
    "Auswahl verschieben (Umschalt: 10 px) · ohne Auswahl: blättern": "Move selection (Shift: 10 px) · without selection: page through",
    "Strg/Umschalt+Klick": "Ctrl/Shift+click",
    "Zur Auswahl hinzufügen": "Add to selection",
    "Umschalt+Ziehen": "Shift+drag",
    Auswahlrechteck: "Selection rectangle",
    "Alt beim Ziehen": "Alt while dragging",
    "Ohne Einrasten": "No snapping",
    "Strg+B / Strg+I": "Ctrl+B / Ctrl+I",
    "Fett / kursiv": "Bold / italic",
    "Beim Präsentieren: B, W, L": "While presenting: B, W, L",
    "Schwarz, weiß, Laserpointer": "Black, white, laser pointer",
    "Beim Präsentieren: P, M, E": "While presenting: P, M, E",
    "Stift, Textmarker, Zeichnungen wegwischen": "Pen, highlighter, wipe drawings",
    "Doppelklick auf Formel, Tabelle …": "Double-click a formula, table …",
    "Inhalt bearbeiten": "Edit content",
    // Einführung
    "Mausrad zoomt, Ziehen auf freier Fläche verschiebt die Ansicht. Die Minikarte unten rechts zeigt, wo du bist.": "The mouse wheel zooms, dragging on empty space pans. The minimap at the bottom right shows where you are.",
    "Rahmen sind die Stationen deiner Präsentation. Taste R drücken und ziehen zeichnet einen Rahmen – er kommt gleich in den Pfad.": "Frames are the stops of your presentation. Press R and drag to draw a frame – it joins the path right away.",
    "Formen, Symbole und Fotos (◫ Einfügen) ziehst du aus der Seitenleiste direkt an ihren Platz.": "Drag shapes, icons and photos (◫ Insert) from the sidebar straight to their place.",
    "Die Nummer an einem Rahmen ist sein Pfadschritt. Ein Klick darauf nimmt ihn in den Pfad auf oder heraus.": "The number on a frame is its path step. Click it to add the frame to the path or remove it.",
    "Strg+K findet jede Funktion, ? zeigt alle Tastenkürzel. Mit F5 geht's los. Viel Spaß!": "Ctrl+K finds every command, ? shows all shortcuts. F5 starts the show. Have fun!",
    // Meldungen
    "nicht gespeichert": "not saved",
    "Es gibt ungespeicherte Änderungen. Trotzdem fortfahren?": "There are unsaved changes. Continue anyway?",
    Verwerfen: "Discard",
    "Speichern fehlgeschlagen": "Saving failed",
    "Weitblick-Präsentation": "Weitblick presentation",
    "Weitblick, PowerPoint oder Offline-Prezi": "Weitblick, PowerPoint or offline Prezi",
    "PowerPoint-Präsentation": "PowerPoint presentation",
    "Offline-Prezi (Portable Prezi)": "Offline Prezi (Portable Prezi)",
    "Export fehlgeschlagen": "Export failed",
    "Import fehlgeschlagen": "Import failed",
    "PDF-Export fehlgeschlagen": "PDF export failed",
    "Das ist keine Weitblick-Präsentation.": "This is not a Weitblick presentation.",
    "Die Datei stammt aus einer neueren Weitblick-Version.": "The file comes from a newer Weitblick version.",
    "Öffnen fehlgeschlagen": "Opening failed",
    Wiederherstellen: "Restore",
    "Wiederherstellen fehlgeschlagen": "Restoring failed",
    "Grafik (SVG, PNG, JPG)": "Graphic (SVG, PNG, JPG)",
    "Die Grafik aktualisiert sich, sobald die Datei neu gespeichert wird.\n\nSoll auch die Originaldatei (z. B. das Origin-Projekt) verknüpft und eingebettet werden? Dann öffnet „Original bearbeiten“ sie per Rechtsklick.":
      "The graphic updates as soon as the file is saved again.\n\nShould the original file (e.g. the Origin project) be linked and embedded too? Then “Edit original” opens it from the right-click menu.",
    "Verknüpfte Grafik": "Linked graphic",
    "Originaldatei wählen …": "Choose original file …",
    Nein: "No",
    "Originaldatei wählen (z. B. Origin-Projekt)": "Choose original file (e.g. Origin project)",
    "Die Originaldatei ist weder am verknüpften Ort noch eingebettet.": "The original file is neither at the linked location nor embedded.",
    "Als Vorlage gespeichert": "Saved as template",
    "Vorlage speichern fehlgeschlagen": "Saving the template failed",
    Webseite: "Web page",
    "Gespeichert. Die Datei läuft in jedem Browser, auch ohne Weitblick und ohne Internet.": "Saved. The file runs in any browser, even without Weitblick and without internet.",
    "HTML-Export fehlgeschlagen": "HTML export failed",
    "HTML-Export": "HTML export",
    "Zum Verbinden genau zwei Objekte auswählen (Strg+Klick auf das zweite).": "To connect, select exactly two objects (Ctrl+click the second).",
    "Die beiden sind schon verbunden.": "These two are already connected.",
    "Formelsatz nicht gefunden": "Formula typesetter not found",
    // Exportierte HTML-Datei
    "Zurück (←)": "Back (←)",
    "Weiter (→)": "Next (→)",
    "Überblick (Pos1)": "Overview (Home)",
    "Vollbild (F)": "Full screen (F)",
    "Weiter mit → , Leertaste oder Klick · F: Vollbild": "Next with →, Space or click · F: full screen",
    // Formen, Diagramme, Stile, Hintergründe, Vorlagen (Namen in der Seitenleiste und auf der Startseite)
    Einfach: "Basic",
    Rechteck: "Rectangle",
    Abgerundet: "Rounded",
    Kreis: "Circle",
    Halbkreis: "Half circle",
    Dreieck: "Triangle",
    Rechtwinklig: "Right triangle",
    Parallelogramm: "Parallelogram",
    Trapez: "Trapezoid",
    Raute: "Diamond",
    Fünfeck: "Pentagon",
    Sechseck: "Hexagon",
    Siebeneck: "Heptagon",
    Achteck: "Octagon",
    Datenbank: "Database",
    Dokument: "Document",
    Ordner: "Folder",
    Eingabe: "Input",
    Puzzleteil: "Puzzle piece",
    Zahnrad: "Gear",
    Pfeile: "Arrows",
    Rechts: "Right",
    Links: "Left",
    Beidseitig: "Both ways",
    Fahne: "Flag",
    Winkel: "Chevron",
    Akzente: "Accents",
    Ring: "Ring",
    Stern: "Star",
    Funkeln: "Sparkle",
    Zacken: "Burst",
    Herz: "Heart",
    Plus: "Plus",
    Tropfen: "Drop",
    Mond: "Moon",
    Wolke: "Cloud",
    Sprechblase: "Speech bubble",
    Gedanke: "Thought",
    Karte: "Map",
    Weltkarte: "World map",
    Markierung: "Pin",
    Linien: "Lines",
    Pfeillinie: "Arrow line",
    Prozess: "Process",
    Kreislauf: "Cycle",
    Zeitstrahl: "Timeline",
    Pyramide: "Pyramid",
    Mindmap: "Mind map",
    Vergleich: "Comparison",
    Aufzählung: "List",
    Ziel: "Goal",
    Venn: "Venn",
    Balkendiagramm: "Bar chart",
    Organigramm: "Org chart",
    "Planet mit Monden": "Planet with moons",
    Nacht: "Night",
    Papier: "Paper",
    Klar: "Clear",
    Wald: "Forest",
    Ozean: "Ocean",
    Abendrot: "Sunset",
    Lichtpunkte: "Light dots",
    Schnee: "Snow",
    Sternenhimmel: "Starry sky",
    Farbverlauf: "Gradient",
    Vortrag: "Talk",
    "Titel in der Mitte, drei Kapitel im Kreis darum, Fazit": "Title in the middle, three chapters around it, conclusion",
    "Training & Sport": "Training & sport",
    "Eine Laufbahn mit vier Phasen vom Aufwärmen bis zum Cool-down": "A running track with four phases from warm-up to cool-down",
    Wissenschaft: "Science",
    "Einleitung, Methoden, Ergebnisse, Diskussion, Fazit, Quellen": "Introduction, methods, results, discussion, conclusion, references",
    "Fünf Meilensteine auf einer Linie, jeder mit eigenem Rahmen": "Five milestones on a line, each with its own frame",
    "Ein zentrales Thema mit sechs Ästen": "One central topic with six branches",
    Workshop: "Workshop",
    "Agenda, drei Übungen, Pause und Feedback": "Agenda, three exercises, break and feedback",
    Projektbericht: "Project report",
    "Ziel, Stand mit Fortschrittsbalken, Ergebnisse, Risiken, nächste Schritte": "Goal, status with progress bars, results, risks, next steps",
    "Idee & Pitch": "Idea & pitch",
    "Zoom ins Detail: Problem, Lösung, Markt, Team ineinander verschachtelt": "Zoom into detail: problem, solution, market, team nested inside each other",
    "Über mich": "About me",
    "Vorstellung oder Lebenslauf: dein Name in der Mitte, vier Themen ringsum": "Introduction or CV: your name in the middle, four topics around it",
    Unterrichtsstunde: "Lesson",
    "Eine Treppe: Einstieg, Erarbeitung, Sicherung, Hausaufgabe": "A staircase: hook, work phase, recap, homework",
    "Forschungs-Poster": "Research poster",
    "Ein großes Poster als Überblick, die Kamera zoomt in jedes Feld": "One large poster as the overview, the camera zooms into each panel",
    "Vergleich A gegen B": "Comparison A vs. B",
    "Zwei Seiten, drei Kriterien, am Ende das Urteil": "Two sides, three criteria, the verdict at the end",
    Jahresrückblick: "Year in review",
    "Vier Quartale mit Höhepunkten, dazu Zahlen und ein Ausblick": "Four quarters with highlights, plus figures and an outlook",
    Quiz: "Quiz",
    "Fragen mit Antworten, die erst beim nächsten Klick erscheinen": "Questions whose answers appear on the next click",
  };

  // Texte mit Zahlen oder Namen darin.
  const P = [
    [/^(\d+) Objekte: Breite, Höhe und Drehung gelten für jedes\.$/, "$1 objects: width, height and rotation apply to each."],
    [/^(\d+) Folien exportiert mit Morph-Übergängen \(PowerPoint 2019\/365\)\.$/, "$1 slides exported with Morph transitions (PowerPoint 2019/365)."],
    [/^(\d+) Folien exportiert\.$/, "$1 slides exported."],
    [/^(\d+) Objekte und (\d+) Pfadschritte aus Prezi übernommen\./, "$1 objects and $2 path steps imported from Prezi."],
    [/\n\nNicht oder nur vereinfacht übernommen:\n/, "\n\nNot imported, or only simplified:\n"],
    [/^(\d+) Folien als Rahmen auf die Leinwand gelegt\.$/, "$1 slides placed on the canvas as frames."],
    [/^(\d+) Seiten als PDF gespeichert\.$/, "$1 pages saved as PDF."],
    [/^Lade „(.+)“ …$/, "Loading “$1” …"],
    [/^„(.+)“ ist in dieser Präsentation eingebettet\.$/, "“$1” is embedded in this presentation."],
    [/^(.+) \(fehlt hier\)$/, "$1 (missing here)"],
    [/^Stilkits konnten nicht gespeichert werden: /, "Style kits could not be saved: "],
    [/^Stilkit „(.+)“ gespeichert\.$/, "Style kit “$1” saved."],
    [/^240 von (\d+) – Suche verfeinern$/, "240 of $1 – refine your search"],
    [/^(\d+) Treffer$/, "$1 matches"],
    [/^Bildschirm (\d+): (.+?)( \(dieser\))?$/, (m, n, s, me) => `Screen ${n}: ${s}${me ? " (this one)" : ""}`],
    [/^Alle Fixierungen lösen \((\d+)\)$/, "Unlock all ($1)"],
    [/^Weitblick wurde beendet, bevor „(.+)“ gespeichert war \(Stand (.+)\)\. Wiederherstellen\?$/, (m, t, w) => `Weitblick closed before “${t}” was saved (state: ${tr(w)}). Restore?`],
    [/^Nicht gefunden: /, "Not found: "],
    [/^Vorlage „(.+)“ löschen\?$/, "Delete template “$1”?"],
    [/^„(.+)“ steht jetzt unter „Start“ bei den Vorlagen\.$/, "“$1” is now under “Start” with the templates."],
    [/Klicken: einfügen · Ziehen: an eine Stelle legen/, "Click: insert · Drag: place it"],
    [/^Tipp (\d+) von (\d+)$/, "Tip $1 of $2"],
    [/^(Ausrichten|Form|Diagramm): (.+)$/, (m, k, l) => `${{ Ausrichten: "Align", Form: "Shape", Diagramm: "Diagram" }[k]}: ${tr(l)}`],
    [/^Rahmen (\d+)$/, "Frame $1"],
    [/^alle (\d+) Sekunden$/, "every $1 seconds"],
    [/^Probedurchlauf: (.+) min$/, "Rehearsal: $1 min"],
    [/^Zeile (\d+), Spalte (\d+)$/, "Row $1, column $2"],
    [/^vor (\d+) Tagen$/, "$1 days ago"],
    [/^(Einblenden|Ausblenden): /, (m, k) => (k === "Einblenden" ? "Show: " : "Hide: ")],
  ];

  const KEYS = [
    [/Strg/g, "Ctrl"],
    [/Umschalt/g, "Shift"],
    [/\bEntf\b/g, "Del"],
    [/\bPos1\b/g, "Home"],
    [/Doppelklick/g, "Double-click"],
  ];

  let lang = "de";
  try {
    lang = localStorage.getItem("weitblick-lang") ?? (navigator.language?.startsWith("de") ? "de" : "en");
  } catch {
    // Standard: deutsch
  }

  function tr(s) {
    if (lang !== "en" || typeof s !== "string") return s;
    const t = s.trim().replace(/[ \t]*\n[ \t]+/g, " ");
    if (!t) return s;
    let out = D[t];
    if (out === undefined) {
      let x = t;
      for (const [re, rep] of P) x = x.replace(re, rep);
      if (x !== t) out = x;
    }
    // „Rückgängig (Strg+Z)“: bekannter Text mit Tastenkürzel in Klammern.
    const m = out === undefined && t.match(/^(.+) \(([^()]+)\)$/);
    if (m && D[m[1]] !== undefined) out = `${D[m[1]]} (${KEYS.reduce((x, [re, rep]) => x.replace(re, rep), m[2])})`;
    // Tastenkürzel wie „Strg+Umschalt+↑“ oder „Doppelklick“.
    if (out === undefined && t.length < 40 && KEYS.some(([re]) => re.test(t))) out = KEYS.reduce((x, [re, rep]) => x.replace(re, rep), t);
    if (out === undefined) return s;
    return s.replace(s.trim(), out);
  }

  // Quelltext je Knoten merken: so geht das Zurückschalten auf Deutsch, und eigene Änderungen lösen keine Schleife aus.
  const src = new WeakMap();
  const ATTRS = ["title", "placeholder", "aria-label", "alt"];
  const SKIP = ".world, #doc-title, .rehearsal-list .name, #title, #notes, #next, [contenteditable='true'], script, style";

  function fixText(n) {
    const p = n.parentElement;
    if (!p || p.closest(SKIP)) return;
    let o = src.get(n);
    if (!o || n.data !== o.out) o = { src: n.data };
    o.out = tr(o.src);
    src.set(n, o);
    if (n.data !== o.out) n.data = o.out;
  }

  function fixAttr(el, a) {
    if (!el.hasAttribute(a) || el.closest(SKIP)) return;
    const all = src.get(el) ?? {};
    const v = el.getAttribute(a);
    if (!all[a] || v !== all[a].out) all[a] = { src: v };
    all[a].out = tr(all[a].src);
    src.set(el, all);
    if (v !== all[a].out) el.setAttribute(a, all[a].out);
  }

  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeType === 1 && n.matches(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    for (let n = root; n; n = w.nextNode()) {
      if (n.nodeType === 3) fixText(n);
      else for (const a of ATTRS) fixAttr(n, a);
    }
  }

  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === "characterData") fixText(m.target);
      else if (m.type === "attributes") fixAttr(m.target, m.attributeName);
      else m.addedNodes.forEach(walk);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  // Meldungsfenster und Dateifilter von Tauri.
  const dialog = window.__TAURI__?.dialog;
  const opts = (o) => {
    if (!o || typeof o !== "object") return tr(o);
    const c = { ...o };
    for (const k of ["title", "okLabel", "cancelLabel"]) if (c[k]) c[k] = tr(c[k]);
    if (c.filters) c.filters = c.filters.map((f) => ({ ...f, name: tr(f.name) }));
    return c;
  };
  if (dialog) {
    // Eine Kopie mit übersetzenden Hüllen; falls __TAURI__.dialog nicht ersetzbar ist, die Methoden einzeln.
    const wrapped = {};
    for (const k of ["message", "ask", "confirm"]) if (typeof dialog[k] === "function") wrapped[k] = ((f) => (m, o) => f.call(dialog, tr(m), opts(o)))(dialog[k]);
    for (const k of ["save", "open"]) if (typeof dialog[k] === "function") wrapped[k] = ((f) => (o) => f.call(dialog, opts(o)))(dialog[k]);
    try {
      window.__TAURI__.dialog = { ...dialog, ...wrapped };
    } catch {
      // schreibgeschützt
    }
    if (window.__TAURI__.dialog.message !== wrapped.message)
      for (const k in wrapped)
        try {
          dialog[k] = wrapped[k];
        } catch {
          // bleibt deutsch
        }
  }

  window.weitblickI18n = {
    tr,
    get lang() {
      return lang;
    },
    set(l) {
      lang = l;
      try {
        localStorage.setItem("weitblick-lang", l);
      } catch {
        // nur für diese Sitzung
      }
      document.documentElement.lang = l;
      walk(document.body);
    },
  };
  document.documentElement.lang = lang;
  if (document.body) walk(document.body);
  else document.addEventListener("DOMContentLoaded", () => walk(document.body));
})();

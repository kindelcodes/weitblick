use base64::{Engine, engine::general_purpose::STANDARD};
use serde::{Deserialize, Serialize};
use std::fs::File;
use std::io::{Read, Write};

// Eine .weitblick-Datei ist ein ZIP-Container:
//   presentation.json  – Leinwand, Objekte, Rahmen, Pfad, Thema
//   media/…            – Bilder in Originalform
const PRESENTATION_ENTRY: &str = "presentation.json";
const MEDIA_DIR: &str = "media/";

// Eine Mediendatei auf dem Weg zwischen Oberfläche und Datei, Inhalt als Base64.
#[derive(Serialize, Deserialize)]
struct MediaFile {
    name: String,
    data: String,
}

#[derive(Serialize)]
struct Loaded {
    json: String,
    media: Vec<MediaFile>,
}

// Nur einfache Namen unter media/ zulassen, damit niemand aus dem Container herausschreibt.
fn is_safe_media_name(name: &str) -> bool {
    name.starts_with(MEDIA_DIR) && !name.contains("..") && !name.contains('\\') && name.len() > MEDIA_DIR.len()
}

// keep: Mediennamen, die unverändert aus der vorhandenen Datei keep_from übernommen werden (roh kopiert),
// statt sie als Base64 durch die Oberfläche zu schicken. Fehlt dort einer, schlägt das Speichern fehl und
// die Oberfläche schickt alles neu.
#[tauri::command]
fn save_presentation(path: String, json: String, media: Vec<MediaFile>, keep_from: Option<String>, keep: Option<Vec<String>>) -> Result<(), String> {
    // Erst in eine Nachbardatei schreiben und dann umbenennen,
    // damit ein Absturz nie eine halb geschriebene Präsentation hinterlässt.
    let tmp = format!("{path}.tmp");
    let written = write_presentation(&tmp, &json, media, keep_from.as_deref(), keep.unwrap_or_default());
    if let Err(e) = written {
        let _ = std::fs::remove_file(&tmp);
        return Err(e);
    }
    std::fs::rename(&tmp, &path).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))
}

fn write_presentation(tmp: &str, json: &str, media: Vec<MediaFile>, keep_from: Option<&str>, keep: Vec<String>) -> Result<(), String> {
    let file = File::create(tmp).map_err(|e| format!("Datei kann nicht angelegt werden: {e}"))?;
    let mut zip = zip::ZipWriter::new(file);
    let deflated = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);
    // Bilder sind schon komprimiert, nochmal packen kostet nur Zeit.
    let stored = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Stored);

    zip.start_file(PRESENTATION_ENTRY, deflated).map_err(|e| e.to_string())?;
    zip.write_all(json.as_bytes()).map_err(|e| e.to_string())?;
    for m in media {
        if !is_safe_media_name(&m.name) {
            return Err(format!("Ungültiger Medienname: {}", m.name));
        }
        let bytes = STANDARD.decode(m.data).map_err(|e| e.to_string())?;
        zip.start_file(m.name, stored).map_err(|e| e.to_string())?;
        zip.write_all(&bytes).map_err(|e| e.to_string())?;
    }
    if let (Some(src), false) = (keep_from, keep.is_empty()) {
        // Eigener Block: die alte Datei muss vor dem Umbenennen wieder geschlossen sein (Windows sperrt sie sonst).
        let mut old = zip::ZipArchive::new(File::open(src).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
        for name in keep {
            if !is_safe_media_name(&name) {
                return Err(format!("Ungültiger Medienname: {name}"));
            }
            let entry = old.by_name(&name).map_err(|_| format!("{name} fehlt in der vorhandenen Datei"))?;
            zip.raw_copy_file(entry).map_err(|e| e.to_string())?;
        }
    }
    zip.finish().map_err(|e| e.to_string())?;
    Ok(())
}

#[tauri::command]
fn open_presentation(path: String) -> Result<Loaded, String> {
    let file = File::open(&path).map_err(|e| format!("Datei kann nicht geöffnet werden: {e}"))?;
    let mut zip = zip::ZipArchive::new(file).map_err(|_| "Das ist keine Weitblick-Datei.".to_string())?;
    let mut json = String::new();
    let mut media = Vec::new();
    for i in 0..zip.len() {
        let mut entry = zip.by_index(i).map_err(|e| e.to_string())?;
        let name = entry.name().to_string();
        if name == PRESENTATION_ENTRY {
            entry.read_to_string(&mut json).map_err(|e| e.to_string())?;
        } else if entry.is_file() && is_safe_media_name(&name) {
            let mut bytes = Vec::new();
            entry.read_to_end(&mut bytes).map_err(|e| e.to_string())?;
            media.push(MediaFile { name, data: STANDARD.encode(bytes) });
        }
    }
    if json.is_empty() {
        return Err("In der Datei fehlt presentation.json.".to_string());
    }
    Ok(Loaded { json, media })
}

// Liest eine Bilddatei von der Festplatte, damit die Oberfläche sie einbetten kann.
#[tauri::command]
fn import_media(path: String) -> Result<MediaFile, String> {
    let bytes = std::fs::read(&path).map_err(|e| format!("Bild kann nicht gelesen werden: {e}"))?;
    let name = std::path::Path::new(&path)
        .file_name()
        .map(|n| n.to_string_lossy().into_owned())
        .unwrap_or_default();
    Ok(MediaFile { name, data: STANDARD.encode(bytes) })
}

// Namen aller auf diesem Rechner installierten Schriftfamilien, sortiert.
#[tauri::command]
async fn system_fonts() -> Vec<String> {
    let mut db = fontdb::Database::new();
    db.load_system_fonts();
    let mut names: Vec<String> = db
        .faces()
        .filter_map(|f| f.families.first().map(|(name, _)| name.clone()))
        .filter(|n| !n.starts_with('.') && !n.is_empty())
        .collect();
    names.sort_by_key(|n| n.to_lowercase());
    names.dedup();
    names
}

// Ein Schnitt einer Google-Schrift: Datei (woff2, Base64) plus die Angaben für @font-face.
#[derive(Serialize, Deserialize, Clone)]
struct FontFace {
    weight: String,
    style: String,
    range: String,
    data: String,
}

// Google liefert woff2 nur an moderne Browser aus, daher eine passende Kennung.
const FONT_UA: &str = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

fn css_value<'a>(block: &'a str, key: &str) -> Option<&'a str> {
    let start = block.find(key)? + key.len();
    let rest = &block[start..];
    Some(rest[..rest.find(';')?].trim())
}

// Lädt eine Schrift von Google Fonts (normal, fett, kursiv, fett-kursiv; nur lateinische Zeichen)
// und legt sie im App-Datenordner ab, damit sie später auch offline wieder verfügbar ist.
#[tauri::command]
async fn google_font(app: tauri::AppHandle, family: String) -> Result<Vec<FontFace>, String> {
    use tauri::Manager;
    let family = family.trim().to_string();
    if family.is_empty() || !family.chars().all(|c| c.is_alphanumeric() || c == ' ') {
        return Err("Ungültiger Schriftname.".into());
    }
    let cache_dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?.join("fonts");
    let cache_file = cache_dir.join(format!("{}.json", family.replace(' ', "_")));
    if let Ok(text) = std::fs::read_to_string(&cache_file) {
        if let Ok(faces) = serde_json::from_str::<Vec<FontFace>>(&text) {
            return Ok(faces);
        }
    }

    let name = family.replace(' ', "+");
    // Nicht jede Schrift hat alle Schnitte; dann mit weniger noch einmal versuchen.
    let variants = ["ital,wght@0,400;0,700;1,400;1,700", "wght@400;700", ""];
    let mut css = None;
    for v in variants {
        let spec = if v.is_empty() { name.clone() } else { format!("{name}:{v}") };
        let url = format!("https://fonts.googleapis.com/css2?family={spec}&display=swap");
        if let Ok(resp) = ureq::get(&url).set("User-Agent", FONT_UA).call() {
            css = resp.into_string().ok();
            break;
        }
    }
    let css = css.ok_or_else(|| format!("„{family}“ gibt es bei Google Fonts nicht, oder es besteht keine Internetverbindung."))?;

    let mut faces = Vec::new();
    // Jeder Block beginnt mit einem Kommentar wie /* latin */; nur lateinische Schnitte laden.
    for block in css.split("/* ").skip(1) {
        let subset = block.split(" */").next().unwrap_or("");
        if subset != "latin" && subset != "latin-ext" {
            continue;
        }
        let Some(src) = css_value(block, "src: url(").and_then(|s| s.split(')').next()) else {
            continue;
        };
        let bytes = ureq::get(src)
            .call()
            .map_err(|e| e.to_string())?
            .into_reader()
            .bytes()
            .collect::<Result<Vec<u8>, _>>()
            .map_err(|e| e.to_string())?;
        faces.push(FontFace {
            weight: css_value(block, "font-weight:").unwrap_or("400").to_string(),
            style: css_value(block, "font-style:").unwrap_or("normal").to_string(),
            range: css_value(block, "unicode-range:").unwrap_or("").to_string(),
            data: STANDARD.encode(bytes),
        });
    }
    if faces.is_empty() {
        return Err(format!("Für „{family}“ wurden keine passenden Schriftdateien gefunden."));
    }
    let _ = std::fs::create_dir_all(&cache_dir);
    let _ = std::fs::write(&cache_file, serde_json::to_string(&faces).unwrap_or_default());
    Ok(faces)
}

// Bildersuche bei Openverse (frei lizenzierte Bilder, ohne Schlüssel). Liefert die Antwort als JSON-Text.
#[tauri::command]
async fn openverse_search(query: String, page: u32) -> Result<String, String> {
    ureq::get("https://api.openverse.org/v1/images/")
        .set("User-Agent", "Weitblick")
        .query("q", query.trim())
        .query("page", &page.clamp(1, 20).to_string())
        .query("page_size", "20")
        .call()
        .map_err(|e| format!("Openverse ist nicht erreichbar ({e}). Besteht eine Internetverbindung?"))?
        .into_string()
        .map_err(|e| e.to_string())
}

const MAX_WEB_IMAGE: u64 = 30 * 1024 * 1024;

// Lädt ein Bild aus dem Netz (http/https, höchstens 30 MB), damit es eingebettet werden kann.
// name ist „bild.<endung>“ nach dem Inhaltstyp.
#[tauri::command]
async fn web_image(url: String) -> Result<MediaFile, String> {
    if !(url.starts_with("https://") || url.starts_with("http://")) {
        return Err("Ungültige Adresse.".into());
    }
    let resp = ureq::get(&url).set("User-Agent", "Weitblick").call().map_err(|e| format!("Bild konnte nicht geladen werden: {e}"))?;
    let ext = match resp.content_type() {
        "image/jpeg" | "image/jpg" => "jpg",
        "image/png" => "png",
        "image/gif" => "gif",
        "image/webp" => "webp",
        "image/svg+xml" => "svg",
        other => return Err(format!("Kein unterstütztes Bild ({other}).")),
    };
    let mut bytes = Vec::new();
    resp.into_reader().take(MAX_WEB_IMAGE + 1).read_to_end(&mut bytes).map_err(|e| e.to_string())?;
    if bytes.len() as u64 > MAX_WEB_IMAGE {
        return Err("Das Bild ist größer als 30 MB.".into());
    }
    Ok(MediaFile { name: format!("bild.{ext}"), data: STANDARD.encode(bytes) })
}

// Ein Eintrag in einem ZIP-Paket (z. B. PowerPoint): Text für XML-Teile, sonst Base64.
#[derive(Serialize, Deserialize)]
struct ZipEntry {
    name: String,
    #[serde(default)]
    text: Option<String>,
    #[serde(default)]
    data: Option<String>,
}

fn is_text_part(name: &str) -> bool {
    let n = name.to_lowercase();
    n.ends_with(".xml") || n.ends_with(".rels")
}

// Schreibt ein ZIP-Paket (für den PowerPoint-Export); erst in eine Nachbardatei, dann umbenennen.
#[tauri::command]
fn write_zip(path: String, entries: Vec<ZipEntry>) -> Result<(), String> {
    let tmp = format!("{path}.tmp");
    let file = File::create(&tmp).map_err(|e| format!("Datei kann nicht angelegt werden: {e}"))?;
    let mut zip = zip::ZipWriter::new(file);
    let options = zip::write::SimpleFileOptions::default().compression_method(zip::CompressionMethod::Deflated);
    for e in entries {
        if e.name.contains("..") || e.name.starts_with('/') {
            return Err(format!("Ungültiger Name im Paket: {}", e.name));
        }
        let bytes = match (e.text, e.data) {
            (Some(t), _) => t.into_bytes(),
            (None, Some(d)) => STANDARD.decode(d).map_err(|e| e.to_string())?,
            _ => Vec::new(),
        };
        zip.start_file(e.name, options).map_err(|e| e.to_string())?;
        zip.write_all(&bytes).map_err(|e| e.to_string())?;
    }
    zip.finish().map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, &path).map_err(|e| format!("Speichern fehlgeschlagen: {e}"))
}

// Liest ein ZIP-Paket (für den PowerPoint- und Prezi-Import): XML als Text, alles andere als Base64.
// filter: nur Einträge, deren Name dies enthält (die Offline-Prezi bringt sonst ihr ganzes Programm mit);
// skip: Einträge, deren Name dies enthält, auslassen (z. B. Vorschaubilder, die Weitblick nicht braucht).
#[tauri::command]
fn read_zip(path: String, filter: Option<String>, skip: Option<String>) -> Result<Vec<ZipEntry>, String> {
    let file = File::open(&path).map_err(|e| format!("Datei kann nicht geöffnet werden: {e}"))?;
    let mut zip = zip::ZipArchive::new(file).map_err(|_| "Das ist keine gültige ZIP-Datei (.pptx oder Offline-Prezi).".to_string())?;
    let mut out = Vec::new();
    for i in 0..zip.len() {
        let mut entry = zip.by_index(i).map_err(|e| e.to_string())?;
        if !entry.is_file()
            || filter.as_deref().is_some_and(|f| !entry.name().contains(f))
            || skip.as_deref().is_some_and(|s| entry.name().contains(s))
        {
            continue;
        }
        let name = entry.name().to_string();
        let mut bytes = Vec::new();
        entry.read_to_end(&mut bytes).map_err(|e| e.to_string())?;
        if is_text_part(&name) {
            out.push(ZipEntry { name, text: Some(String::from_utf8_lossy(&bytes).into_owned()), data: None });
        } else {
            out.push(ZipEntry { name, text: None, data: Some(STANDARD.encode(bytes)) });
        }
    }
    Ok(out)
}

// Eigene Stilkits und die Liste der letzten Präsentationen gelten für alle Präsentationen
// und liegen deshalb im App-Datenordner.
fn app_json_file(app: &tauri::AppHandle, name: &str) -> Result<std::path::PathBuf, String> {
    use tauri::Manager;
    let dir = app.path().app_local_data_dir().map_err(|e| e.to_string())?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.join(name))
}

fn load_app_json(app: &tauri::AppHandle, name: &str) -> Result<String, String> {
    Ok(std::fs::read_to_string(app_json_file(app, name)?).unwrap_or_else(|_| "[]".into()))
}

fn save_app_json(app: &tauri::AppHandle, name: &str, json: String) -> Result<(), String> {
    // Nur gültiges JSON schreiben, damit eine kaputte Datei nie den ganzen Inhalt verliert.
    serde_json::from_str::<serde_json::Value>(&json).map_err(|e| e.to_string())?;
    let file = app_json_file(app, name)?;
    let tmp = file.with_extension("json.tmp");
    std::fs::write(&tmp, json).map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, &file).map_err(|e| e.to_string())
}

#[tauri::command]
fn load_style_kits(app: tauri::AppHandle) -> Result<String, String> {
    load_app_json(&app, "style-kits.json")
}

#[tauri::command]
fn save_style_kits(app: tauri::AppHandle, json: String) -> Result<(), String> {
    save_app_json(&app, "style-kits.json", json)
}

#[tauri::command]
fn load_recent(app: tauri::AppHandle) -> Result<String, String> {
    load_app_json(&app, "recent.json")
}

#[tauri::command]
fn save_recent(app: tauri::AppHandle, json: String) -> Result<(), String> {
    save_app_json(&app, "recent.json", json)
}

// Autospeichern: Wiederherstellungsdatei und ihre Angaben (Originalpfad, Titel, Zeit) im App-Datenordner.
#[tauri::command]
fn recovery_path(app: tauri::AppHandle) -> Result<String, String> {
    Ok(app_json_file(&app, "autosave.weitblick")?.to_string_lossy().into_owned())
}

#[tauri::command]
fn load_recovery(app: tauri::AppHandle) -> Result<String, String> {
    load_app_json(&app, "recovery.json")
}

#[tauri::command]
fn save_recovery(app: tauri::AppHandle, json: String) -> Result<(), String> {
    save_app_json(&app, "recovery.json", json)
}

// Für den Startbildschirm: welche der zuletzt geöffneten Dateien gibt es noch?
#[tauri::command]
fn existing_files(paths: Vec<String>) -> Vec<bool> {
    paths.iter().map(|p| std::path::Path::new(p).is_file()).collect()
}

// Änderungszeit (ms seit 1970) verknüpfter Dateien, None wenn es sie nicht (mehr) gibt.
#[tauri::command]
fn file_mtimes(paths: Vec<String>) -> Vec<Option<u64>> {
    paths
        .iter()
        .map(|p| {
            let t = std::fs::metadata(p).and_then(|m| m.modified()).ok()?;
            Some(t.duration_since(std::time::UNIX_EPOCH).ok()?.as_millis() as u64)
        })
        .collect()
}

// Eine Datei mit dem Programm öffnen, das das System dafür vorsieht (z. B. ein Origin-Projekt mit Origin).
#[tauri::command]
fn open_file(path: String) -> Result<(), String> {
    tauri_plugin_opener::open_path(&path, None::<&str>).map_err(|e| format!("Datei kann nicht geöffnet werden: {e}"))
}

// EMF/WMF (Vorschaubilder eingebetteter OLE-Objekte in PowerPoint) als PNG; nur unter Windows mit
// Bordmitteln (System.Drawing über PowerShell), in bis zu dreifacher Größe, damit es beim Zoomen scharf bleibt.
#[tauri::command]
fn emf_to_png(data: String) -> Result<String, String> {
    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        let dir = std::env::temp_dir().join("weitblick");
        std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        let stamp = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_nanos()).unwrap_or(0);
        let input = dir.join(format!("ole-{stamp}.emf"));
        let output = dir.join(format!("ole-{stamp}.png"));
        std::fs::write(&input, STANDARD.decode(data).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
        let script = format!(
            "Add-Type -AssemblyName System.Drawing; $m = New-Object System.Drawing.Imaging.Metafile('{}'); \
             $s = [Math]::Min(3, 4000 / [Math]::Max($m.Width, $m.Height)); \
             $b = New-Object System.Drawing.Bitmap([int]($m.Width * $s), [int]($m.Height * $s)); \
             $g = [System.Drawing.Graphics]::FromImage($b); $g.SmoothingMode = 'AntiAlias'; \
             $g.DrawImage($m, 0, 0, $b.Width, $b.Height); $b.Save('{}', [System.Drawing.Imaging.ImageFormat]::Png)",
            input.display(),
            output.display()
        );
        let status = std::process::Command::new("powershell")
            .args(["-NoProfile", "-NonInteractive", "-Command", &script])
            .creation_flags(0x0800_0000) // kein Konsolenfenster
            .status()
            .map_err(|e| e.to_string())?;
        let png = std::fs::read(&output);
        let _ = std::fs::remove_file(&input);
        let _ = std::fs::remove_file(&output);
        if !status.success() {
            return Err("Vorschaubild ließ sich nicht umwandeln".into());
        }
        Ok(STANDARD.encode(png.map_err(|e| e.to_string())?))
    }
    // Linux: mit LibreOffice, falls installiert (soffice kennt EMF/WMF).
    #[cfg(not(windows))]
    {
        let dir = std::env::temp_dir().join("weitblick");
        std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
        let stamp = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_nanos()).unwrap_or(0);
        let input = dir.join(format!("ole-{stamp}.emf"));
        let output = dir.join(format!("ole-{stamp}.png"));
        std::fs::write(&input, STANDARD.decode(data).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
        let status = std::process::Command::new("soffice")
            .args(["--headless", "--convert-to", "png", "--outdir"])
            .arg(&dir)
            .arg(&input)
            .status();
        let png = std::fs::read(&output);
        let _ = std::fs::remove_file(&input);
        let _ = std::fs::remove_file(&output);
        match (status, png) {
            (Ok(s), Ok(png)) if s.success() => Ok(STANDARD.encode(png)),
            _ => Err("EMF-Vorschaubilder brauchen unter Linux LibreOffice (soffice)".into()),
        }
    }
}

// HTML-Export: eine Textdatei an den im Speichern-Dialog gewählten Ort schreiben.
#[tauri::command]
fn write_text(path: String, text: String) -> Result<(), String> {
    std::fs::write(&path, text).map_err(|e| e.to_string())
}

// Eingebettete Originaldatei zum Bearbeiten in den Temp-Ordner legen; liefert den Pfad.
#[tauri::command]
fn write_temp(name: String, data: String) -> Result<String, String> {
    let safe: String = name.chars().map(|c| if c.is_alphanumeric() || ".-_ ".contains(c) { c } else { '_' }).collect();
    let dir = std::env::temp_dir().join("weitblick");
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    let path = dir.join(safe);
    std::fs::write(&path, STANDARD.decode(data).map_err(|e| e.to_string())?).map_err(|e| e.to_string())?;
    Ok(path.to_string_lossy().into_owned())
}

// PDF direkt aus der WebView (WebView2): Seitengröße in Zoll, randlos, mit Hintergründen.
// Gedruckt wird mit den @media-print-Regeln, die Seite muss den Druckstapel also schon enthalten.
#[cfg(windows)]
#[tauri::command]
async fn export_pdf(webview: tauri::Webview, path: String, width: f64, height: f64) -> Result<(), String> {
    use webview2_com::{Microsoft::Web::WebView2::Win32::*, PrintToPdfCompletedHandler};
    use windows_core::{Interface, HSTRING};
    let (tx, rx) = std::sync::mpsc::channel::<Result<(), String>>();
    let fail = tx.clone();
    webview
        .with_webview(move |pw| {
            let run = || -> windows_core::Result<()> {
                unsafe {
                    let core = pw.controller().CoreWebView2()?.cast::<ICoreWebView2_7>()?;
                    let settings = pw.environment().cast::<ICoreWebView2Environment6>()?.CreatePrintSettings()?;
                    settings.SetPageWidth(width)?;
                    settings.SetPageHeight(height)?;
                    settings.SetMarginTop(0.0)?;
                    settings.SetMarginBottom(0.0)?;
                    settings.SetMarginLeft(0.0)?;
                    settings.SetMarginRight(0.0)?;
                    settings.SetShouldPrintBackgrounds(true)?;
                    settings.SetShouldPrintHeaderAndFooter(false)?;
                    let handler = PrintToPdfCompletedHandler::create(Box::new(move |hr, ok| {
                        let _ = tx.send(hr.map_err(|e| e.to_string()).and_then(|_| {
                            if ok { Ok(()) } else { Err("PDF konnte nicht geschrieben werden".into()) }
                        }));
                        Ok(())
                    }));
                    core.PrintToPdf(&HSTRING::from(path.as_str()), &settings, &handler)
                }
            };
            if let Err(e) = run() {
                let _ = fail.send(Err(e.to_string()));
            }
        })
        .map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || rx.recv().map_err(|e| e.to_string())?)
        .await
        .map_err(|e| e.to_string())?
}

// Linux (WebKitGTK): Druck in eine Datei ohne Dialog, Papier in Seitengröße der Präsentation, randlos.
#[cfg(target_os = "linux")]
#[tauri::command]
async fn export_pdf(webview: tauri::Webview, path: String, width: f64, height: f64) -> Result<(), String> {
    use webkit2gtk::{PrintOperation, PrintOperationExt};
    let (tx, rx) = std::sync::mpsc::channel::<Result<(), String>>();
    let fail = tx.clone();
    webview
        .with_webview(move |pw| {
            let run = || -> Result<(), String> {
                let uri = webkit2gtk::glib::filename_to_uri(&path, None).map_err(|e| e.to_string())?;
                let settings = gtk::PrintSettings::new();
                settings.set_printer("Print to File");
                settings.set(gtk::PRINT_SETTINGS_OUTPUT_FILE_FORMAT, Some("pdf"));
                settings.set(gtk::PRINT_SETTINGS_OUTPUT_URI, Some(uri.as_str()));
                let paper = gtk::PaperSize::new_custom("weitblick", "Weitblick", width * 25.4, height * 25.4, gtk::Unit::Mm);
                let setup = gtk::PageSetup::new();
                setup.set_orientation(gtk::PageOrientation::Portrait);
                setup.set_paper_size(&paper);
                for set in [gtk::PageSetup::set_top_margin, gtk::PageSetup::set_bottom_margin, gtk::PageSetup::set_left_margin, gtk::PageSetup::set_right_margin] {
                    set(&setup, 0.0, gtk::Unit::Mm);
                }
                let op = PrintOperation::new(&pw.inner());
                op.set_print_settings(&settings);
                op.set_page_setup(&setup);
                // shortcut: die Handler halten die Operation am Leben (kleiner Kreisverweis pro Export), bis sie fertig ist.
                let keep = op.clone();
                let done = tx.clone();
                op.connect_finished(move |_| {
                    let _ = &keep;
                    let _ = done.send(Ok(()));
                });
                let failed = tx.clone();
                op.connect_failed(move |_, e| {
                    let _ = failed.send(Err(e.to_string()));
                });
                op.print();
                Ok(())
            };
            if let Err(e) = run() {
                let _ = fail.send(Err(e));
            }
        })
        .map_err(|e| e.to_string())?;
    tauri::async_runtime::spawn_blocking(move || rx.recv().map_err(|e| e.to_string())?)
        .await
        .map_err(|e| e.to_string())?
}

// Andere Systeme: kein direkter PDF-Weg, die Oberfläche fällt auf den Druckdialog zurück.
#[cfg(not(any(windows, target_os = "linux")))]
#[tauri::command]
async fn export_pdf(path: String, width: f64, height: f64) -> Result<(), String> {
    let _ = (path, width, height);
    Err("unsupported".into())
}

// Eigene Vorlagen: .weitblick-Dateien im Ordner „vorlagen“ der App-Daten.
fn templates_path(app: &tauri::AppHandle) -> Result<std::path::PathBuf, String> {
    let dir = app_json_file(app, "vorlagen")?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir)
}

#[tauri::command]
fn template_dir(app: tauri::AppHandle) -> Result<String, String> {
    Ok(templates_path(&app)?.to_string_lossy().into_owned())
}

#[tauri::command]
fn list_templates(app: tauri::AppHandle) -> Result<Vec<String>, String> {
    let mut files: Vec<String> = std::fs::read_dir(templates_path(&app)?)
        .map_err(|e| e.to_string())?
        .filter_map(|e| e.ok().map(|e| e.path()))
        .filter(|p| p.extension().is_some_and(|x| x.eq_ignore_ascii_case("weitblick")))
        .map(|p| p.to_string_lossy().into_owned())
        .collect();
    files.sort();
    Ok(files)
}

// Löscht nur Dateien direkt im Vorlagen-Ordner, nichts anderes.
#[tauri::command]
fn delete_template(app: tauri::AppHandle, path: String) -> Result<(), String> {
    let dir = templates_path(&app)?.canonicalize().map_err(|e| e.to_string())?;
    let file = std::path::Path::new(&path).canonicalize().map_err(|e| e.to_string())?;
    if file.parent() != Some(dir.as_path()) {
        return Err("Keine Vorlage".into());
    }
    std::fs::remove_file(file).map_err(|e| e.to_string())
}

// Wurde die App per Doppelklick auf eine .weitblick-Datei gestartet, steht deren Pfad in den Argumenten.
#[tauri::command]
fn startup_file() -> Option<String> {
    std::env::args()
        .skip(1)
        .find(|a| a.to_lowercase().ends_with(".weitblick") && std::path::Path::new(a).is_file())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            save_presentation,
            open_presentation,
            import_media,
            startup_file,
            system_fonts,
            google_font,
            openverse_search,
            web_image,
            load_style_kits,
            save_style_kits,
            load_recent,
            save_recent,
            existing_files,
            recovery_path,
            load_recovery,
            save_recovery,
            file_mtimes,
            emf_to_png,
            open_file,
            write_temp,
            export_pdf,
            template_dir,
            list_templates,
            delete_template,
            write_zip,
            write_text,
            read_zip
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod tests {
    use super::*;

    // Speichern mit keep: unveränderte Medien kommen roh aus der alten Datei, auch wenn es dieselbe Datei ist.
    #[test]
    fn save_keeps_media_from_existing_file() {
        let dir = std::env::temp_dir().join(format!("weitblick-test-{}", std::process::id()));
        std::fs::create_dir_all(&dir).unwrap();
        let path = dir.join("a.weitblick").to_string_lossy().into_owned();
        let img = MediaFile { name: "media/a.png".into(), data: STANDARD.encode(b"PNGDATA") };
        save_presentation(path.clone(), "{}".into(), vec![img], None, None).unwrap();
        let new = MediaFile { name: "media/b.png".into(), data: STANDARD.encode(b"NEW") };
        save_presentation(path.clone(), "{\"v\":2}".into(), vec![new], Some(path.clone()), Some(vec!["media/a.png".into()])).unwrap();
        let loaded = open_presentation(path.clone()).unwrap();
        assert_eq!(loaded.json, "{\"v\":2}");
        let mut names: Vec<_> = loaded.media.iter().map(|m| (m.name.clone(), STANDARD.decode(&m.data).unwrap())).collect();
        names.sort();
        assert_eq!(names, vec![("media/a.png".into(), b"PNGDATA".to_vec()), ("media/b.png".into(), b"NEW".to_vec())]);
        // Fehlt ein übernommenes Medium, bleibt die Datei unverändert und es gibt keinen Rest.
        assert!(save_presentation(path.clone(), "{}".into(), vec![], Some(path.clone()), Some(vec!["media/x.png".into()])).is_err());
        assert_eq!(open_presentation(path.clone()).unwrap().json, "{\"v\":2}");
        assert!(!std::path::Path::new(&format!("{path}.tmp")).exists());
        std::fs::remove_dir_all(dir).unwrap();
    }
}

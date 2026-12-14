# Google Family Link Card — Lovelace-Karte für Home Assistant

[![HACS Badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/dgirod/Google-Family-Link-Card.svg)](https://github.com/dgirod/Google-Family-Link-Card/releases)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

[English](README.en.md) | **Deutsch**

Eine Lovelace-Karte für Home Assistant, die Bildschirmzeit und Gerätesteuerung aus **Google Family Link** für deine Kinder anzeigt. Sie stellt die Entitäten der Integration [HAFamilyLink](https://github.com/noiwid/HAFamilyLink) dar: eine Karte pro Kind, mit Sperren pro Gerät, Status von Schlafenszeit und Schulzeit, Bonuszeit und App-Nutzung.

## Screenshots

| Zeit hinzufügen aktiviert | Ansichtsmodus ohne Zeitverlängerung |
|:---:|:---:|
| ![Zeit hinzufügen aktiviert](images/screenshot-add-time.png) | ![Ansichtsmodus ohne Zeitverlängerung](images/screenshot-view-only.png) |

---

## Funktionen

- **Bildschirmzeit-Kreis** — die heutige Gesamt-Bildschirmzeit des Kindes, immer zentriert und lesbar, egal wie lang (z.B. `59 Min` oder `1 Std 58 Min`)
- **Eine Karte pro Gerät** — Sperren/Entsperren, Status-Etiketten (Gesperrt, Schlafenszeit, Schulzeit, Limit erreicht, Bonus aktiv) und ein Balken für genutzte/verbleibende Zeit im Verhältnis zum Tageslimit
- **Bonuszeit mit einem Tipp** — Schaltflächen `+15 / +30 / +60 Min` pro Gerät, dazu ein Zurücksetzen-Knopf, solange ein Bonus aktiv ist
- **App-Nutzung** — die heute meistgenutzten Apps des Kindes mit App-Symbol, Nutzungsbalken und einstellbarer Anzahl (1–10)
- **Zeitpläne** — Schlafenszeit und Schulzeit mit dem heutigen Zeitplan, einem Etikett "Aktiv/Inaktiv" (läuft gerade oder nicht) und einem Ein/Aus-Schalter
- **Automatische Erkennung** — der grafische Karten-Editor findet Kinder und Geräte selbst in deinen Home-Assistant-Entitäten, für den Einstieg ist kein YAML nötig
- Deutsch und Englisch (wird automatisch aus der Sprache deines Home Assistant übernommen)

---

## Voraussetzungen

Die Karte **zeigt** nur Daten an. Zuerst muss die Integration [HAFamilyLink](https://github.com/noiwid/HAFamilyLink) installiert und eingerichtet sein, denn sie erzeugt die Sensoren, Schalter und Schaltflächen, die die Karte liest.

---

<!-- ha-marketplace:exclude-start -->
## Installation über den Marketplace

Am schnellsten geht es mit diesem Knopf. Er öffnet die Karte direkt im Marketplace deines Home Assistant:

[![In Home Assistant öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=dgirod&repository=Google-Family-Link-Card&category=plugin)

Danach:
1. Auf **Herunterladen** klicken.
2. Den Browser neu laden (Strg+Shift+R), damit Home Assistant die neue Ressource lädt.
3. Ein Dashboard bearbeiten → **Karte hinzufügen** → nach **Google Family Link Card** suchen.

**Ohne Knopf:** Im Marketplace oben rechts über das Drei-Punkte-Menü (⋮) die benutzerdefinierten Repositories öffnen, `https://github.com/dgirod/Google-Family-Link-Card` mit dem Typ **Dashboard** hinzufügen und dann wie oben weitermachen.
<!-- ha-marketplace:exclude-end -->

---

## Konfiguration

| Option | Typ | Standard | Beschreibung |
|---|---|---|---|
| `type` | string | Pflicht | `custom:google-family-link-card` |
| `child` | string | Pflicht | Entitäts-Kürzel des Kindes (im grafischen Editor aus der Liste wählen) |
| `devices` | Liste | `[]` | Geräte-Kürzel, die als Gerätekarten unter dem Bildschirmzeit-Kreis erscheinen |
| `name` | string | automatisch | Ersetzt den angezeigten Namen des Kindes |
| `show_devices` | boolean | `true` | Bereich Geräte anzeigen (inkl. Schaltflächen "Zeit hinzufügen") |
| `show_apps` | boolean | `true` | Bereich App-Nutzung anzeigen |
| `max_apps` | Zahl | `5` | Maximale Anzahl angezeigter Apps (1–10) |
| `show_schedules` | boolean | `true` | Bereich Zeitpläne anzeigen (Schlafenszeit / Schulzeit) |
| `show_bedtime_toggle` | boolean | `true` | Ein/Aus-Schalter der Schlafenszeit anzeigen (die Zeile selbst bleibt immer sichtbar) |
| `show_school_time_toggle` | boolean | `true` | Ein/Aus-Schalter der Schulzeit anzeigen (die Zeile selbst bleibt immer sichtbar) |

### Beispiel

```yaml
type: custom:google-family-link-card
child: amelie
devices:
  - samsung_a52
name: Amélie
show_devices: true
show_apps: true
max_apps: 5
show_schedules: true
show_bedtime_toggle: true
show_school_time_toggle: true
```

Am einfachsten richtest du die Karte über den **grafischen Editor** ein. Er listet alle Kinder und Geräte auf, die er in deinen HAFamilyLink-Entitäten findet, sodass du selten YAML von Hand schreiben musst.

---

## Was die Karte anzeigt

- **Bildschirmzeit heute** — ein Kreis mit der heutigen Gesamt-Bildschirmzeit des Kindes und der Anzahl Geräte, die gerade ein Zeitlimit haben
- **Geräte** — eine Karte pro eingerichtetem Gerät mit:
  - Gerätename und Sperren/Entsperren
  - Etiketten: Gesperrt, Schlafenszeit, Schulzeit, Limit erreicht, Bonus aktiv
  - einem Balken: genutzt / verbleibend, im Verhältnis zum Tageslimit
  - **Zeit hinzufügen**: Schaltflächen `+15 / +30 / +60 Min`, dazu **Bonus zurücksetzen**, sobald ein Bonus aktiv ist
- **App-Nutzung** — die heute meistgenutzten Apps (Anzahl einstellbar), jeweils mit Symbol, Nutzungsbalken und genutzter Zeit
- **Zeitpläne** — Schlafenszeit und Schulzeit des Kindes mit dem heutigen Zeitplan, einem Etikett "Aktiv/Inaktiv" und einem Ein/Aus-Schalter

---

## Entitäten-Übersicht

Zur Fehlersuche: Diese Entitäten liest die Karte (alle von HAFamilyLink erzeugt).

**Pro Kind** — `sensor.<kind>_daily_screen_time` (oder `sensor.<kind>_family_link_<kind>_daily_screen_time`)
- Zustand: heute genutzte Minuten insgesamt
- Attribute: `child_name`, `apps` (Liste aus `{name, package, minutes}`)

**Pro Gerät** (`<gerät>` = Geräte-Kürzel):
- `sensor.<gerät>_screen_time_remaining` — verbleibende Minuten; Attribute: `used_minutes`, `total_allowed_minutes`, `daily_limit_enabled`, `device_name`
- `binary_sensor.<gerät>_bedtime_active`
- `binary_sensor.<gerät>_school_time_active`
- `binary_sensor.<gerät>_daily_limit_reached`
- `switch.<gerät>` — an = entsperrt, aus = gesperrt
- `sensor.<gerät>_active_bonus` — aktive Bonusminuten
- `button.<gerät>_15min` / `_30min` / `_60min` — Bonuszeit gewähren
- `button.<gerät>_reset_bonus`

**Zeitpläne pro Kind:**
- `switch.<kind>_bedtime`
- `switch.<kind>_school_time`
- `time.<kind>_family_link_<wochentag>_bedtime_start` / `_end` und `time.<kind>_family_link_<wochentag>_school_time_start` / `_end` — der heutige Zeitplan im Bereich Zeitpläne (`<wochentag>` = `monday` … `sunday`)

---

## Fehlerbehebung

**"Please define a child entity slug"** — in der Kartenkonfiguration fehlt `child`, oder die Integration HAFamilyLink ist noch nicht installiert bzw. eingerichtet.

**Keine Geräte sichtbar** — Geräte werden nicht automatisch hinzugefügt. Wähle sie im grafischen Editor aus oder trage sie in YAML unter `devices:` ein. Prüfe, ob es `sensor.<gerät>_screen_time_remaining` gibt.

**Karte ändert sich nach einem neuen Release nicht** — Der Marketplace oder der Browser speichern die alte Version zwischen. Prüfe die Version im Marketplace und lade die Seite dann hart neu (Strg+Shift+R).

---

## Lizenz

MIT

## Danksagung

Entwickelt, um die Daten der Integration [HAFamilyLink](https://github.com/noiwid/HAFamilyLink) von noiwid darzustellen.

type MinuteFormatter = (h: number, m: number) => string;
type MinutePartFormatter = (h: number, m: number) => [string, string];

export interface EditorTranslations {
  no_integration: string;
  child: string;
  select_child: string;
  child_placeholder: string;
  child_hint: string;
  devices: string;
  devices_hint: string;
  no_devices: string;
  select_child_first: string;
  options: string;
  display_name: string;
  display_name_placeholder: string;
  max_apps: string;
  show_devices: string;
  show_apps: string;
  show_schedules: string;
  show_bedtime_toggle: string;
  show_school_time_toggle: string;
}

export interface Translations {
  screen_time_today: string;
  used: string;
  remaining: string;
  limit: string;
  no_limit: string;
  devices: string;
  lock: string;
  unlock: string;
  add_time: string;
  apps: string;
  bedtime: string;
  school_time: string;
  active: string;
  inactive: string;
  bonus_active: string;
  reset_bonus: string;
  from: string;
  to: string;
  limit_reached: string;
  min: string;
  of: string;
  schedules: string;
  today: string;
  devices_with_limit: (n: number) => string;
  unavailable: string;
  not_applied: (name: string) => string;
  minutes_format: MinuteFormatter;
  minutes_format_parts: MinutePartFormatter;
  editor: EditorTranslations;
}

export const TRANSLATIONS: Record<string, Translations> = {
  en: {
    screen_time_today: "Screen Time Today",
    used: "Used",
    remaining: "Remaining",
    limit: "Daily Limit",
    no_limit: "No Limit",
    devices: "Devices",
    lock: "Lock",
    unlock: "Unlock",
    add_time: "Add Time",
    apps: "App Usage",
    bedtime: "Bedtime",
    school_time: "School Time",
    active: "Active",
    inactive: "Inactive",
    bonus_active: "Bonus active",
    reset_bonus: "Reset Bonus",
    from: "from",
    to: "to",
    limit_reached: "Limit reached",
    min: "min",
    of: "of",
    schedules: "Schedules",
    today: "Today",
    devices_with_limit: (n) => `${n} ${n === 1 ? "device" : "devices"} with time limit`,
    unavailable: "Unavailable",
    not_applied: (name) => `${name}: the change was not applied. Google Family Link may have rejected it.`,
    minutes_format: (h, m) => (h > 0 ? `${h}h ${m}m` : `${m}m`),
    minutes_format_parts: (h, m) => [`${h}h`, `${m}m`],
    editor: {
      no_integration: "No HAFamilyLink entities found. Make sure the <strong>HAFamilyLink</strong> integration is installed and configured.",
      child: "Child",
      select_child: "— Select child —",
      child_placeholder: "e.g. john_smith",
      child_hint: "Entity slug of the child (HAFamilyLink integration)",
      devices: "Devices",
      devices_hint: "Select the devices that belong to this child",
      no_devices: "No devices auto-detected for this child yet. Data will populate after the integration fetches its first update.",
      select_child_first: "Select a child to configure devices.",
      options: "Options",
      display_name: "Display name (optional)",
      display_name_placeholder: "Overrides auto-detected name",
      max_apps: "Max apps to show (1–10)",
      show_devices: "Show Devices section (add extra time)",
      show_apps: "Show App Usage section",
      show_schedules: "Show Schedules section",
      show_bedtime_toggle: "Show Bedtime on/off switch",
      show_school_time_toggle: "Show School Time on/off switch",
    },
  },
  de: {
    screen_time_today: "Bildschirmzeit Heute",
    used: "Genutzt",
    remaining: "Verbleibend",
    limit: "Tageslimit",
    no_limit: "Kein Limit",
    devices: "Geräte",
    lock: "Sperren",
    unlock: "Entsperren",
    add_time: "Zeit hinzufügen",
    apps: "App-Nutzung",
    bedtime: "Schlafenszeit",
    school_time: "Schulzeit",
    active: "Aktiv",
    inactive: "Inaktiv",
    bonus_active: "Bonus aktiv",
    reset_bonus: "Bonus zurücksetzen",
    from: "von",
    to: "bis",
    limit_reached: "Limit erreicht",
    min: "Min",
    of: "von",
    schedules: "Zeitpläne",
    today: "Heute",
    devices_with_limit: (n) => `${n} ${n === 1 ? "Gerät" : "Geräte"} mit Zeitlimit`,
    unavailable: "Nicht verfügbar",
    not_applied: (name) => `${name}: Die Änderung wurde nicht übernommen. Google Family Link hat sie möglicherweise abgelehnt.`,
    minutes_format: (h, m) => (h > 0 ? `${h} Std ${m} Min` : `${m} Min`),
    minutes_format_parts: (h, m) => [`${h} Std`, `${m} Min`],
    editor: {
      no_integration: "Keine HAFamilyLink-Entitäten gefunden. Prüfe, ob die Integration <strong>HAFamilyLink</strong> installiert und eingerichtet ist.",
      child: "Kind",
      select_child: "— Kind auswählen —",
      child_placeholder: "z.B. max_muster",
      child_hint: "Entitäts-Kürzel des Kindes (Integration HAFamilyLink)",
      devices: "Geräte",
      devices_hint: "Wähle die Geräte aus, die zu diesem Kind gehören",
      no_devices: "Für dieses Kind wurden noch keine Geräte gefunden. Sie erscheinen, sobald die Integration zum ersten Mal Daten abgerufen hat.",
      select_child_first: "Wähle zuerst ein Kind aus, um Geräte einzurichten.",
      options: "Optionen",
      display_name: "Anzeigename (optional)",
      display_name_placeholder: "Ersetzt den automatisch erkannten Namen",
      max_apps: "Maximale Anzahl Apps (1–10)",
      show_devices: "Bereich Geräte anzeigen (Zeit hinzufügen)",
      show_apps: "Bereich App-Nutzung anzeigen",
      show_schedules: "Bereich Zeitpläne anzeigen",
      show_bedtime_toggle: "Schalter für Schlafenszeit anzeigen",
      show_school_time_toggle: "Schalter für Schulzeit anzeigen",
    },
  },
};

export function getTranslations(hass: { locale?: { language: string }; language?: string } | null): Translations {
  const lang = hass?.locale?.language ?? hass?.language ?? "en";
  const key = lang.toLowerCase().startsWith("de") ? "de" : "en";
  return TRANSLATIONS[key];
}

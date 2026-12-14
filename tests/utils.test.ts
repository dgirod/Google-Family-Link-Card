import { describe, expect, it } from "vitest";
import { escapeHtml, minutesToDisplay } from "../src/utils";
import { TRANSLATIONS } from "../src/translations";

const de = TRANSLATIONS.de;
const en = TRANSLATIONS.en;

describe("minutesToDisplay", () => {
  it("shows a dash for missing values", () => {
    expect(minutesToDisplay(null, de)).toBe("—");
    expect(minutesToDisplay(undefined, de)).toBe("—");
    expect(minutesToDisplay(NaN, de)).toBe("—");
  });

  it("formats minutes and hours", () => {
    expect(minutesToDisplay(7, de)).toBe("7 Min");
    expect(minutesToDisplay(90, de)).toBe("1 Std 30 Min");
    expect(minutesToDisplay(90, en)).toBe("1h 30m");
  });

  it("rounds and never goes negative", () => {
    expect(minutesToDisplay(59.6, de)).toBe("1 Std 0 Min");
    expect(minutesToDisplay(-5, de)).toBe("0 Min");
  });
});

describe("escapeHtml", () => {
  it("escapes markup", () => {
    expect(escapeHtml('<img src=x onerror="a">&')).toBe("&lt;img src=x onerror=&quot;a&quot;&gt;&amp;");
  });
});

describe("devices_with_limit", () => {
  it("uses singular and plural", () => {
    expect(de.devices_with_limit(1)).toBe("1 Gerät mit Zeitlimit");
    expect(de.devices_with_limit(2)).toBe("2 Geräte mit Zeitlimit");
    expect(en.devices_with_limit(1)).toBe("1 device with time limit");
    expect(en.devices_with_limit(3)).toBe("3 devices with time limit");
  });
});

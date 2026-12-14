// @vitest-environment happy-dom
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import type { FamilyLinkCardConfig, HassEntity, HomeAssistant } from "../src/types";

type Card = HTMLElement & { setConfig(c: FamilyLinkCardConfig): void; hass: HomeAssistant };
type Editor = HTMLElement & { setConfig(c: FamilyLinkCardConfig): void; hass: HomeAssistant };

const WEEKDAY = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"][new Date().getDay()];

function entity(entity_id: string, state: string, attributes: Record<string, unknown> = {}): HassEntity {
  return { entity_id, state, attributes, last_changed: "", last_updated: "" };
}

function baseStates(): Record<string, HassEntity> {
  const list = [
    entity("sensor.kid_family_link_kid_daily_screen_time", "95", { child_name: "Kid", apps: [] }),
    entity("sensor.phone_screen_time_remaining", "30", { used_minutes: 60, total_allowed_minutes: 90, daily_limit_enabled: true, device_name: "Phone" }),
    entity("switch.phone", "off", { friendly_name: "Phone" }),
    entity("button.phone_15min", "unknown"),
    entity("button.phone_30min", "unknown"),
    entity("button.phone_60min", "unknown"),
    entity("binary_sensor.phone_bedtime_active", "off"),
    entity("binary_sensor.phone_school_time_active", "on", { schooltime_start: "2026-12-14T10:03:00+01:00", schooltime_end: "2026-12-14T23:59:00+01:00" }),
    entity("switch.kid_family_link_kid_bedtime", "on", { friendly_name: "Kid Bedtime" }),
    entity("switch.kid_family_link_kid_school_time", "off", { friendly_name: "Kid School time" }),
    entity(`time.kid_family_link_${WEEKDAY}_school_time_start`, "08:00:00"),
    entity(`time.kid_family_link_${WEEKDAY}_school_time_end`, "17:00:00"),
    entity(`time.kid_family_link_${WEEKDAY}_bedtime_start`, "20:00:00"),
    entity(`time.kid_family_link_${WEEKDAY}_bedtime_end`, "07:30:00"),
  ];
  return Object.fromEntries(list.map((e) => [e.entity_id, e]));
}

function makeHass(states = baseStates(), callService = vi.fn().mockResolvedValue(undefined)): HomeAssistant {
  return { states, language: "de", locale: { language: "de" }, callService };
}

function mount(config: Partial<FamilyLinkCardConfig> = {}, hass = makeHass()): { card: Card; root: ShadowRoot; hass: HomeAssistant } {
  const card = document.createElement("google-family-link-card") as Card;
  card.setConfig({ type: "custom:google-family-link-card", child: "kid", devices: ["phone"], ...config });
  card.hass = hass;
  document.body.appendChild(card);
  return { card, root: card.shadowRoot!, hass };
}

const text = (el: Element | null) => el?.textContent?.replace(/\s+/g, " ").trim() ?? "";

beforeAll(async () => {
  await import("../src/google-family-link-card");
});

afterEach(() => {
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("header and screen time", () => {
  it("splits hours and minutes in the bubble", () => {
    const { root } = mount();
    expect(text(root.querySelector(".bubble-h"))).toBe("1 Std");
    expect(text(root.querySelector(".bubble-m"))).toBe("35 Min");
  });

  it("uses the singular for one device with a limit", () => {
    const { root } = mount();
    expect(text(root.querySelector(".st-subtitle"))).toBe("1 Gerät mit Zeitlimit");
  });
});

describe("schedules", () => {
  it("shows today's planned times instead of the running window", () => {
    const { root } = mount();
    const times = [...root.querySelectorAll(".sched-time")].map(text);
    expect(times).toEqual(["von 20:00 bis 07:30", "von 08:00 bis 17:00"]);
  });

  it("falls back to the sensor window when there is no plan", () => {
    const states = baseStates();
    delete states[`time.kid_family_link_${WEEKDAY}_school_time_start`];
    const { root } = mount({}, makeHass(states));
    const school = root.querySelectorAll(".schedule-item")[1];
    expect(text(school.querySelector(".sched-time"))).toMatch(/^von .+ bis .+$/);
    expect(text(school.querySelector(".sched-time"))).not.toContain("08:00");
  });

  it("hides only the switches when the toggle options are off", () => {
    const { root } = mount({ show_bedtime_toggle: false, show_school_time_toggle: false });
    expect(root.querySelectorAll(".schedule-item")).toHaveLength(2);
    expect(root.querySelectorAll("[data-action='toggle-switch']")).toHaveLength(0);
  });
});

describe("unavailable entities", () => {
  it("disables a schedule switch that is unavailable", () => {
    const states = baseStates();
    states["switch.kid_family_link_kid_school_time"].state = "unavailable";
    const { root, hass } = mount({}, makeHass(states));
    const [bed, school] = root.querySelectorAll<HTMLButtonElement>("[data-action='toggle-switch']");
    expect(bed.disabled).toBe(false);
    expect(school.disabled).toBe(true);
    school.click();
    expect(hass.callService).not.toHaveBeenCalled();
  });

  it("disables the lock button and shows it as unavailable", () => {
    const states = baseStates();
    states["switch.phone"].state = "unavailable";
    const { root } = mount({}, makeHass(states));
    const lock = root.querySelector<HTMLButtonElement>("[data-action='toggle-lock']")!;
    expect(lock.disabled).toBe(true);
    expect(lock.title).toBe("Nicht verfügbar");
  });

  it("keeps bonus buttons enabled when their state is only unknown", () => {
    const { root } = mount();
    const bonus = [...root.querySelectorAll<HTMLButtonElement>("[data-action='bonus']")];
    expect(bonus).toHaveLength(3);
    expect(bonus.every((b) => !b.disabled)).toBe(true);
  });
});

describe("actions", () => {
  it("calls the right service for each control", async () => {
    const { root, hass } = mount();
    root.querySelector<HTMLElement>("[data-action='toggle-lock']")!.click();
    await vi.waitFor(() => expect(hass.callService).toHaveBeenCalledTimes(1));
    root.querySelector<HTMLElement>("[data-minutes='30']")!.click();
    await vi.waitFor(() => expect(hass.callService).toHaveBeenCalledTimes(2));
    expect(hass.callService).toHaveBeenNthCalledWith(1, "switch", "turn_on", { entity_id: "switch.phone" });
    expect(hass.callService).toHaveBeenNthCalledWith(2, "button", "press", { entity_id: "button.phone_30min" });
  });

  it("ignores a second click while the first one is still running", async () => {
    let finish!: () => void;
    const callService = vi.fn(() => new Promise<void>((resolve) => { finish = resolve; }));
    const { root, hass } = mount({}, makeHass(baseStates(), callService));
    root.querySelectorAll<HTMLElement>("[data-action='toggle-switch']")[1].click();
    const pending = root.querySelectorAll<HTMLButtonElement>("[data-action='toggle-switch']")[1];
    expect(pending.disabled).toBe(true);
    pending.click();
    expect(hass.callService).toHaveBeenCalledTimes(1);
    finish();
    await vi.waitFor(() => expect(root.querySelectorAll<HTMLButtonElement>("[data-action='toggle-switch']")[1].disabled).toBe(false));
  });

  it("does not throw when the service call fails", async () => {
    const callService = vi.fn().mockRejectedValue(new Error("boom"));
    const { root } = mount({}, makeHass(baseStates(), callService));
    root.querySelectorAll<HTMLElement>("[data-action='toggle-switch']")[1].click();
    await vi.waitFor(() => expect(root.querySelectorAll<HTMLButtonElement>("[data-action='toggle-switch']")[1].disabled).toBe(false));
  });

  it("notifies when a switch reverts after a successful call", async () => {
    vi.useFakeTimers();
    const { card, root } = mount();
    const notify = vi.fn();
    document.addEventListener("hass-notification", notify);
    root.querySelectorAll<HTMLElement>("[data-action='toggle-switch']")[1].click();
    await vi.advanceTimersByTimeAsync(9000);
    document.removeEventListener("hass-notification", notify);
    expect(notify).toHaveBeenCalledTimes(1);
    expect((notify.mock.calls[0][0] as CustomEvent).detail.message).toContain("Kid School time");
    expect(card.isConnected).toBe(true);
  });

  it("stays quiet when the switch keeps the new state", async () => {
    vi.useFakeTimers();
    const hass = makeHass();
    const { card, root } = mount({}, hass);
    const notify = vi.fn();
    document.addEventListener("hass-notification", notify);
    root.querySelectorAll<HTMLElement>("[data-action='toggle-switch']")[1].click();
    await vi.advanceTimersByTimeAsync(10);
    hass.states["switch.kid_family_link_kid_school_time"] = entity("switch.kid_family_link_kid_school_time", "on");
    card.hass = { ...hass };
    await vi.advanceTimersByTimeAsync(9000);
    document.removeEventListener("hass-notification", notify);
    expect(notify).not.toHaveBeenCalled();
  });
});

describe("editor", () => {
  it("is translated to German", () => {
    const editor = document.createElement("google-family-link-card-editor") as Editor;
    editor.hass = makeHass();
    editor.setConfig({ type: "custom:google-family-link-card", child: "kid" });
    document.body.appendChild(editor);
    const labels = [...editor.shadowRoot!.querySelectorAll(".toggle-lbl")].map(text);
    expect(labels).toContain("Schalter für Schulzeit anzeigen");
    expect(text(editor.shadowRoot!.querySelector(".sec-title"))).toBe("Kind");
  });

  it("keeps the name field (and focus) while typing", () => {
    const editor = document.createElement("google-family-link-card-editor") as Editor;
    editor.hass = makeHass();
    editor.setConfig({ type: "custom:google-family-link-card", child: "kid" });
    document.body.appendChild(editor);
    // Home Assistant feeds every emitted config straight back into setConfig.
    editor.addEventListener("config-changed", (ev) => editor.setConfig((ev as CustomEvent).detail.config));
    const input = editor.shadowRoot!.getElementById("name") as HTMLInputElement;
    for (const v of ["E", "El", "Elé"]) {
      input.value = v;
      input.dispatchEvent(new Event("input"));
    }
    expect(editor.shadowRoot!.getElementById("name")).toBe(input);
    expect(input.value).toBe("Elé");
  });

  it("still re-renders when the config changes from outside", () => {
    const editor = document.createElement("google-family-link-card-editor") as Editor;
    editor.hass = makeHass();
    editor.setConfig({ type: "custom:google-family-link-card", child: "kid" });
    document.body.appendChild(editor);
    editor.setConfig({ type: "custom:google-family-link-card", child: "kid", name: "Neu" });
    expect((editor.shadowRoot!.getElementById("name") as HTMLInputElement).value).toBe("Neu");
  });
});

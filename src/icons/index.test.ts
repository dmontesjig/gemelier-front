import { describe, expect, it } from "vitest";
import { icons, type IconName } from "./index";

describe("icons registry", () => {
  it("contains the expected icon keys", () => {
    expect(Object.keys(icons)).toContain("home");
    expect(Object.keys(icons)).toContain("dashboard");
    expect(Object.keys(icons)).toContain("alDia");
    expect(Object.keys(icons)).toContain("comercio");
    expect(Object.keys(icons)).toContain("movilidad");
    expect(Object.keys(icons)).toContain("ayuntamiento");
    expect(Object.keys(icons)).toContain("ldp");
    expect(Object.keys(icons)).toContain("turismo");
    expect(Object.keys(icons)).toContain("servicios");
    expect(Object.keys(icons)).toContain("directorio");
    expect(Object.keys(icons)).toContain("notificaciones");
    expect(Object.keys(icons)).toContain("simulacion");
  });

  it("returns a component for a valid icon name", () => {
    const name: IconName = "dashboard";
    expect(icons[name]).toBeTruthy();
  });
});

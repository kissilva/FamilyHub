import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useDeviceContext } from "@/hooks/useDeviceContext";
import { INITIAL_FAMILY_STATE } from "@/data/initialData";
import { buildPetsClinicalPromptContext } from "@/lib/petContext";

describe("Unitarias: Device Router (iPhone/Mac) y helpers clínicos", () => {
  beforeEach(() => {
    window.localStorage.removeItem?.("nucleo_familiar_device_mode_v1");
  });

  it("permite alternar entre iPhone y Mac y activa override manual", () => {
    const { result } = renderHook(() => useDeviceContext());
    const initialMode = result.current.device;
    expect(["iphone", "mac"]).toContain(initialMode);

    act(() => {
      result.current.toggleDeviceMode();
    });

    const toggled = initialMode === "iphone" ? "mac" : "iphone";
    expect(result.current.device).toBe(toggled);
    expect(result.current.isIphone).toBe(toggled === "iphone");
    expect(result.current.isMac).toBe(toggled === "mac");
    expect(result.current.isManualOverride).toBe(true);
  });

  it("construye contexto clínico real de Mara, Arya y Micaela sin omitir alertas ni pendientes", () => {
    const promptContext = buildPetsClinicalPromptContext(
      INITIAL_FAMILY_STATE.pets
    );
    expect(promptContext).toContain("Mara");
    expect(promptContext).toContain("Arya");
    expect(promptContext).toContain("Micaela");
    expect(promptContext).toContain("Pendientes por documentar");
    expect(promptContext).toContain("2012-09-01");
  });
});

import { useCallback, useEffect, useState } from "react";
import type { DeviceMode } from "@/types/family";

const DEVICE_OVERRIDE_KEY = "nucleo_familiar_device_mode_v1";

function detectDeviceMode(): DeviceMode {
  if (typeof window === "undefined") return "iphone";
  const isNarrow = window.innerWidth < 1024;
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isMobileUa = /iPhone|iPad|iPod|Android|Mobile/i.test(ua);
  return isNarrow || isMobileUa ? "iphone" : "mac";
}

function readStoredOverride(): DeviceMode | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(DEVICE_OVERRIDE_KEY);
    if (val === "iphone" || val === "mac") return val;
  } catch {
    // ignore storage errors
  }
  return null;
}

export function useDeviceContext() {
  const [override, setOverride] = useState<DeviceMode | null>(readStoredOverride);
  const [detected, setDetected] = useState<DeviceMode>(detectDeviceMode);

  useEffect(() => {
    const onResize = () => setDetected(detectDeviceMode());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const device: DeviceMode = override ?? detected;

  const setDeviceMode = useCallback((mode: DeviceMode) => {
    setOverride(mode);
    try {
      window.localStorage.setItem(DEVICE_OVERRIDE_KEY, mode);
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent("nf-device-mode-change", { detail: mode }));
  }, []);

  const toggleDeviceMode = useCallback(() => {
    setDeviceMode(device === "iphone" ? "mac" : "iphone");
  }, [device, setDeviceMode]);

  useEffect(() => {
    const onSync = (ev: Event) => {
      const detail = (ev as CustomEvent<DeviceMode>).detail;
      if (detail === "iphone" || detail === "mac") setOverride(detail);
    };
    window.addEventListener("nf-device-mode-change", onSync);
    return () => window.removeEventListener("nf-device-mode-change", onSync);
  }, []);

  return {
    device,
    isIphone: device === "iphone",
    isMac: device === "mac",
    isManualOverride: override !== null,
    setDeviceMode,
    toggleDeviceMode,
  };
}

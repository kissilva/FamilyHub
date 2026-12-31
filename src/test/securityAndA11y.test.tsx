import fs from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { FamilyProvider } from "@/context/FamilyContext";
import { AppShell } from "@/components/AppShell";
import { EmergencyDrawer } from "@/components/EmergencyDrawer";

describe("Seguridad y Accesibilidad (Teclado, ARIA, Targets >= 44px y Bundle limpio)", () => {
  it("EmergencyDrawer cumple ARIA (role=dialog, aria-modal=true) y cierra con la tecla Escape", () => {
    let isOpen = true;
    const handleClose = () => {
      isOpen = false;
    };

    render(
      <MemoryRouter>
        <FamilyProvider>
          <EmergencyDrawer open={isOpen} onClose={handleClose} />
        </FamilyProvider>
      </MemoryRouter>
    );

    const dialog = screen.getByRole("dialog", {
      name: /ficha de emergencias/i,
    });
    expect(dialog).toHaveAttribute("aria-modal", "true");

    const closeBtn = screen.getByRole("button", { name: /cerrar panel/i });
    expect(closeBtn.className).toMatch(/min-h-11/);
    expect(closeBtn.className).toMatch(/min-w-11/);

    fireEvent.keyDown(window, { key: "Escape" });
    expect(isOpen).toBe(false);
  });

  it("la navegación móvil de AppShell garantiza targets táctiles >= 44px (min-h-11+)", () => {
    render(
      <MemoryRouter>
        <FamilyProvider>
          <AppShell>
            <div>Contenido</div>
          </AppShell>
        </FamilyProvider>
      </MemoryRouter>
    );

    const mobileNav = screen.getByRole("navigation", {
      name: /navegación principal/i,
    });
    const navLinks = mobileNav.querySelectorAll("a");
    expect(navLinks.length).toBe(4);
    for (const link of navLinks) {
      expect(link.className).toMatch(/min-h-1[1246]/);
    }
  });

  it("verifica cero secretos expuestos en el bundle de producción dist/assets/*.js (si ya fue compilado)", () => {
    const distAssetsDir = path.resolve(process.cwd(), "dist", "assets");
    if (!fs.existsSync(distAssetsDir)) {
      return;
    }

    const jsFiles = fs
      .readdirSync(distAssetsDir)
      .filter((f) => f.endsWith(".js"));
    expect(jsFiles.length).toBeGreaterThan(0);

    const forbiddenSecrets = [
      /VITE_GEMINI_API_KEY/,
      /VITE_FENIX_NUTRITION_TOKEN/,
      /VITE_FINANCIAL_OS_TOKEN/,
      /SUPABASE_SERVICE_ROLE_KEY/,
      /x-goog-api-key/,
      /x-nutrition-token/,
      /x-family-token/,
      /AIzaSy[0-9A-Za-z_-]{20,}/, // patrón de API key real de Google
    ];

    for (const file of jsFiles) {
      const content = fs.readFileSync(path.join(distAssetsDir, file), "utf8");
      for (const pattern of forbiddenSecrets) {
        expect(
          pattern.test(content),
          `Secreto potencial (${pattern}) encontrado en bundle ${file}`
        ).toBe(false);
      }
    }
  });
});

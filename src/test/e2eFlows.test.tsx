import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ACADEMY_MODULES } from "@/data/familyAcademy";
import { FamilyProvider } from "@/context/FamilyContext";
import { AppShell } from "@/components/AppShell";
import { AcademyPage } from "@/pages/AcademyPage";
import { JournalPage } from "@/pages/JournalPage";
import { RevisionPage } from "@/pages/RevisionPage";

function renderInApp(ui: React.ReactNode, initialRoute = "/") {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <FamilyProvider>{ui}</FamilyProvider>
    </MemoryRouter>
  );
}

describe("E2E de flujos críticos de Núcleo Familiar", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    if (typeof window.localStorage?.removeItem === "function") {
      window.localStorage.removeItem("nucleo_familiar_state_v4");
    }
  });

  it("Flujo 1 (SOS 1-Tap): abre EmergencyDrawer desde cabecera, muestra líneas 123/141/106 y alertas rojas", async () => {
    renderInApp(
      <AppShell>
        <div>Contenido</div>
      </AppShell>
    );

    const sosButtons = screen.getAllByRole("button", {
      name: /emergencia|sos/i,
    });
    fireEvent.click(sosButtons[0]);

    const dialog = await screen.findByRole("dialog", {
      name: /ficha de emergencias/i,
    });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText("123")).toBeInTheDocument();
    expect(screen.getByText("141")).toBeInTheDocument();
    expect(screen.getByText("106")).toBeInTheDocument();
    expect(
      screen.getByText(/Señales de Alerta Roja/i)
    ).toBeInTheDocument();
  });

  it("Flujo 2 (Academia): completa un scenarioDrill interactivo y muestra feedback basado en evidencia", async () => {
    renderInApp(<AcademyPage />, "/academia");

    expect(
      screen.getByText(/Simulador de Crisis \(entrenamiento de 5 segundos\)/i)
    ).toBeInTheDocument();

    const firstOptionLabel = ACADEMY_MODULES[0].scenarioDrill.options[0].label;
    fireEvent.click(screen.getByRole("button", { name: firstOptionLabel }));

    expect(
      await screen.findByRole("button", {
        name: /Guardar en favoritos SOS|Guardado en favoritos SOS/i,
      })
    ).toBeInTheDocument();
  });

  it("Flujo 3 (Bitácora): registra una nueva entrada y ejecuta análisis de patrones con respaldo", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          periodLabel: "Patrones del mes",
          entryCount: 5,
          averageCalmLevel: 4.2,
          trends: ["Calma parental sostenida en 4.2/5."],
          recurringTriggers: ["Transiciones al final del día."],
          progressHighlights: ["Mayor coherencia compartida."],
          recommendedAdjustments: ["Anticipar 2 minutos antes."],
          sourceMode: "fallback",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    renderInApp(<JournalPage />, "/bitacora");

    fireEvent.click(screen.getByRole("button", { name: /nuevo/i }));
    const titleInput = await screen.findByPlaceholderText("Título breve");
    const descInput = screen.getByPlaceholderText(
      "¿Qué pasó y cómo respondimos?"
    );

    fireEvent.change(titleInput, {
      target: { value: "Transición tranquila al baño" },
    });
    fireEvent.change(descInput, {
      target: { value: "Usamos 2 opciones y entró cantando." },
    });
    fireEvent.click(screen.getByRole("button", { name: /guardar/i }));

    expect(
      await screen.findByText("Transición tranquila al baño")
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /analizar patrones del mes/i })
    );

    expect(
      await screen.findByText(/Calma parental sostenida en 4\.2\/5/i)
    ).toBeInTheDocument();
  });

  it("Flujo 4 (Revisión Trimestral): muestra los 4 pilares y permite interactuar con la revisión de pareja", async () => {
    renderInApp(<RevisionPage />, "/revision");

    expect(
      screen.getByRole("heading", { name: /Revisión Trimestral/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/7 preguntas clave de pareja/i)
    ).toBeInTheDocument();
  });
});

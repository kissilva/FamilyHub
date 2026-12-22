import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { FamilyProvider } from "./context/FamilyContext";
import { AppShell } from "./components/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { RoutinesPage } from "./pages/RoutinesPage";
import { AdvisorPage } from "./pages/AdvisorPage";
import { PlanPage } from "./pages/PlanPage";
import { CuidadosPage } from "./pages/CuidadosPage";
import { PetsPage } from "./pages/PetsPage";
import { SaludPage } from "./pages/SaludPage";
import { MasPage } from "./pages/MasPage";
import { JournalPage } from "./pages/JournalPage";
import { ManualPage } from "./pages/ManualPage";
import { RevisionPage } from "./pages/RevisionPage";
import { HogarPage } from "./pages/HogarPage";
import { AcademyPage } from "./pages/AcademyPage";
import { NubePage } from "./pages/NubePage";

export function App() {
  return (
    <BrowserRouter>
      <FamilyProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/rutinas" element={<RoutinesPage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/crianza" element={<PlanPage />} />
            <Route path="/cuidados" element={<CuidadosPage />} />
            <Route path="/mascotas" element={<PetsPage />} />
            <Route path="/salud" element={<SaludPage />} />
            <Route path="/mas" element={<MasPage />} />
            <Route path="/asesor" element={<AdvisorPage />} />
            <Route path="/bitacora" element={<JournalPage />} />
            <Route path="/manual" element={<ManualPage />} />
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="/hogar" element={<HogarPage />} />
            <Route path="/academia" element={<AcademyPage />} />
            <Route path="/nube" element={<NubePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </FamilyProvider>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { FamilyProvider } from "./context/FamilyContext";
import { AppShell } from "./components/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { RoutinesPage } from "./pages/RoutinesPage";
import { AdvisorPage } from "./pages/AdvisorPage";
import { PlanPage } from "./pages/PlanPage";
import { PetsPage } from "./pages/PetsPage";
import { JournalPage } from "./pages/JournalPage";
import { ManualPage } from "./pages/ManualPage";
import { SaludPage } from "./pages/SaludPage";
import { RevisionPage } from "./pages/RevisionPage";
import { NubePage } from "./pages/NubePage";
import { HogarPage } from "./pages/HogarPage";

export function App() {
  return (
    <BrowserRouter>
      <FamilyProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/rutinas" element={<RoutinesPage />} />
            <Route path="/asesor" element={<AdvisorPage />} />
            <Route path="/plan" element={<PlanPage />} />
            <Route path="/mascotas" element={<PetsPage />} />
            <Route path="/bitacora" element={<JournalPage />} />
            <Route path="/manual" element={<ManualPage />} />
            <Route path="/salud" element={<SaludPage />} />
            <Route path="/revision" element={<RevisionPage />} />
            <Route path="/hogar" element={<HogarPage />} />
            <Route path="/nube" element={<NubePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </FamilyProvider>
    </BrowserRouter>
  );
}

export default App;

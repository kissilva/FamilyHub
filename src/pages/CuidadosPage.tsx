import { useSearchParams } from "react-router-dom";
import { HeartPulse, PawPrint, Stethoscope } from "lucide-react";
import { PetsPage } from "./PetsPage";
import { SaludPage } from "./SaludPage";

export function CuidadosPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get("view") === "salud" ? "salud" : "mascotas";

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-xl font-bold text-[#292524] flex items-center gap-2">
          <HeartPulse className="w-5 h-5 text-[#0369A1]" />
          Cuidados y Salud
        </h1>
        <p className="text-sm text-[#57534E] mt-0.5">
          Bienestar animal de Mara, Arya y Micaela + salud pediátrica PAI y crecimiento OMS.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-1.5 bg-[#F3EFE6] p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => setSearchParams({ view: "mascotas" })}
          className={`min-h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition ${
            view === "mascotas"
              ? "bg-white text-[#0369A1] shadow-2xs"
              : "text-[#57534E]"
          }`}
        >
          <PawPrint className="w-4 h-4" />
          Mascotas (3)
        </button>
        <button
          type="button"
          onClick={() => setSearchParams({ view: "salud" })}
          className={`min-h-11 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition ${
            view === "salud"
              ? "bg-white text-[#3F6258] shadow-2xs"
              : "text-[#57534E]"
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          Salud Pediátrica
        </button>
      </div>

      {view === "mascotas" ? <PetsPage embedded /> : <SaludPage embedded />}
    </div>
  );
}

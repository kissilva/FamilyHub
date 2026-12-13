import { Pet } from "@/types/family";
import { calculatePetExactAge } from "./age";

export function buildPetsClinicalPromptContext(pets: Pet[]): string {
  return pets
    .map((pet) => {
      const age = calculatePetExactAge(pet.birthDate);
      const alertsText = pet.activeAlerts
        .map(
          (a) =>
            `  * [${a.priority.toUpperCase()} - ${a.category}${a.dateLabel ? ` (${a.dateLabel})` : ""}] ${a.title}: ${a.summary}`
        )
        .join("\n");

      const recentTimeline = pet.clinicalTimeline
        .slice(0, 4)
        .map(
          (t) =>
            `  * ${t.date} (${t.title}): ${t.summary}${
              t.keyMetrics?.length ? ` [${t.keyMetrics.join("; ")}]` : ""
            }`
        )
        .join("\n");

      const openPending = pet.pendingChecks.filter((c) => !c.completed);
      const documentedPending = pet.pendingChecks.filter(
        (c) => c.completed || c.answerNote.trim().length > 0
      );

      const pendingLines: string[] = [];
      if (openPending.length > 0) {
        pendingLines.push(
          `  * Pendientes por documentar (${openPending.length}): ${openPending
            .map((p) => p.prompt)
            .join(" | ")}`
        );
      }
      if (documentedPending.length > 0) {
        pendingLines.push(
          `  * Notas documentadas: ${documentedPending
            .map((p) => `${p.prompt} => ${p.answerNote || "Completado"}`)
            .join(" | ")}`
        );
      }

      return [
        `- ${pet.name} (${pet.species === "dog" ? "Canina" : "Felina"}, ${pet.sex}, nac. ${pet.birthDate} [${age.formatted}], peso: ${pet.weightDisplay}, esterilización: ${pet.sterilized}):`,
        `  Alertas activas:\n${alertsText}`,
        `  Antecedentes recientes:\n${recentTimeline}`,
        pendingLines.length > 0 ? `  Estado de pendientes clínicos:\n${pendingLines.join("\n")}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");
}

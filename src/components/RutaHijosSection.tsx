import { useState } from "react";
import {
  Baby,
  BookOpen,
  Music,
  Headphones,
  Tv,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  BABY_BOOKS_LIST,
  BABY_DEVELOPMENT_GUIDES,
  EMOTIONAL_REGULATION_CHANNELS,
  KIDS_PODCASTS_BILINGUAL,
  KIDS_SONGS_LIST,
  NETFLIX_LANGUAGE_SHOWS,
  PHYSIOLOGICAL_TOILET_POSTURE,
  SCREEN_ALERT_LIST,
  SCREEN_WHITELIST,
  SLP_PODCAST_TIPS,
} from "@/data/curatedResources";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type SubSection = "desarrollo" | "libros_canciones" | "medios";

export function RutaHijosSection() {
  const [section, setSection] = useState<SubSection>("desarrollo");

  return (
    <div className="space-y-4">
      <Card className="bg-gradient-to-r from-[#EAF2EF] to-[#FDF3E7] border-[#DCD6CB]">
        <CardContent className="space-y-1.5">
          <Badge>Exclusivo Núcleo Familiar · 100% offline</Badge>
          <h2 className="text-base font-bold text-[#1F2A24]">
            Ruta Hijos (Mariana + Segundo Bebé)
          </h2>
          <p className="text-xs text-[#536058]">
            Estimulación 0–12m, postura de baño, kit Dollarcity, 6 libros, 4 canciones, 5 podcasts bilingües y lista blanca/alerta de pantallas.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-3 gap-1.5 bg-[#EFECE6] p-1 rounded-2xl">
        {(
          [
            { id: "desarrollo", label: "0–24m y Juegos", icon: Baby },
            { id: "libros_canciones", label: "Libros y Canciones", icon: Music },
            { id: "medios", label: "Podcasts y Pantallas", icon: Tv },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setSection(id)}
            className={`min-h-11 flex items-center justify-center gap-1.5 px-2 rounded-xl text-xs font-semibold transition ${
              section === id
                ? "bg-white text-[#1F2A24] shadow-2xs"
                : "text-[#536058]"
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </div>

      {section === "desarrollo" && (
        <div className="space-y-3">
          {/* Postura fisiológica en el baño */}
          <Card className="border-[#CBE0D8] bg-[#F6FAF8]">
            <CardContent className="space-y-2">
              <Badge>{PHYSIOLOGICAL_TOILET_POSTURE.ageOrScope}</Badge>
              <h3 className="text-sm font-bold text-[#1F2A24]">
                {PHYSIOLOGICAL_TOILET_POSTURE.title}
              </h3>
              <p className="text-xs text-[#536058]">
                {PHYSIOLOGICAL_TOILET_POSTURE.summary}
              </p>
              <ul className="space-y-1.5 text-xs text-[#2F5347]">
                {PHYSIOLOGICAL_TOILET_POSTURE.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#3E6B5C]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="text-[10px] text-[#536058]">
                Fuente: {PHYSIOLOGICAL_TOILET_POSTURE.source}
              </p>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {BABY_DEVELOPMENT_GUIDES.map((guide) => (
              <Card key={guide.id}>
                <CardContent className="space-y-2">
                  <Badge variant="amber">{guide.ageOrScope}</Badge>
                  <h3 className="text-sm font-bold text-[#1F2A24]">
                    {guide.title}
                  </h3>
                  <p className="text-xs text-[#536058]">{guide.summary}</p>
                  <ul className="space-y-1.5 text-xs text-[#36423B]">
                    {guide.bullets.map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                  <p className="text-[10px] text-[#536058]">
                    Fuente: {guide.source}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {section === "libros_canciones" && (
        <div className="space-y-4">
          <Card>
            <CardContent className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> 6 libros recomendados para bebés (0–24m)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BABY_BOOKS_LIST.map((book) => (
                  <div
                    key={book.id}
                    className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#1F2A24]">
                        {book.title}
                      </p>
                      <Badge variant="neutral">{book.ageRange}</Badge>
                    </div>
                    <p className="text-xs text-[#536058]">{book.focus}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C0503A] flex items-center gap-1.5">
                <Music className="w-4 h-4" /> 4 canciones infantiles accionables
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {KIDS_SONGS_LIST.map((song) => (
                  <div
                    key={song.id}
                    className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] p-3.5 space-y-1.5"
                  >
                    <p className="text-sm font-bold text-[#1F2A24]">
                      {song.title}
                    </p>
                    <p className="text-xs text-[#536058]">{song.purpose}</p>
                    <p className="text-xs text-[#2F5347] bg-[#EAF2EF] p-2.5 rounded-xl">
                      {song.cueOrLyrics}
                    </p>
                    <p className="text-[10px] text-[#536058]">
                      Ref: {song.source}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {section === "medios" && (
        <div className="space-y-4">
          {/* 5 Podcasts bilingües + 5 tips fonoaudiología */}
          <Card>
            <CardContent className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <Headphones className="w-4 h-4" /> 5 podcasts bilingües / español (reemplazo de pantallas)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {KIDS_PODCASTS_BILINGUAL.map((pod) => (
                  <div
                    key={pod.id}
                    className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] p-3"
                  >
                    <p className="text-sm font-bold">{pod.name}</p>
                    <p className="text-xs text-[#536058] mt-0.5">{pod.note}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-[#EAF2EF]/70 p-3 space-y-1">
                <p className="text-[11px] font-bold uppercase text-[#2F5347]">
                  5 tips de fonoaudiología para podcasts
                </p>
                <ul className="space-y-1 text-xs text-[#2F5347]">
                  {SLP_PODCAST_TIPS.map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* 4 Canales de regulación emocional */}
          <Card>
            <CardContent className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#3E6B5C] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> 4 canales de regulación emocional infantil
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {EMOTIONAL_REGULATION_CHANNELS.map((ch) => (
                  <div
                    key={ch.id}
                    className="rounded-xl bg-[#FAF8F5] border border-[#EFECE6] p-3"
                  >
                    <p className="text-sm font-bold">{ch.name}</p>
                    <p className="text-xs text-[#536058] mt-0.5">{ch.note}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Lista Blanca vs Lista de Alerta */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Card className="border-[#CBE0D8] bg-[#F6FAF8]">
              <CardContent className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#2F5347] flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Lista blanca (bajo estímulo)
                </h3>
                {SCREEN_WHITELIST.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white border border-[#CBE0D8] p-2.5"
                  >
                    <p className="text-xs font-bold text-[#1F2A24]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#536058]">{item.note}</p>
                  </div>
                ))}
                <p className="text-[11px] text-[#2F5347] pt-1">
                  <strong>Netflix (estimulación lenguaje 2+):</strong>{" "}
                  {NETFLIX_LANGUAGE_SHOWS.join(", ")}.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#F0C2B5] bg-[#FFF6F4]">
              <CardContent className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#8E2A17] flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Lista de alerta (sobreestimulan)
                </h3>
                {SCREEN_ALERT_LIST.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-white border border-[#F0C2B5] p-2.5"
                  >
                    <p className="text-xs font-bold text-[#7D2414]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#6E2B1F]">{item.note}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

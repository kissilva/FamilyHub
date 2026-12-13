"use client";

import React, { useState } from "react";
import {
  Cloud,
  HardDrive,
  CheckCircle2,
  Copy,
  Check,
  RefreshCw,
  LogOut,
  Users,
  KeyRound,
} from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  createCloudFamily,
  joinCloudFamily,
  signInWithEmail,
  signOutSupabase,
  signUpWithEmail,
} from "@/lib/supabaseSync";

export default function NubeSupabasePage() {
  const {
    state,
    cloudSession,
    cloudSyncStatus,
    refreshCloudSession,
    forcePushToCloud,
  } = useFamily();

  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState<"Andrés" | "Viviana">(
    state.activeParent === "Viviana" ? "Viviana" : "Andrés"
  );
  const [joinCode, setJoinCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setMessage(null);
    try {
      if (authMode === "login") {
        await signInWithEmail(email.trim(), password);
        await refreshCloudSession();
        setMessage("Sesión iniciada correctamente.");
      } else {
        await signUpWithEmail(email.trim(), password);
        await refreshCloudSession();
        setMessage(
          "Cuenta creada. Si tu proyecto Supabase requiere confirmación de correo, revísalo y luego inicia sesión."
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo autenticar.");
    } finally {
      setBusy(false);
    }
  };

  const handleCreateFamily = async () => {
    setBusy(true);
    setError(null);
    try {
      await createCloudFamily("Núcleo Familiar (Andrés y Viviana)", displayName, state);
      await refreshCloudSession();
      setMessage("Familia creada en la nube y datos locales subidos.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Error creando la familia. ¿Ejecutaste supabase/schema.sql?"
      );
    } finally {
      setBusy(false);
    }
  };

  const handleJoinFamily = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    setBusy(true);
    setError(null);
    try {
      await joinCloudFamily(joinCode.trim(), displayName);
      await refreshCloudSession();
      setMessage("¡Te uniste al Núcleo Familiar! Datos sincronizados.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Código de familia inválido.");
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOutSupabase();
    await refreshCloudSession();
  };

  const copyFamilyId = async () => {
    if (!cloudSession?.familyId) return;
    try {
      await navigator.clipboard.writeText(cloudSession.familyId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-[#1F2A24] flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#3E6B5C]" />
          Sincronización Supabase
        </h1>
        <p className="text-xs text-[#5A665F] mt-0.5">
          Conecta el celular de Andrés y el de Viviana en tiempo real.
        </p>
      </div>

      {/* Status Card */}
      <section className="bg-white rounded-3xl p-4 border border-[#E7E2DA] shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5A665F]">
            Estado actual
          </span>
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
              cloudSyncStatus === "synced"
                ? "bg-[#EAF2EF] text-[#2F5347]"
                : cloudSyncStatus === "local_only"
                ? "bg-[#FDF3E7] text-[#9A4E16]"
                : "bg-[#EEF2F7] text-[#3C5A78]"
            }`}
          >
            {cloudSyncStatus === "synced"
              ? "Sincronizado en tiempo real"
              : cloudSyncStatus === "syncing"
              ? "Sincronizando..."
              : cloudSyncStatus === "local_only"
              ? "Modo local (sin variables env)"
              : cloudSyncStatus === "needs_family"
              ? "Falta crear o unir familia"
              : "Listo para iniciar sesión"}
          </span>
        </div>

        {!isSupabaseConfigured ? (
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#EFECE6] p-3.5 space-y-2 text-xs text-[#36423B]">
            <p className="font-semibold text-[#1F2A24] flex items-center gap-1.5">
              <HardDrive className="w-4 h-4 text-[#8C7A6B]" />
              Pasos para activar Supabase (2 minutos):
            </p>
            <ol className="list-decimal pl-4 space-y-1">
              <li>
                Crea un proyecto gratuito en <strong>supabase.com</strong>.
              </li>
              <li>
                Abre el <strong>SQL Editor</strong> y pega el contenido completo de{" "}
                <code className="font-mono bg-white px-1 rounded">supabase/schema.sql</code>.
              </li>
              <li>
                Copia <strong>Project URL</strong> y <strong>anon public key</strong> en tu archivo{" "}
                <code className="font-mono bg-white px-1 rounded">.env.local</code>:
              </li>
            </ol>
            <pre className="bg-[#1F2A24] text-[#EAF2EF] p-3 rounded-xl text-[11px] overflow-x-auto">
{`NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key`}
            </pre>
            <p className="text-[11px] text-[#5A665F]">
              Luego reinicia <code className="font-mono">npm run dev</code> y regresa a esta pantalla para iniciar sesión con Andrés y Viviana.
            </p>
          </div>
        ) : !cloudSession ? (
          <form onSubmit={handleAuth} className="space-y-3 pt-2">
            <div className="grid grid-cols-2 gap-1.5 bg-[#EFECE6] p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthMode("login")}
                className={`py-1.5 rounded-lg text-xs font-semibold ${
                  authMode === "login" ? "bg-white text-[#1F2A24]" : "text-[#5A665F]"
                }`}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => setAuthMode("signup")}
                className={`py-1.5 rounded-lg text-xs font-semibold ${
                  authMode === "signup" ? "bg-white text-[#1F2A24]" : "text-[#5A665F]"
                }`}
              >
                Crear cuenta
              </button>
            </div>

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Correo electrónico"
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2.5 text-xs"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña (mín. 6 caracteres)"
              className="w-full rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2.5 text-xs"
            />

            <button
              type="submit"
              disabled={busy}
              className="w-full flex items-center justify-center gap-1.5 bg-[#3E6B5C] text-white text-xs font-semibold py-3 rounded-xl disabled:opacity-50"
            >
              <KeyRound className="w-4 h-4" />
              {authMode === "login" ? "Entrar a Supabase" : "Registrarme"}
            </button>
          </form>
        ) : !cloudSession.familyId ? (
          <div className="space-y-4 pt-2">
            <p className="text-xs text-[#36423B]">
              Conectado como <strong>{cloudSession.email}</strong>. Ahora crea tu Núcleo Familiar (si eres el primero) o pega el código que te compartió tu pareja:
            </p>

            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#5A665F]">¿Quién eres?</span>
              {(["Andrés", "Viviana"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setDisplayName(p)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                    displayName === p
                      ? "bg-[#3E6B5C] text-white border-[#3E6B5C]"
                      : "bg-white text-[#5A665F] border-[#E7E2DA]"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={busy}
              onClick={handleCreateFamily}
              className="w-full flex items-center justify-center gap-1.5 bg-[#3E6B5C] text-white text-xs font-semibold py-3 rounded-xl"
            >
              <Users className="w-4 h-4" /> Crear Núcleo Familiar y subir mis datos
            </button>

            <form onSubmit={handleJoinFamily} className="space-y-2 pt-2 border-t border-[#F1EDE6]">
              <label className="block text-[11px] font-semibold text-[#5A665F]">
                O únete con el código de familia (UUID) de tu pareja:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                  placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  className="flex-1 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 py-2 text-xs font-mono"
                />
                <button
                  type="submit"
                  disabled={busy || !joinCode.trim()}
                  className="bg-[#1F2A24] text-white text-xs font-semibold px-4 py-2 rounded-xl"
                >
                  Unirme
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="space-y-3 pt-2">
            <div className="rounded-2xl bg-[#F6FAF8] border border-[#CBE0D8] p-3.5 space-y-1.5">
              <p className="text-xs font-bold text-[#2F5347] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Conectado como {cloudSession.displayName || state.activeParent} ({cloudSession.email})
              </p>
              <p className="text-[11px] text-[#5A665F]">
                Comparte este código con tu pareja para que se una al mismo Núcleo Familiar:
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-[11px] font-mono bg-white px-2.5 py-1.5 rounded-lg border border-[#CBE0D8] truncate">
                  {cloudSession.familyId}
                </code>
                <button
                  type="button"
                  onClick={copyFamilyId}
                  className="text-xs font-semibold bg-white text-[#2F5347] border border-[#CBE0D8] px-2.5 py-1.5 rounded-lg flex items-center gap-1"
                >
                  {copiedId ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId ? "Copiado" : "Copiar"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => forcePushToCloud()}
                className="flex items-center justify-center gap-1.5 bg-[#EAF2EF] text-[#2F5347] text-xs font-semibold py-2.5 rounded-xl"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Sincronizar ahora
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex items-center justify-center gap-1.5 bg-[#FAF8F5] text-[#5A665F] border border-[#E7E2DA] text-xs font-semibold py-2.5 rounded-xl"
              >
                <LogOut className="w-3.5 h-3.5" /> Cerrar sesión
              </button>
            </div>
          </div>
        )}

        {message && <p className="text-xs text-[#2F5347] font-medium pt-1">{message}</p>}
        {error && <p className="text-xs text-[#C0503A] font-medium pt-1">{error}</p>}
      </section>
    </div>
  );
}

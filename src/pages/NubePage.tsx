import React, { useState } from "react";
import { Cloud, CheckCircle2, Copy, Check, LogOut, KeyRound, Users } from "lucide-react";
import { useFamily } from "@/context/FamilyContext";
import { isSupabaseConfigured } from "@/lib/supabase";
import {
  createCloudFamily,
  joinCloudFamily,
  signInWithEmail,
  signOutSupabase,
  signUpWithEmail,
} from "@/lib/supabaseSync";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function NubePage() {
  const { state, cloudSession, cloudSyncStatus, refreshCloudSession } =
    useFamily();
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    setMsg(null);
    try {
      if (authMode === "login") {
        await signInWithEmail(email.trim(), password);
      } else {
        await signUpWithEmail(email.trim(), password);
      }
      await refreshCloudSession();
      setMsg("Autenticación completada.");
    } catch (error) {
      setErr(error instanceof Error ? error.message : "Error autenticando.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Cloud className="w-5 h-5 text-[#3E6B5C]" />
          Sincronización Supabase
        </h1>
        <p className="text-xs text-[#536058] mt-0.5">
          Esquema dedicado <code className="font-mono">nucleo_familiar</code> en{" "}
          <code className="font-mono">hgzsqufpxoreazwwppjq</code> (solo usuarios autenticados + RLS).
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-[#536058]">
              Estado
            </span>
            <Badge>{cloudSyncStatus}</Badge>
          </div>

          {!isSupabaseConfigured ? (
            <p className="text-xs text-[#536058]">
              Configura <code className="font-mono">VITE_SUPABASE_URL</code> y{" "}
              <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> en{" "}
              <code className="font-mono">.env.local</code>.
            </p>
          ) : !cloudSession ? (
            <form onSubmit={handleAuth} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant={authMode === "login" ? "default" : "outline"}
                  onClick={() => setAuthMode("login")}
                >
                  Iniciar sesión
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={authMode === "signup" ? "default" : "outline"}
                  onClick={() => setAuthMode("signup")}
                >
                  Crear cuenta
                </Button>
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo electrónico"
                className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5"
              />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                className="w-full min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3.5"
              />
              <Button type="submit" className="w-full" disabled={busy}>
                <KeyRound className="w-4 h-4" />
                {authMode === "login" ? "Entrar" : "Registrarme"}
              </Button>
            </form>
          ) : !cloudSession.familyId ? (
            <div className="space-y-3">
              <p className="text-xs">
                Conectado como <strong>{cloudSession.email}</strong>.
              </p>
              <Button
                type="button"
                className="w-full"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  try {
                    await createCloudFamily(
                      "Núcleo Familiar (Andrés y Viviana)",
                      state.activeParent,
                      state
                    );
                    await refreshCloudSession();
                    setMsg("Hogar creado y sincronizado.");
                  } catch (e) {
                    setErr(e instanceof Error ? e.message : "Error");
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <Users className="w-4 h-4" /> Crear hogar y subir datos
              </Button>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                  placeholder="UUID del hogar de tu pareja"
                  className="flex-1 min-h-11 rounded-xl border border-[#DDD6CA] bg-[#FAF8F5] px-3 font-mono"
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={busy || !joinCode.trim()}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await joinCloudFamily(joinCode, state.activeParent);
                      await refreshCloudSession();
                    } catch (e) {
                      setErr(e instanceof Error ? e.message : "Error");
                    } finally {
                      setBusy(false);
                    }
                  }}
                >
                  Unirme
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-bold text-[#2F5347] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Sincronizado en vivo ({cloudSession.email})
              </p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs font-mono bg-[#FAF8F5] px-3 py-2.5 rounded-xl border border-[#E7E2DA] truncate">
                  {cloudSession.familyId}
                </code>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    await navigator.clipboard.writeText(
                      cloudSession.familyId || ""
                    );
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1800);
                  }}
                >
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={async () => {
                  await signOutSupabase();
                  await refreshCloudSession();
                }}
              >
                <LogOut className="w-4 h-4" /> Cerrar sesión
              </Button>
            </div>
          )}

          {msg && <p className="text-xs text-[#2F5347]">{msg}</p>}
          {err && <p className="text-xs text-[#C0503A]">{err}</p>}
        </CardContent>
      </Card>
    </div>
  );
}

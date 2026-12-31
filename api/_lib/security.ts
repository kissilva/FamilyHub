export interface ApiRequest {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  setHeader?: (name: string, value: string) => void;
}

export function applySecurityHeaders(res: ApiResponse): void {
  res.setHeader?.("Cache-Control", "no-store");
  res.setHeader?.("X-Content-Type-Options", "nosniff");
}

export function readHeader(
  headers: ApiRequest["headers"],
  name: string
): string | undefined {
  if (!headers) return undefined;
  const target = name.toLowerCase();
  for (const [key, value] of Object.entries(headers)) {
    if (key.toLowerCase() === target) {
      return Array.isArray(value) ? value[0] : value;
    }
  }
  return undefined;
}

export function getClientIp(req: ApiRequest): string {
  const forwarded = readHeader(req.headers, "x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return readHeader(req.headers, "x-real-ip")?.trim() || "unknown";
}

export type AuthVerificationResult =
  | { ok: true; userId: string }
  | { ok: false; status: 401 | 503; error: string };

export async function verifySupabaseAuth(
  req: ApiRequest
): Promise<AuthVerificationResult> {
  const authHeader = readHeader(req.headers, "authorization")?.trim();
  if (!authHeader || !authHeader.toLowerCase().startsWith("bearer ")) {
    return {
      ok: false,
      status: 401,
      error: "Sesión requerida. Inicia sesión en Nube para usar este servicio.",
    };
  }

  const accessToken = authHeader.slice(7).trim();
  if (accessToken.length < 20 || accessToken.length > 4096) {
    return {
      ok: false,
      status: 401,
      error: "Token de sesión inválido.",
    };
  }

  const supabaseUrl = (
    process.env.SUPABASE_URL ?? process.env.VITE_SUPABASE_URL
  )?.trim();
  const supabaseAnonKey = (
    process.env.SUPABASE_ANON_KEY ?? process.env.VITE_SUPABASE_ANON_KEY
  )?.trim();

  if (!supabaseUrl || !supabaseAnonKey) {
    return {
      ok: false,
      status: 503,
      error: "Servicio de autenticación no configurado en el servidor.",
    };
  }

  let userEndpoint: URL;
  try {
    userEndpoint = new URL(`${supabaseUrl.replace(/\/+$/, "")}/auth/v1/user`);
  } catch {
    return {
      ok: false,
      status: 503,
      error: "Configuración de autenticación inválida.",
    };
  }

  try {
    const upstream = await fetch(userEndpoint, {
      method: "GET",
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(5_000),
    });

    if (!upstream.ok) {
      return {
        ok: false,
        status: 401,
        error: "Sesión inválida o expirada. Vuelve a iniciar sesión.",
      };
    }

    const userData = (await upstream.json()) as { id?: unknown };
    if (typeof userData?.id !== "string" || !userData.id.trim()) {
      return {
        ok: false,
        status: 401,
        error: "No se pudo verificar la identidad de la sesión.",
      };
    }

    return { ok: true, userId: userData.id };
  } catch {
    return {
      ok: false,
      status: 503,
      error: "No se pudo verificar la sesión en este momento.",
    };
  }
}

export type PayloadSizeResult =
  | { ok: true; parsedBody: unknown }
  | { ok: false; status: 400 | 413; error: string };

export function parseAndLimitJsonBody(
  req: ApiRequest,
  maxBytes: number
): PayloadSizeResult {
  const contentLengthHeader = readHeader(req.headers, "content-length");
  if (contentLengthHeader) {
    const declared = Number(contentLengthHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "La solicitud excede el tamaño máximo permitido.",
      };
    }
  }

  if (typeof req.body === "string") {
    if (Buffer.byteLength(req.body, "utf8") > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "La solicitud excede el tamaño máximo permitido.",
      };
    }
    try {
      return { ok: true, parsedBody: JSON.parse(req.body) as unknown };
    } catch {
      return { ok: false, status: 400, error: "JSON de solicitud inválido." };
    }
  }

  if (req.body && typeof req.body === "object") {
    const serialized = JSON.stringify(req.body);
    if (Buffer.byteLength(serialized, "utf8") > maxBytes) {
      return {
        ok: false,
        status: 413,
        error: "La solicitud excede el tamaño máximo permitido.",
      };
    }
    return { ok: true, parsedBody: req.body };
  }

  return { ok: false, status: 400, error: "Cuerpo de solicitud requerido." };
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateBucket>();

export function resetRateLimitStore(): void {
  rateLimitStore.clear();
}

export function checkRateLimit(
  key: string,
  options: { limit: number; windowMs: number }
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [bucketKey, bucket] of rateLimitStore.entries()) {
      if (bucket.resetAt <= now) rateLimitStore.delete(bucketKey);
    }
  }

  const existing = rateLimitStore.get(key);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + options.windowMs });
    return { allowed: true };
  }

  if (existing.count >= options.limit) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.resetAt - now) / 1000)
    );
    return { allowed: false, retryAfterSeconds };
  }

  existing.count += 1;
  return { allowed: true };
}

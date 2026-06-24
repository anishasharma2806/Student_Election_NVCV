// Client-side auth utilities.
// NO credentials of any kind live here — not the admin ID, password,
// or recovery email. Everything is verified server-side via /api/*
// serverless functions that read secrets from environment variables.

const SESSION_KEY = "cvv_admin_session";
const SESSION_TIMEOUT_MS = 10 * 60 * 1000; // 10 min (mirrors server)

type SessionData = { token: string; t: number };

function getSession(): SessionData | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as SessionData;
    if (Date.now() - data.t > SESSION_TIMEOUT_MS) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function setSession(token: string) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token, t: Date.now() }));
}

/** Quick local check — is there a (non-expired) token? Server verifies for real. */
export function isAdminAuthed(): boolean {
  return getSession() !== null;
}

export function getToken(): string | null {
  const s = getSession();
  return s ? s.token : null;
}

export type LoginResult = { ok: boolean; message?: string; locked?: boolean; remaining?: number };

/** Login via server-side API. Credentials are verified on the server. */
export async function login(id: string, password: string): Promise<LoginResult> {
  try {
    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, password }),
    });
    const data = await res.json();
    if (res.ok && data.token) {
      setSession(data.token);
      return { ok: true };
    }
    return {
      ok: false,
      message: data.error || "Access denied.",
      locked: data.locked || false,
      remaining: data.remaining,
    };
  } catch {
    return { ok: false, message: "Unable to connect to the server. Please check your connection." };
  }
}

/** Verify the session token with the server. Returns refreshed token if valid. */
export async function verifySession(): Promise<boolean> {
  const token = getToken();
  if (!token) return false;
  try {
    const res = await fetch("/api/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const data = await res.json();
    if (data.valid && data.token) {
      setSession(data.token);
      return true;
    }
    sessionStorage.removeItem(SESSION_KEY);
    return false;
  } catch {
    // If server is unreachable, keep the local session (don't lock out)
    return true;
  }
}

/** Update local session timestamp on activity. */
export function touchSession() {
  const s = getSession();
  if (s) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ token: s.token, t: Date.now() }));
  }
}

export function logout() {
  sessionStorage.removeItem(SESSION_KEY);
}

// ---- Password reset (via server API) ----
// The recovery email is NEVER revealed to the frontend. The user types
// their email, the server checks it against the secret env var, and
// responds only with verified: true/false.

export async function verifyEmail(email: string): Promise<{ verified: boolean; resetToken?: string }> {
  try {
    const res = await fetch("/api/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    return { verified: data.verified === true, resetToken: data.resetToken };
  } catch {
    return { verified: false };
  }
}

export async function resetCredentials(
  resetToken: string,
  newId: string,
  newPassword: string,
): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch("/api/reset", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resetToken, newId, newPassword }),
    });
    const data = await res.json();
    return { ok: data.ok === true, message: data.message || data.error || "Reset failed." };
  } catch {
    return { ok: false, message: "Unable to connect to the server." };
  }
}

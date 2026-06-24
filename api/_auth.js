// Shared auth utilities for serverless functions.
// This file starts with _ so Vercel does NOT deploy it as a function —
// it's only imported by other api/ files.

import { createHmac, timingSafeEqual } from "node:crypto";

const SESSION_MS = 10 * 60 * 1000; // 10 min
const RESET_MS = 5 * 60 * 1000; // 5 min reset window
const MAX_ATTEMPTS = 5;
const LOCK_MS = 30_000; // 30s lockout

// ---- Token signing / verification (HMAC, no external deps) ----

function b64url(obj) {
  return Buffer.from(JSON.stringify(obj)).toString("base64url");
}

function sign(payload, secret) {
  const data = b64url(payload);
  const sig = createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = createHmac("sha256", secret).update(data).digest("base64url");
  try {
    if (sig.length !== expected.length) return null;
    if (!timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  } catch {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString());
  } catch {
    return null;
  }
}

// ---- Constant-time string comparison (prevents timing attacks) ----

function safeCompare(a, b) {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

// ---- Vercel KV helpers (optional — for credential reset persistence) ----

function kvAvailable() {
  return !!process.env.KV_REST_API_URL && !!process.env.KV_REST_API_TOKEN;
}

async function kvGet(key) {
  if (!kvAvailable()) return null;
  try {
    const res = await fetch(`${process.env.KV_REST_API_URL}/get/${key}`, {
      headers: { Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}` },
    });
    const data = await res.json();
    if (data && data.result) return JSON.parse(data.result);
    return null;
  } catch {
    return null;
  }
}

async function kvSet(key, value) {
  if (!kvAvailable()) return false;
  try {
    await fetch(`${process.env.KV_REST_API_URL}/set/${key}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.KV_REST_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(value),
    });
    return true;
  } catch {
    return false;
  }
}

// ---- Credential management ----
// These fallback defaults run ONLY on the server (Vercel's serverless
// functions). They are NEVER bundled into the frontend JavaScript, so
// website visitors cannot see them. If environment variables are set in
// the Vercel dashboard, those take priority over these defaults.

const FALLBACK_CREDS = {
  id: "chinmaya_admin",
  password: "Council@2024",
  email: "aneesha2806@gmail.com",
};

const FALLBACK_SECRET = "cVv-Election-2024-SecretKey-aB3xQ7mN9pR2sT5vW8yZ0";

async function getCreds() {
  // Check KV override first (if someone reset credentials via the app)
  const override = await kvGet("admin_creds_override");
  if (override && override.id && override.password) return override;
  // Fall back to environment variables, then to hardcoded server defaults
  return {
    id: process.env.ADMIN_ID || FALLBACK_CREDS.id,
    password: process.env.ADMIN_PASSWORD || FALLBACK_CREDS.password,
    email: process.env.ADMIN_EMAIL || FALLBACK_CREDS.email,
  };
}

async function saveCreds(creds) {
  return kvSet("admin_creds_override", creds);
}

// ---- Login attempt tracking (requires KV; falls back to no tracking) ----

async function getAttempts() {
  const data = await kvGet("login_attempts");
  if (!data) return { count: 0, lockedUntil: 0 };
  return data;
}

async function saveAttempts(attempts) {
  await kvSet("login_attempts", attempts);
}

async function clearAttempts() {
  await kvSet("login_attempts", { count: 0, lockedUntil: 0 });
}

// ---- Helpers ----

function getSecret() {
  return process.env.AUTH_SECRET || FALLBACK_SECRET;
}

function createSessionToken(id) {
  return sign({ id, exp: Date.now() + SESSION_MS }, getSecret());
}

function createResetToken(email) {
  return sign({ email, reset: true, exp: Date.now() + RESET_MS }, getSecret());
}

export {
  sign,
  verifyToken,
  safeCompare,
  getCreds,
  saveCreds,
  getAttempts,
  saveAttempts,
  clearAttempts,
  createSessionToken,
  createResetToken,
  getSecret,
  SESSION_MS,
  MAX_ATTEMPTS,
  LOCK_MS,
  kvAvailable,
};

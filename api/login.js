import {
  getCreds,
  safeCompare,
  createSessionToken,
  getAttempts,
  saveAttempts,
  clearAttempts,
  MAX_ATTEMPTS,
  LOCK_MS,
} from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Parse body
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const { id, password } = body;

  // Input validation
  if (!id || !password || typeof id !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Missing credentials." });
  }
  if (id.length > 64 || password.length > 128) {
    return res.status(400).json({ error: "Invalid input." });
  }

  // Check brute-force lockout
  const attempts = await getAttempts();
  if (attempts.lockedUntil && Date.now() < attempts.lockedUntil) {
    const secs = Math.ceil((attempts.lockedUntil - Date.now()) / 1000);
    return res.status(429).json({
      error: `Too many failed attempts. Locked for ${secs}s.`,
      locked: true,
      remaining: secs,
    });
  }

  // Verify credentials (constant-time comparison)
  const creds = await getCreds();
  const idMatch = safeCompare(id.trim(), creds.id);
  const pwMatch = safeCompare(password, creds.password);

  if (idMatch && pwMatch) {
    // Success — clear attempts, issue token
    await clearAttempts();
    const token = createSessionToken(creds.id);
    return res.status(200).json({ token });
  }

  // Failure — increment attempts
  const newCount = (attempts.count || 0) + 1;
  let lockedUntil = 0;
  if (newCount >= MAX_ATTEMPTS) {
    lockedUntil = Date.now() + LOCK_MS;
    await saveAttempts({ count: 0, lockedUntil });
    return res.status(429).json({
      error: "Maximum attempts exceeded. Login locked for 30 seconds.",
      locked: true,
      remaining: 30,
    });
  }
  await saveAttempts({ count: newCount, lockedUntil });
  const left = MAX_ATTEMPTS - newCount;
  return res.status(401).json({
    error: `Invalid credentials. ${left} attempt${left === 1 ? "" : "s"} remaining.`,
  });
}

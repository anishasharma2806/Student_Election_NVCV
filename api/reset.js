import {
  getCreds,
  saveCreds,
  safeCompare,
  createResetToken,
  verifyToken,
  getSecret,
  kvAvailable,
} from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // ---- Step 1: Verify email ----
  if (body.email && !body.resetToken) {
    const creds = await getCreds();
    if (safeCompare(body.email.trim().toLowerCase(), (creds.email || "").toLowerCase())) {
      const resetToken = createResetToken(creds.email);
      return res.status(200).json({ verified: true, resetToken });
    }
    return res.status(200).json({ verified: false });
  }

  // ---- Step 2: Reset credentials ----
  if (body.resetToken && body.newId && body.newPassword) {
    // Verify the reset token
    const payload = verifyToken(body.resetToken, getSecret());
    if (!payload || !payload.reset || !payload.exp || payload.exp < Date.now()) {
      return res.status(401).json({ ok: false, message: "Reset session expired. Please start over." });
    }

    // Validate new credentials
    const newId = String(body.newId).trim();
    const newPassword = String(body.newPassword);
    if (newId.length < 4) {
      return res.status(400).json({ ok: false, message: "Admin ID must be at least 4 characters." });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ ok: false, message: "Password must be at least 6 characters." });
    }

    // Get current email (preserve it)
    const current = await getCreds();

    // Try to save to KV
    const saved = await saveCreds({ id: newId, password: newPassword, email: current.email });
    if (!saved) {
      return res.status(200).json({
        ok: false,
        message: kvAvailable()
          ? "Unable to save new credentials. Please try again."
          : "Credential reset is not available on this server. Please update environment variables in the Vercel dashboard.",
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Credentials updated successfully.",
    });
  }

  return res.status(400).json({ error: "Invalid request." });
}

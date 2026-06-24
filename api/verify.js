import { verifyToken, createSessionToken, getSecret } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  const { token } = body;
  if (!token) {
    return res.status(200).json({ valid: false });
  }

  const payload = verifyToken(token, getSecret());
  if (!payload || !payload.exp || payload.exp < Date.now()) {
    return res.status(200).json({ valid: false });
  }

  // Token is valid — issue a refreshed token (extends the session)
  const refreshed = createSessionToken(payload.id);
  return res.status(200).json({ valid: true, token: refreshed });
}

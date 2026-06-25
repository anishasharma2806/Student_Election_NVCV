import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

export default async function handler(req, res) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });

  const { candidateId } = req.body;
  if (!candidateId)
    return res.status(400).json({ error: "Missing candidate ID" });

  // Call the SQL function to atomically add 1 to the vote count
  const { error } = await supabase.rpc("increment_vote", { c_id: candidateId });

  if (error) return res.status(500).json({ error: error.message });
  return res.status(200).json({ success: true });
}

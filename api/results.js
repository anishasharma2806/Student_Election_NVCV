import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
);

export default async function handler(req, res) {
  if (req.method !== "GET")
    return res.status(405).json({ error: "Method not allowed" });

  const { data, error } = await supabase.from("votes").select("id, count");

  if (error) return res.status(500).json({ error: error.message });

  // Convert Postgres rows to a simple map: { c1: 45, c2: 12 }
  const voteMap = {};
  data.forEach((row) => {
    voteMap[row.id] = row.count;
  });

  return res.status(200).json(voteMap);
}

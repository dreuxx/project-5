import { apiUrl, supabase } from "./session";

export async function requestNotes(userId, path = "", options = {}) {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error || !session || session.user.id !== userId) {
    throw new Error("Your session changed. Please sign in again.");
  }
  const timeout = AbortSignal.timeout(15000);
  const response = await fetch(apiUrl + "/api/observations" + path, {
    ...options,
    signal: options.signal
      ? AbortSignal.any([timeout, options.signal])
      : timeout,
    headers: {
      Authorization: "Bearer " + session.access_token,
      ...(options.body && { "Content-Type": "application/json" }),
    },
  });
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("The notebook API did not return JSON. Check its address.");
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "The request failed.");
  return data;
}
export function viewNote(row) {
  return {
    id: row.id,
    date: row.created_at,
    text: row.note,
    linkedStructure: { id: row.pdb_code, title: row.pdb_code },
    chainId: row.chain_id,
    rotation: row.rotation,
    highlighted: row.highlighted,
  };
}

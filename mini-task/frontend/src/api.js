const BACKEND = "http://127.0.0.1:8000";

export async function checkHealth() {
  const res = await fetch(`${BACKEND}/health`);
  if (!res.ok) throw new Error("health request failed");
  return res.json(); // { status: "ok" }
}

export async function extractKeywords(text) {
  const res = await fetch(`${BACKEND}/extract`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  if (!res.ok) throw new Error("extract request failed");
  return res.json(); // { keywords: [...] }
}
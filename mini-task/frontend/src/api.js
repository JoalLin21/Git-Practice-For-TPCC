const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export async function checkHealth() {
  const res = await fetch(`${API_BASE}/health`);
  if (!res.ok) throw new Error(`Health check failed: ${res.status}`);
  return res.json();
}

export async function extractKeywords(text) {
  const res = await fetch(`${API_BASE}/extract`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ text })
  });
  if (!res.ok) throw new Error(`Extract failed: ${res.status}`);
  return res.json(); // { keywords: [...] }
}

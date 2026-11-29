/**
 * Auth API layer. Apni real API ka URL .env mein dein:
 *   VITE_API_URL=https://your-api.com
 * Jab tak URL set nahi, ye sirf demo ke liye success return karta hai.
 */
const API_URL = import.meta.env.VITE_API_URL;

export async function login({ email, password, remember }) {
  if (!API_URL) {
    await new Promise((r) => setTimeout(r, 600));
    return { demo: true, email };
  }

  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, remember }),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Invalid email or password.");
  }
  return res.json();
}

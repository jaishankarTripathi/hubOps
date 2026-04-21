const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

/**
 * Fetch all services from the backend.
 * Throws on network failure or non-2xx HTTP status.
 */
export async function fetchServices() {
  const res = await fetch(`${API_BASE}/api/services`, {
    // next: { revalidate: 60 } — enable for ISR in production
    cache: "no-store", // SSR: always fresh data
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `API error: ${res.status}`);
  }

  const json = await res.json();
  return json.data; // array of service objects
}

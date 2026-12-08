const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

function getToken() {
  return localStorage.getItem("garantbot_token");
}

async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message = data?.error
      ? typeof data.error === "string"
        ? data.error
        : JSON.stringify(data.error)
      : `request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

export const api = {
  register: (body) => request("/api/auth/register", { method: "POST", body, auth: false }),
  login: (body) => request("/api/auth/login", { method: "POST", body, auth: false }),

  listListings: (params = {}) => {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== "" && v != null))
    ).toString();
    return request(`/api/listings${qs ? `?${qs}` : ""}`, { auth: false });
  },
  getListing: (id) => request(`/api/listings/${id}`, { auth: false }),
  createListing: (body) => request("/api/listings", { method: "POST", body }),
  updateListing: (id, body) => request(`/api/listings/${id}`, { method: "PATCH", body }),

  listDeals: () => request("/api/deals"),
  getDeal: (id) => request(`/api/deals/${id}`),
  createDeal: (listingId) => request("/api/deals", { method: "POST", body: { listingId } }),
  fundDeal: (id) => request(`/api/deals/${id}/fund`, { method: "POST" }),
  deliverDeal: (id) => request(`/api/deals/${id}/deliver`, { method: "POST" }),
  confirmDeal: (id) => request(`/api/deals/${id}/confirm`, { method: "POST" }),
  disputeDeal: (id) => request(`/api/deals/${id}/dispute`, { method: "POST" }),
  cancelDeal: (id) => request(`/api/deals/${id}/cancel`, { method: "POST" }),
  resolveDeal: (id, resolution) =>
    request(`/api/deals/${id}/resolve`, { method: "POST", body: { resolution } }),

  getChat: (dealId) => request(`/api/chat/${dealId}`),
  sendChat: (dealId, body) => request(`/api/chat/${dealId}`, { method: "POST", body: { body } }),
};

export { getToken };

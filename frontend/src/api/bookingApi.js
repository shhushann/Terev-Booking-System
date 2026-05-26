const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000"
).replace(/\/$/, "");

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed with status ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}

export const bookingApi = {
  listRequests() {
    return requestJson("/api/requests");
  },

  createRequest(request) {
    return requestJson("/api/requests", {
      method: "POST",
      body: JSON.stringify(request),
    });
  },

  updateRequestStatus(requestId, status, venueMessage) {
    return requestJson(`/api/requests/${encodeURIComponent(requestId)}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status, venueMessage }),
    });
  },
};

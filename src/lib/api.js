// Corrected
// "use client";
// // Small helper to call our Express API. It adds the Better Auth JWT automatically.
// const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api").replace(/\/+$/, "");

// let cache = { token: null, expiresAt: 0, noSession: false, noSessionAt: 0 };

// export function clearTokenCache() {
//   cache = { token: null, expiresAt: 0, noSession: false, noSessionAt: 0 };
// }

// function readExpiry(token) {
//   try {
//     const payload = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
//     return payload.exp * 1000;
//   } catch {
//     return Date.now() + 5 * 60 * 1000;
//   }
// }

// async function getToken() {
//   const now = Date.now();
//   if (cache.token && cache.expiresAt - 60_000 > now) return cache.token;
//   if (cache.noSession && now - cache.noSessionAt < 10_000) return null;

//   // Better Auth JWT plugin: GET /api/auth/token returns a signed token for the logged-in user.
//   let data = null;
//   try {
//     const response = await fetch("/api/auth/token", { credentials: "include", cache: "no-store" });
//     if (response.ok) data = await response.json();
//   } catch {
//     data = null;
//   }
//   if (!data?.token) {
//     cache = { token: null, expiresAt: 0, noSession: true, noSessionAt: now };
//     return null;
//   }
//   cache = { token: data.token, expiresAt: readExpiry(data.token), noSession: false, noSessionAt: 0 };
//   return data.token;
// }

// export async function apiFetch(path, { method = "GET", body } = {}) {
//   const headers = { "Content-Type": "application/json" };
//   const token = await getToken();
//   if (token) headers.Authorization = `Bearer ${token}`;

//   let response;
//   try {
//     response = await fetch(`${API_URL}${path}`, {
//       method,
//       headers,
//       body: body !== undefined ? JSON.stringify(body) : undefined,
//     });
//   } catch {
//     throw new Error("Cannot reach the server. Please check your connection and try again.");
//   }

//   let data = null;
//   try {
//     data = await response.json();
//   } catch {
//     data = null;
//   }

//   if (!response.ok) {
//     const error = new Error(data?.message || "Something went wrong. Please try again.");
//     error.status = response.status;
//     error.errors = data?.errors;
//     throw error;
//   }
//   return data;
// }

// export const api = {
//   get: (path) => apiFetch(path),
//   post: (path, body) => apiFetch(path, { method: "POST", body }),
//   put: (path, body) => apiFetch(path, { method: "PUT", body }),
//   patch: (path, body) => apiFetch(path, { method: "PATCH", body }),
//   delete: (path) => apiFetch(path, { method: "DELETE" }),
// };

// // Builds "?a=1&b=2" and skips empty values.
// export function toQuery(params = {}) {
//   const query = new URLSearchParams();
//   Object.entries(params).forEach(([key, value]) => {
//     if (value !== undefined && value !== null && value !== "") query.set(key, value);
//   });
//   const text = query.toString();
//   return text ? `?${text}` : "";
// }

// Test one
"use client";
// Small helper to call our Express API. It adds the Better Auth JWT automatically.
const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

let cache = { token: null, expiresAt: 0, noSession: false, noSessionAt: 0 };

export function clearTokenCache() {
  cache = { token: null, expiresAt: 0, noSession: false, noSessionAt: 0 };
}

function readExpiry(token) {
  try {
    const payload = JSON.parse(
      atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")),
    );
    return payload.exp * 1000;
  } catch {
    return Date.now() + 5 * 60 * 1000;
  }
}

async function getToken() {
  const now = Date.now();
  if (cache.token && cache.expiresAt - 60_000 > now) return cache.token;
  if (cache.noSession && now - cache.noSessionAt < 10_000) return null;

  // Better Auth JWT plugin: GET /api/auth/token returns a signed token for the logged-in user.
  let data = null;
  try {
    const response = await fetch("/api/auth/token", {
      credentials: "include",
      cache: "no-store",
    });
    if (response.ok) data = await response.json();
  } catch {
    data = null;
  }
  if (!data?.token) {
    cache = { token: null, expiresAt: 0, noSession: true, noSessionAt: now };
    return null;
  }
  cache = {
    token: data.token,
    expiresAt: readExpiry(data.token),
    noSession: false,
    noSessionAt: 0,
  };
  return data.token;
}

export async function apiFetch(path, { method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = await getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      credentials: "include",
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error(
      "Cannot reach the server. Please check your connection and try again.",
    );
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message || "Something went wrong. Please try again.",
    );
    error.status = response.status;
    error.errors = data?.errors;
    throw error;
  }
  return data;
}

export const api = {
  get: (path) => apiFetch(path),
  post: (path, body) => apiFetch(path, { method: "POST", body }),
  put: (path, body) => apiFetch(path, { method: "PUT", body }),
  patch: (path, body) => apiFetch(path, { method: "PATCH", body }),
  delete: (path) => apiFetch(path, { method: "DELETE" }),
};

// Builds "?a=1&b=2" and skips empty values.
export function toQuery(params = {}) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "")
      query.set(key, value);
  });
  const text = query.toString();
  return text ? `?${text}` : "";
}
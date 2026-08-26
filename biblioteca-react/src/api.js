const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

export async function apiRequest(endpoint, options = {}) {
  // 1. Obtener el token guardado tras el login
  const token = localStorage.getItem("token");

  // 2. Adjuntar la cabecera Authorization automáticamente si existe el token
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {}),
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  // 3. Si el token expiró o no es válido (401 / 403), redirigir al login
  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    window.location.href = "/login";
    throw new Error(data.mensaje || "Sesión expirada o no autorizada");
  }

  if (!response.ok) {
    throw new Error(data.mensaje || "No se pudo completar la solicitud");
  }

  return data;
}
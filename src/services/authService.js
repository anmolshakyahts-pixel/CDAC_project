const API_BASE_URL = "http://localhost:8080/api/auth";

export async function loginUser({ identifier, password }) {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ identifier, password }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Login failed (${response.status})`);
  }
  return data;
}

export async function registerUser({ fullName, email, phone, password }) {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName, email, phone, password }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Registration failed (${response.status})`);
  }
  return data;
}

export async function staffLogin({ staffId, password }) {
  const response = await fetch(`${API_BASE_URL}/staff/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ staffId, password }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Staff login failed (${response.status})`);
  }
  return data;
}

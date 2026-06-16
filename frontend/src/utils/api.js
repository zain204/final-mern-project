import { getAuthHeaders } from "./auth";

const API_BASE = import.meta.env.VITE_API_BASE || "/api";

async function handleResponse(response) {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}

export async function register(name, email, password) {
  const response = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(response);
}

export async function login(email, password) {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(response);
}

export async function fetchMe() {
  const response = await fetch(`${API_BASE}/auth/me`, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

export async function fetchReservations() {
  const response = await fetch(`${API_BASE}/reservations`, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

export async function createReservation(reservation) {
  const response = await fetch(`${API_BASE}/reservations`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(reservation),
  });
  return handleResponse(response);
}

export async function deleteReservation(id) {
  const response = await fetch(`${API_BASE}/reservations/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

export async function fetchContacts() {
  const response = await fetch(`${API_BASE}/contacts`, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

export async function createContact(contact) {
  const response = await fetch(`${API_BASE}/contacts`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(contact),
  });
  return handleResponse(response);
}

export async function deleteContact(id) {
  const response = await fetch(`${API_BASE}/contacts/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
}

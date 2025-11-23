// src/service/api.js
const BASE_URL = import.meta.env?.VITE_API_BASE_URL ?? 'http://127.0.0.1:8000/';

export async function login(username, password) {
  const response = await fetch(BASE_URL + 'api/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const data = await response.json();
  return data;
}

export async function getCategories() {
  const response = await fetch(BASE_URL + 'api/categories/', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('Failed to fetch categories');
  return await response.json();
}

export async function deleteCategory(id) {
  const response = await fetch(BASE_URL + `api/categories/${id}/`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('Failed to delete category');
  return true;
}

// Checkins

// Fetch all checkins list
export async function getCheckins() {
  const token = localStorage.getItem('token');
  const response = await fetch(BASE_URL + 'api/checkins/', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
  });
  if (!response.ok) throw new Error('Failed to fetch checkins');
  return await response.json();
}

export async function getCheckinById(id) {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}api/checkins/${id}/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
  });
  if (!response.ok) throw new Error('Failed to fetch checkin');
  return await response.json();
}

export async function updateCheckin(id, payload) {
  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}api/checkins/${id}/`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) throw new Error('Failed to update checkin');
  return await response.json();
}

// Habits

export async function getHabits() {
  const response = await fetch(BASE_URL + 'api/habits/', {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('Failed to fetch habits');
  return await response.json();
}

export async function getHabitById(id) {
  const response = await fetch(BASE_URL + `api/habits/${id}/`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  if (!response.ok) throw new Error('Failed to fetch habit');
  return await response.json();
}

export async function updateHabit(id, payload) {
  const response = await fetch(BASE_URL + `api/habits/${id}/`, {
    method: 'PUT',
    // For file upload, do NOT set Content-Type here, browser sets it automatically with FormData
    body: payload,
  });
  if (!response.ok) throw new Error('Failed to update habit');
  return await response.json();
}

// Progress Insights

export async function getProgressInsights() {
  const token = localStorage.getItem('token');
  const response = await fetch(BASE_URL + 'api/progress-insights/', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
  });
  if (!response.ok) throw new Error('Failed to fetch progress insights');
  return await response.json();
}

// View Analytics

export async function getViewAnalytics() {
  const token = localStorage.getItem('token');
  const response = await fetch(BASE_URL + 'api/view-analytics/', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Token ${token}`,
    },
  });
  if (!response.ok) throw new Error('Failed to fetch analytics data');
  return await response.json();
}

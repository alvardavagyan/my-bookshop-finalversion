// src/services/api.js
const API_URL = 'http://localhost:3000';

const getToken = () => localStorage.getItem('token');

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
});

export const createBook = async (book) => {
  const res = await fetch(`${API_URL}/books`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(book)
  });
  if (!res.ok) {
    const error = await res.text();
    throw new Error(error || 'Failed to create book');
  }
  return res.json();
};

const handleResponse = async (res) => {
  // 304-ը ՀԱՋՈՂ Է, բայց res.json() կարող է դատարկ լինել
  if (res.status === 304 || res.ok) {
    try {
      const data = await res.json();
      return data;
    } catch (e) {
      // Եթե JSON չկա (304-ի դեպքում), վերադարձրու դատարկ զանգված
      return [];
    }
  }

  const error = await res.text();
  throw new Error(error || `HTTP ${res.status}`);
};

export const getBooks = async () => {
  const res = await fetch(`${API_URL}/books`, {
    headers: {
      'Cache-Control': 'no-cache', // ← ԿԱՐԵՎՈՐ
    }
  });
  return handleResponse(res);
};

export const getBookById = async (id) => {
  const res = await fetch(`${API_URL}/books/${id}`, {
    headers: { 'Cache-Control': 'no-cache' }
  });
  return handleResponse(res);
};
// // src/services/auth.js
// const API_URL = 'http://localhost:3000';

// export const login = async (email, password) => {
//   const res = await fetch(`${API_URL}/auth/login`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ email, password })
//   });
//   const data = await res.json();
//   if (!res.ok) throw new Error(data.error || 'Login failed');
//   localStorage.setItem('token', data.token);
//   localStorage.setItem('user', JSON.stringify(data.user));
//   return data;
// };

// export const getToken = () => localStorage.getItem('token');
// export const getUser = () => {
//   const user = localStorage.getItem('user');
//   return user ? JSON.parse(user) : null;
// };
// export const logout = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };
const API_URL = 'http://localhost:3000';

export const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');

  localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
  return data;
};

export const getToken = () => localStorage.getItem('token');

export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch {
    return null;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
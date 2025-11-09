// // backend/auth.js
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');

// bcrypt.hash('password', 10).then(hash => console.log(hash));
// const SECRET_KEY = 'your-super-secret-jwt-key-2025'; // ← փոխիր

// // Fake user (իրականում պետք է լինի DB-ում)
// const users = [
//   { id: 1, email: 'admin@bookshop.com', password: '$2a$10$...', role: 'admin' },
//   { id: 2, email: 'user@bookshop.com', password: '$2a$10$...', role: 'user' }
// ];

// // Register
// const register = async (email, password) => {
//   const hashed = await bcrypt.hash(password, 10);
//   const user = { id: Date.now(), email, password: hashed, role: 'user' };
//   users.push(user);
//   return { id: user.id, email: user.email, role: user.role };
// };


// // Login
// const login = async (email, password) => {
//   const user = users.find(u => u.email === email);
//   if (!user || !(await bcrypt.compare(password, user.password))) {
//     throw new Error('Invalid credentials');
//   }
//   const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
//   return { token, user: { id: user.id, email: user.email, role: user.role } };
// };

// module.exports = { register, login, SECRET_KEY };
// src/services/auth.js
import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const login = async (email, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, { email, password });
  const { token, user } = res.data;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
  return { token, user };
};

export const getToken = () => localStorage.getItem('token');
export const getUser = () => JSON.parse(localStorage.getItem('user'));
export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};
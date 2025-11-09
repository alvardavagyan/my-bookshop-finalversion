// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
const { requireAuth } = require('../middleware/authMiddleware');

const SECRET_KEY = 'your-super-secret-jwt-key-2025';


// backend/routes/auth.js
router.get('/me', requireAuth, async (req, res) => {
  const [rows] = await db.query('SELECT user_id, email, user_type FROM users WHERE user_id = ?', [req.user.id]);
  res.json({ user: rows[0] });
});

router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (email, password_hash, user_type) VALUES (?, ?, ?)',
      [email, hashed, 'customer']
    );
    res.status(201).json({ user_id: result.insertId, email, user_type: 'customer' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { id: user.user_id, user_type: user.user_type },
      SECRET_KEY,
      { expiresIn: '1h' }
    );
    res.json({
      token,
      user: { user_id: user.user_id, email: user.email, user_type: user.user_type }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
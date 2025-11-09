// backend/routes/books.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM books');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', requireAuth, requireAdmin, async (req, res) => {
  const { title, author, isbn, priceor, price, stock_quantity, description, publication_year } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO books (title, author, isbn, price, stock_quantity, description, publication_year) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, author, isbn || null, price, stock_quantity, description || null, publication_year || null]
    );
    res.status(201).json({ book_id: result.insertId, ...req.body });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
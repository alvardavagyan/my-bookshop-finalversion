// backend/routes/orders.js
const express = require('express');
const router = express.Router();
const db = require('../db');
const requireAuth = require('../middleware/auth');

router.get('/', requireAuth, async (req, res) => {
  try {
    const [orders] = await db.query(`
      SELECT o.*, oi.book_id, oi.quantity, oi.unit_price, b.title
      FROM orders o
      LEFT JOIN order_items oi ON o.order_id = oi.order_id
      LEFT JOIN books b ON oi.book_id = b.book_id
      WHERE o.user_id = ?
      ORDER BY o.order_date DESC
    `, [req.user.id]);

    const formatted = orders.reduce((acc, row) => {
      let order = acc.find(o => o.order_id === row.order_id);
      if (!order) {
        order = {
          order_id: row.order_id,
          order_date: row.order_date,
          total_amount: row.total_amount,
          status: row.status,
          shipping_address: row.shipping_address,
          items: []
        };
        acc.push(order);
      }
      if (row.book_id) {
        order.items.push({
          title: row.title,
          quantity: row.quantity,
          unit_price: row.unit_price
        });
      }
      return acc;
    }, []);

    res.json({ orders: formatted });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
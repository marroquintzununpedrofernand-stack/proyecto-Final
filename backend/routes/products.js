const express = require('express');
const db = require('../db');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// GET all products
router.get('/', verifyToken, async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST new product
router.post('/', verifyToken, async (req, res) => {
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO products (name, category, brand, price, stock, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, category, brand, price, stock, description]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT update product
router.put('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await db.query(
      'UPDATE products SET name=$1, category=$2, brand=$3, price=$4, stock=$5, description=$6 WHERE id=$7 RETURNING *',
      [name, category, brand, price, stock, description, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE product
router.delete('/:id', verifyToken, async (req, res) => {
  const { id } = req.params;
  try {
    const result = await db.query('DELETE FROM products WHERE id=$1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
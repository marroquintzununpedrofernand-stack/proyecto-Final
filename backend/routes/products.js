const express = require('express');
const db = require('../db');
const router = express.Router();

router.get('/', async (req, res) => {
  console.log('API /products request received with token:', req.headers.authorization);
  try {
    const result = await db.query('SELECT * FROM products');
    console.log('Products query result:', result.rows);
    res.json(result.rows);
  } catch (err) {
    console.error('Products error:', err);
    res.status(500).json({ message: 'Error loading products', error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  console.log('API /products/:id request received for id:', id);
  try {
    const result = await db.query('SELECT * FROM products WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    console.log('Product fetched:', result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Product get error:', err);
    res.status(500).json({ message: 'Error fetching product', error: err.message });
  }
});

// Mantén las rutas POST, PUT, DELETE si ya las tienes
router.post('/', async (req, res) => {
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO products (name, category, brand, price, stock, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, category, brand, price, stock, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error creating product', error: err.message });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await db.query(
      'UPDATE products SET name = $1, category = $2, brand = $3, price = $4, stock = $5, description = $6 WHERE id = $7 RETURNING *',
      [name, category, brand, price, stock, description, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Error updating product', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM products WHERE id = $1', [id]);
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
});

module.exports = router;
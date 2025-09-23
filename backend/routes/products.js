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

router.post('/', async (req, res) => {
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await db.query(
      'INSERT INTO products (name, category, brand, price, stock, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, category, brand, price, stock, description]
    );
    console.log('Product created:', result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Products post error:', err);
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
    console.log('Product updated:', result.rows[0]);
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Products put error:', err);
    res.status(500).json({ message: 'Error updating product', error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('DELETE FROM products WHERE id = $1', [id]);
    console.log('Product deleted:', id);
    res.status(204).send();
  } catch (err) {
    console.error('Products delete error:', err);
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
});

module.exports = router;
const pool = require('../models/db');

exports.getProducts = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createProduct = async (req, res) => {
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO products (name, category, brand, price, stock, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, category, brand, price, stock, description]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, category, brand, price, stock, description } = req.body;
  try {
    const result = await pool.query(
      'UPDATE products SET name=$1, category=$2, brand=$3, price=$4, stock=$5, description=$6 WHERE id=$7 RETURNING *',
      [name, category, brand, price, stock, description, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM products WHERE id=$1', [id]);
    res.json({ message: 'Producto eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

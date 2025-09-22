const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'productos_db',
  password: '1500',  // Cambia por tu contraseña
  port: 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};